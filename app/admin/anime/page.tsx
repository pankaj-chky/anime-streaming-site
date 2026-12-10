import { adminListAnime } from "@/server/data-access/admin";
import { AdminAnimeClient } from "@/features/admin/AdminAnimeClient";

export const dynamic = "force-dynamic";

export default async function AdminAnimePage() {
  const items = await adminListAnime();
  return (
    <AdminAnimeClient
      initialAnime={items.map((r) => ({
        id: r.id,
        slug: r.slug,
        titleEnglish: r.titleEnglish,
        titleRomaji: r.titleRomaji,
        format: r.format,
        status: r.status,
        seasonYear: r.seasonYear,
        episodeCount: r.episodeCount,
        isPublished: r.isPublished,
        posterUrl: r.posterUrl,
        episodeRowsCount: r.episodeRows,
      }))}
    />
  );
}
