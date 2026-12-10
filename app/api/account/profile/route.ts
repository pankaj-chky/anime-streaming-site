import { z } from "zod";
import { requireAuth, verifyMutationOrigin } from "@/server/auth/session";
import {
  getUserAccountBundle,
  updateUserProfile,
} from "@/server/data-access/account";
import { validateAndStoreImage } from "@/server/integrations/storage";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

const patchSchema = z.object({
  displayName: z.string().trim().min(1).max(60).optional(),
  handle: z.string().trim().min(3).max(30).optional(),
  bio: z.string().trim().max(300).nullable().optional(),
  isPublic: z.boolean().optional(),
  showActivity: z.boolean().optional(),
  favouriteGenres: z.array(z.string().max(40)).max(14).optional(),
});

export async function GET() {
  try {
    const session = await requireAuth();
    const bundle = await getUserAccountBundle(session.userId);
    return jsonOk(bundle);
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const session = await requireAuth();
    const body = patchSchema.parse(await req.json());
    const profile = await updateUserProfile(session.userId, body);
    return jsonOk({ profile });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  // Avatar image upload (validated & re-encoded via sharp!)
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const session = await requireAuth();
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return jsonError("Missing avatar image file.", 400);
    }
    const buf = Buffer.from(await file.arrayBuffer());
    const stored = await validateAndStoreImage(buf, { kind: "AVATAR" });
    const profile = await updateUserProfile(session.userId, {
      avatarUrl: stored.url,
    });
    return jsonOk({ profile, stored });
  } catch (err) {
    return handleApiError(err);
  }
}
