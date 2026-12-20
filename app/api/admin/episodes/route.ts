import { z } from "zod";
import {
  getClientIp,
  requireAdmin,
  verifyMutationOrigin,
} from "@/server/auth/session";
import {
  adminDeleteEpisode,
  adminListEpisodes,
  adminUpsertEpisode,
} from "@/server/data-access/admin";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

const singleSchema = z.object({
  id: z.string().optional(),
  animeId: z.string().min(1),
  number: z.number().int().min(1).max(10000),
  sortOrder: z.number().int().min(1).max(10000).optional(),
  title: z.string().trim().min(1).max(200),
  synopsis: z.string().max(2000).nullable().optional(),
  isSpoilerSynopsis: z.boolean().optional(),
  durationSeconds: z.number().int().min(10).max(36000).optional(),
  airDate: z.string().nullable().optional(),
  delayNotice: z.string().max(400).nullable().optional(),
  isFiller: z.boolean().optional(),
  isRecap: z.boolean().optional(),
  stillUrl: z.string().max(500).nullable().optional(),
  markers: z
    .array(
      z.object({
        kind: z.enum(["RECAP", "INTRO", "OUTRO"]),
        startSeconds: z.number().int().min(0),
        endSeconds: z.number().int().min(1),
      })
    )
    .max(6)
    .optional(),
});

const bulkSchema = z.object({
  bulk: z.literal(true),
  animeId: z.string().min(1),
  episodes: z
    .array(
      z.object({
        number: z.number().int().min(1).max(10000),
        title: z.string().trim().min(1).max(200),
        durationSeconds: z.number().int().min(10).max(36000).optional(),
        airDate: z.string().nullable().optional(),
        isFiller: z.boolean().optional(),
        isRecap: z.boolean().optional(),
      })
    )
    .min(1)
    .max(200),
});

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const url = new URL(req.url);
    const animeId = url.searchParams.get("animeId");
    if (!animeId) return jsonError("animeId is required.", 400);
    const offset = Number(url.searchParams.get("offset") ?? "0") || 0;
    const limit = Math.min(
      200,
      Number(url.searchParams.get("limit") ?? "100") || 100
    );
    const items = await adminListEpisodes({ animeId, limit, offset });
    return jsonOk({ items });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const raw = (await req.json()) as { bulk?: boolean };

    if (raw.bulk === true) {
      const body = bulkSchema.parse(raw);
      const saved = [];
      for (const ep of body.episodes) {
        saved.push(await adminUpsertEpisode({ animeId: body.animeId, ...ep }));
      }
      await writeAuditLog({
        actorUserId: admin.userId,
        action: "EPISODES_BULK_IMPORTED",
        targetType: "ANIME",
        targetId: body.animeId,
        metadata: { count: saved.length },
        ipAddress: getClientIp(req),
      });
      return jsonOk({ imported: saved.length }, { status: 201 });
    }

    const body = singleSchema.parse(raw);
    const episode = await adminUpsertEpisode(body);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: body.id ? "EPISODE_UPDATED" : "EPISODE_CREATED",
      targetType: "EPISODE",
      targetId: episode.id,
      metadata: { animeId: body.animeId, number: body.number },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ episode }, { status: body.id ? 200 : 201 });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    if (!id) return jsonError("id is required.", 400);
    const deleted = await adminDeleteEpisode(id);
    if (!deleted) return jsonError("Episode not found.", 404);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: "EPISODE_DELETED",
      targetType: "EPISODE",
      targetId: id,
      ipAddress: getClientIp(req),
    });
    return jsonOk({ deleted: true });
  } catch (err) {
    return handleApiError(err);
  }
}
