import { z } from "zod";
import {
  getClientIp,
  requireAdmin,
  verifyMutationOrigin,
} from "@/server/auth/session";
import {
  adminCreateArtworkAsset,
  adminUpdateArtworkFocal,
} from "@/server/data-access/admin";
import { validateAndStoreImage } from "@/server/integrations/storage";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") ?? "POSTER").toUpperCase();
    const animeId = formData.get("animeId")
      ? String(formData.get("animeId"))
      : null;
    const attribution = String(
      formData.get("attribution") ?? "Uploaded by administrator"
    ).trim();
    const altText = String(formData.get("altText") ?? "").trim() || null;
    const rawFx = Number(formData.get("focalX") ?? 50);
    const rawFy = Number(formData.get("focalY") ?? 50);
    const focalX = Math.round(
      Math.min(100, Math.max(0, rawFx <= 1 && rawFx >= 0 ? rawFx * 100 : rawFx))
    );
    const focalY = Math.round(
      Math.min(100, Math.max(0, rawFy <= 1 && rawFy >= 0 ? rawFy * 100 : rawFy))
    );
    const setPrimary = String(formData.get("setPrimary") ?? "true") === "true";

    if (!(file instanceof File)) {
      return jsonError("Missing image file.", 400);
    }
    if (!["POSTER", "BANNER", "STILL", "NEWS"].includes(kind)) {
      return jsonError("Invalid artwork kind.", 400);
    }

    const buf = Buffer.from(await file.arrayBuffer());
    const stored = await validateAndStoreImage(buf, {
      kind: kind as "POSTER" | "BANNER" | "STILL" | "NEWS",
    });

    if (kind === "NEWS") {
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "NEWS_IMAGE_UPLOADED",
        targetType: "NEWS",
        metadata: { url: stored.url, width: stored.width, height: stored.height },
        ipAddress: getClientIp(req),
      });
      return jsonOk({ stored }, 201);
    }

    const asset = await adminCreateArtworkAsset({
      animeId,
      kind: kind as "POSTER" | "BANNER" | "STILL",
      url: stored.url,
      width: stored.width,
      height: stored.height,
      focalX,
      focalY,
      altText,
      attribution,
      setPrimary,
    });

    await writeAuditLog({
      actorUserId: admin.userId,
      action: "ARTWORK_UPLOADED",
      targetType: "ARTWORK",
      targetId: asset.id,
      metadata: { animeId, kind, url: stored.url },
      ipAddress: getClientIp(req),
    });

    return jsonOk({ asset }, 201);
  } catch (err) {
    return handleApiError(err);
  }
}

const patchSchema = z.object({
  assetId: z.string().min(1),
  focalX: z.number().min(0).max(100),
  focalY: z.number().min(0).max(100),
  attribution: z.string().max(300).optional(),
});

export async function PATCH(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const body = patchSchema.parse(await req.json());
    const updated = await adminUpdateArtworkFocal(
      body.assetId,
      Math.round(body.focalX),
      Math.round(body.focalY),
      body.attribution
    );
    if (!updated) return jsonError("Artwork asset not found.", 404);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: "ARTWORK_UPDATED",
      targetType: "ARTWORK",
      targetId: updated.id,
      ipAddress: getClientIp(req),
    });
    return jsonOk({ asset: updated });
  } catch (err) {
    return handleApiError(err);
  }
}
