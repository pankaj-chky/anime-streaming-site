import { z } from "zod";
import {
  getClientIp,
  requireAdmin,
  verifyMutationOrigin,
} from "@/server/auth/session";
import {
  adminCreateRightsRecord,
  adminCreateVideoSource,
  adminDeleteRightsRecord,
  adminDeleteVideoSource,
  adminListStreamingData,
  adminSetRightsActive,
  adminToggleSourcePublished,
} from "@/server/data-access/admin";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

const rightsSchema = z.object({
  kind: z.literal("RIGHTS"),
  animeId: z.string().min(1),
  licensor: z.string().trim().min(2).max(160),
  licenseRef: z.string().trim().min(2).max(100),
  territoryMode: z.enum(["WORLDWIDE", "ALLOWLIST", "BLOCKLIST"]),
  allowedRegions: z.array(z.string()).optional(),
  blockedRegions: z.array(z.string()).optional(),
  validFrom: z.string().min(1),
  validUntil: z.string().min(1),
  allowEmbed: z.boolean().optional(),
  notes: z.string().max(500).nullable().optional(),
});

const sourceSchema = z.object({
  kind: z.literal("SOURCE"),
  episodeId: z.string().min(1),
  rightsRecordId: z.string().nullable().optional(),
  adapterType: z.enum(["HLS", "MANAGED", "YOUTUBE", "EXTERNAL"]),
  label: z.string().trim().min(2).max(120),
  streamKey: z.string().max(400).nullable().optional(),
  externalUrl: z.string().url().nullable().optional().or(z.literal("")),
  providerVideoId: z.string().max(120).nullable().optional(),
  isPublished: z.boolean().optional(),
});

const patchSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("TOGGLE_PUBLISH"),
    sourceId: z.string().min(1),
    isPublished: z.boolean(),
    rightsRecordId: z.string().nullable().optional(),
  }),
  z.object({
    kind: z.literal("TOGGLE_RIGHTS_ACTIVE"),
    rightsId: z.string().min(1),
    isActive: z.boolean(),
  }),
]);

export async function GET() {
  try {
    await requireAdmin();
    return jsonOk(await adminListStreamingData());
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const raw = (await req.json()) as { kind?: string };

    if (raw.kind === "RIGHTS") {
      const body = rightsSchema.parse(raw);
      const created = await adminCreateRightsRecord(body);
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "RIGHTS_CREATED",
        targetType: "RIGHTS",
        targetId: created.id,
        metadata: {
          licenseRef: created.licenseRef,
          territoryMode: created.territoryMode,
        },
        ipAddress: getClientIp(req),
      });
      return jsonOk({ rights: created }, 201);
    }

    const body = sourceSchema.parse(raw);
    const created = await adminCreateVideoSource({
      ...body,
      externalUrl: body.externalUrl || null,
    });
    await writeAuditLog({
      actorUserId: admin.userId,
      action: "VIDEO_SOURCE_CREATED",
      targetType: "VIDEO_SOURCE",
      targetId: created.id,
      metadata: {
        adapterType: created.adapterType,
        isPublished: created.isPublished,
      },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ source: created }, 201);
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const body = patchSchema.parse(await req.json());

    if (body.kind === "TOGGLE_PUBLISH") {
      try {
        const source = await adminToggleSourcePublished(
          body.sourceId,
          body.isPublished,
          body.rightsRecordId
        );
        await writeAuditLog({
          actorUserId: admin.userId,
          action: body.isPublished
            ? "VIDEO_SOURCE_PUBLISHED"
            : "VIDEO_SOURCE_UNPUBLISHED",
          targetType: "VIDEO_SOURCE",
          targetId: body.sourceId,
          ipAddress: getClientIp(req),
        });
        return jsonOk({ source });
      } catch (gateErr) {
        return jsonError(
          gateErr instanceof Error
            ? gateErr.message
            : "Publish blocked by streaming rights gate.",
          422
        );
      }
    }

    const updated = await adminSetRightsActive(body.rightsId, body.isActive);
    if (!updated) return jsonError("Rights record not found.", 404);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: body.isActive ? "RIGHTS_ACTIVATED" : "RIGHTS_SUSPENDED",
      targetType: "RIGHTS",
      targetId: body.rightsId,
      ipAddress: getClientIp(req),
    });
    return jsonOk({ rights: updated });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const url = new URL(req.url);
    const sourceId = url.searchParams.get("sourceId");
    const rightsId = url.searchParams.get("rightsId");
    if (sourceId) {
      const del = await adminDeleteVideoSource(sourceId);
      if (!del) return jsonError("Video source not found.", 404);
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "VIDEO_SOURCE_DELETED",
        targetType: "VIDEO_SOURCE",
        targetId: sourceId,
        ipAddress: getClientIp(req),
      });
      return jsonOk({ deleted: true });
    }
    if (rightsId) {
      const del = await adminDeleteRightsRecord(rightsId);
      if (!del) return jsonError("Rights record not found.", 404);
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "RIGHTS_DELETED",
        targetType: "RIGHTS",
        targetId: rightsId,
        ipAddress: getClientIp(req),
      });
      return jsonOk({ deleted: true });
    }
    return jsonError("sourceId or rightsId is required.", 400);
  } catch (err) {
    return handleApiError(err);
  }
}
