import { z } from "zod";
import { getClientIp, requireAdmin, verifyMutationOrigin } from "@/server/auth/session";
import {
  adminDeleteAnime,
  adminListAnime,
  adminUpsertAnime,
} from "@/server/data-access/admin";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

const upsertSchema = z.object({
  id: z.string().optional(),
  slug: z.string().max(120).optional(),
  titleEnglish: z.string().max(300).nullable().optional(),
  titleRomaji: z.string().trim().min(1).max(300),
  titleNative: z.string().max(300).nullable().optional(),
  synopsis: z.string().max(5000).nullable().optional(),
  format: z.enum(["TV", "MOVIE", "OVA", "ONA", "SPECIAL"]),
  status: z.enum([
    "RELEASING",
    "FINISHED",
    "NOT_YET_RELEASED",
    "HIATUS",
    "CANCELLED",
  ]),
  season: z.enum(["WINTER", "SPRING", "SUMMER", "FALL"]).nullable().optional(),
  seasonYear: z.number().int().min(1917).max(2040).nullable().optional(),
  episodeCount: z.number().int().min(1).max(10000).nullable().optional(),
  episodeDurationMins: z.number().int().min(1).max(600).nullable().optional(),
  sourceMaterial: z.string().max(80).nullable().optional(),
  ageRating: z.string().max(30).nullable().optional(),
  delayNotice: z.string().max(400).nullable().optional(),
  posterUrl: z.string().max(500).nullable().optional(),
  bannerUrl: z.string().max(500).nullable().optional(),
  audioLanguages: z.array(z.string()).optional(),
  subtitleLanguages: z.array(z.string()).optional(),
  isPublished: z.boolean().optional(),
  isFictionalDemo: z.boolean().optional(),
  genreIds: z.array(z.string()).optional(),
  tagIds: z.array(z.string()).optional(),
  studioIds: z.array(z.string()).optional(),
  alternateTitles: z.array(z.string()).optional(),
});

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const url = new URL(req.url);
    const items = await adminListAnime(url.searchParams.get("q") ?? undefined);
    return jsonOk({ items });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const body = upsertSchema.parse(await req.json());
    const saved = await adminUpsertAnime(body);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: body.id ? "ANIME_UPDATED" : "ANIME_CREATED",
      targetType: "ANIME",
      targetId: saved.id,
      metadata: { slug: saved.slug, titleRomaji: saved.titleRomaji },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ anime: saved }, { status: body.id ? 200 : 201 });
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
    const deleted = await adminDeleteAnime(id);
    if (!deleted) return jsonError("Anime not found.", 404);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: "ANIME_DELETED",
      targetType: "ANIME",
      targetId: id,
      metadata: { slug: deleted.slug },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ deleted: true });
  } catch (err) {
    return handleApiError(err);
  }
}
