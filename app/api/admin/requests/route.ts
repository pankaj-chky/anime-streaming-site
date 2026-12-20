import { z } from "zod";
import { getClientIp, requireStaff, verifyMutationOrigin } from "@/server/auth/session";
import {
  adminMergeAnimeRequests,
  adminUpdateAnimeRequest,
  getAdminAnimeRequests,
  type RequestStatus,
} from "@/server/data-access/requests";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

const patchSchema = z.object({
  id: z.string().min(1),
  status: z
    .enum(["SUBMITTED", "REVIEWING", "ACCEPTED", "DECLINED", "FULFILLED"])
    .optional(),
  publicReason: z.string().max(400).nullable().optional(),
  adminNote: z.string().max(1000).nullable().optional(),
  linkedAnimeId: z.string().nullable().optional(),
});

const mergeSchema = z.object({
  action: z.literal("MERGE"),
  sourceId: z.string().min(1),
  targetId: z.string().min(1),
});

export async function GET(req: Request) {
  try {
    await requireStaff();
    const url = new URL(req.url);
    const status = (url.searchParams.get("status") ?? "ALL") as
      | RequestStatus
      | "ALL";
    const q = url.searchParams.get("q") ?? undefined;
    const sort = (url.searchParams.get("sort") ?? "votes") as "votes" | "newest";
    const items = await getAdminAnimeRequests({ status, q, sort });
    return jsonOk({ items });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const staff = await requireStaff();
    const body = patchSchema.parse(await req.json());
    const updated = await adminUpdateAnimeRequest({
      id: body.id,
      status: body.status,
      publicReason: body.publicReason,
      adminNote: body.adminNote,
      linkedAnimeId: body.linkedAnimeId,
    });
    if (!updated) return jsonError("Request not found.", 404);
    await writeAuditLog({
      actorUserId: staff.userId,
      action: "REQUEST_UPDATED",
      targetType: "ANIME_REQUEST",
      targetId: body.id,
      metadata: { status: body.status, linkedAnimeId: body.linkedAnimeId },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ request: updated });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const staff = await requireStaff();
    const body = mergeSchema.parse(await req.json());
    const target = await adminMergeAnimeRequests({
      sourceId: body.sourceId,
      targetId: body.targetId,
    });
    await writeAuditLog({
      actorUserId: staff.userId,
      action: "REQUEST_MERGED",
      targetType: "ANIME_REQUEST",
      targetId: body.targetId,
      metadata: { mergedSourceId: body.sourceId, newVoteCount: 0 },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ target });
  } catch (err) {
    return handleApiError(err);
  }
}
