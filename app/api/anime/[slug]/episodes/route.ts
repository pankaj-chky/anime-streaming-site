import {
  getAnimeEpisodesPage,
  getAnimeIdBySlug,
} from "@/server/data-access/anime";
import { getCurrentSession } from "@/server/auth/session";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const animeId = await getAnimeIdBySlug(slug);
    if (!animeId) return jsonError("Anime not found.", 404);

    const url = new URL(req.url);
    const page = Number(url.searchParams.get("page") ?? "1") || 1;
    const pageSize = Number(url.searchParams.get("pageSize") ?? "25") || 25;
    const session = await getCurrentSession();
    const data = await getAnimeEpisodesPage(
      animeId,
      page,
      pageSize,
      session?.userId ?? null
    );
    return jsonOk(data);
  } catch (err) {
    return handleApiError(err);
  }
}
