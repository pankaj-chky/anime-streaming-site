import { z } from "zod";
import {
  getClientIp,
  requireAdmin,
  verifyMutationOrigin,
} from "@/server/auth/session";
import {
  adminAddCollectionItem,
  adminCreateCollection,
  adminGetHomepageConfig,
  adminRemoveCollectionItem,
  adminUpdateHomeSection,
} from "@/server/data-access/admin";
import { writeAuditLog } from "@/server/services/audit";
import { slugify } from "@/lib/utils";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

const schema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("UPDATE_SECTION"),
    id: z.string().min(1),
    title: z.string().trim().min(1).max(120).optional(),
    subtitle: z.string().trim().max(200).nullable().optional(),
    displayOrder: z.number().int().min(0).max(100).optional(),
    isActive: z.boolean().optional(),
    startsAt: z.string().nullable().optional(),
    endsAt: z.string().nullable().optional(),
  }),
  z.object({
    action: z.literal("CREATE_COLLECTION"),
    title: z.string().trim().min(2).max(100),
    description: z.string().trim().max(400).optional(),
    kind: z.enum(["EDITORIAL", "GENRE", "STAFF_PICKS", "HERO"]).default("EDITORIAL"),
  }),
  z.object({
    action: z.literal("ADD_COLLECTION_ITEM"),
    collectionId: z.string().min(1),
    animeId: z.string().min(1),
    badgeText: z.string().max(60).optional(),
    headline: z.string().max(120).optional(),
    note: z.string().max(240).optional(),
  }),
  z.object({
    action: z.literal("REMOVE_COLLECTION_ITEM"),
    collectionId: z.string().min(1),
    animeId: z.string().min(1),
  }),
]);

export async function GET() {
  try {
    await requireAdmin();
    return jsonOk(await adminGetHomepageConfig());
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const body = schema.parse(await req.json());

    if (body.action === "UPDATE_SECTION") {
      const updated = await adminUpdateHomeSection(body);
      if (!updated) return jsonError("Section not found.", 404);
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "HOME_SECTION_UPDATED",
        targetType: "HOME_SECTION",
        targetId: body.id,
        ipAddress: getClientIp(req),
      });
      return jsonOk({ section: updated });
    }

    if (body.action === "CREATE_COLLECTION") {
      const created = await adminCreateCollection({
        slug: slugify(body.title),
        title: body.title,
        description: body.description,
        kind: body.kind,
      });
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "COLLECTION_CREATED",
        targetType: "COLLECTION",
        targetId: created.id,
        ipAddress: getClientIp(req),
      });
      return jsonOk({ collection: created }, { status: 201 });
    }

    if (body.action === "ADD_COLLECTION_ITEM") {
      const item = await adminAddCollectionItem(body);
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "COLLECTION_ITEM_ADDED",
        targetType: "COLLECTION",
        targetId: body.collectionId,
        metadata: { animeId: body.animeId },
        ipAddress: getClientIp(req),
      });
      return jsonOk({ item }, { status: 201 });
    }

    await adminRemoveCollectionItem({ collectionId: body.collectionId, animeId: body.animeId });
    await writeAuditLog({
      actorUserId: admin.userId,
      action: "COLLECTION_ITEM_REMOVED",
      targetType: "COLLECTION",
      targetId: body.collectionId,
      metadata: { animeId: body.animeId },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ removed: true });
  } catch (err) {
    return handleApiError(err);
  }
}
