import { z } from "zod";
import {
  getClientIp,
  requireAdmin,
  verifyMutationOrigin,
} from "@/server/auth/session";
import {
  adminListUsersAndReports,
  adminResolveReport,
  adminSetUserBanned,
  adminSetUserRole,
} from "@/server/data-access/admin";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

const schema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("SET_ROLE"),
    userId: z.string().min(1),
    role: z.enum(["USER", "MODERATOR", "ADMIN"]),
  }),
  z.object({
    action: z.literal("SET_BAN"),
    userId: z.string().min(1),
    isBanned: z.boolean(),
    reason: z.string().max(300).optional(),
  }),
  z.object({
    action: z.literal("RESOLVE_REPORT"),
    reportKind: z.enum(["CONTENT", "PLAYBACK"]),
    reportId: z.string().min(1),
    status: z.enum(["OPEN", "REVIEWING", "RESOLVED", "DISMISSED", "TAKEDOWN"]),
    resolutionNote: z.string().max(500).optional(),
    unpublishSourceId: z.string().optional(),
  }),
]);

export async function GET() {
  try {
    await requireAdmin();
    return jsonOk(await adminListUsersAndReports());
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const body = schema.parse(await req.json());

    if (body.action === "SET_ROLE") {
      if (body.userId === admin.userId && body.role !== "ADMIN") {
        return jsonError("You cannot demote your own administrator account.", 400);
      }
      await adminSetUserRole(body.userId, body.role);
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "USER_ROLE_CHANGED",
        targetType: "USER",
        targetId: body.userId,
        metadata: { role: body.role },
        ipAddress: getClientIp(req),
      });
      return jsonOk({ ok: true });
    }

    if (body.action === "SET_BAN") {
      if (body.userId === admin.userId) {
        return jsonError("You cannot ban your own administrator account.", 400);
      }
      await adminSetUserBanned(body.userId, body.isBanned, body.reason);
      await writeAuditLog({
        actorUserId: admin.userId,
        action: body.isBanned ? "USER_BANNED" : "USER_UNBANNED",
        targetType: "USER",
        targetId: body.userId,
        metadata: { reason: body.reason },
        ipAddress: getClientIp(req),
      });
      return jsonOk({ ok: true });
    }

    await adminResolveReport({
      reportKind: body.reportKind,
      reportId: body.reportId,
      status: body.status,
      resolutionNote: body.resolutionNote,
      resolvedByUserId: admin.userId,
      unpublishSourceId: body.unpublishSourceId,
    });
    await writeAuditLog({
      actorUserId: admin.userId,
      action:
        body.status === "TAKEDOWN" ? "SOURCE_TAKEDOWN" : "REPORT_RESOLVED",
      targetType: body.reportKind === "CONTENT" ? "REPORT" : "PLAYBACK_REPORT",
      targetId: body.reportId,
      metadata: { status: body.status, unpublishSourceId: body.unpublishSourceId },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
