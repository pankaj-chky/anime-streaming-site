import { MOCK_ANIME } from "@/lib/mock-data";

export async function getSimilarAnime(animeId: string, limit = 8) {
  const others = MOCK_ANIME.filter((a) => a.id !== animeId).slice(0, limit);
  return others.map((a) => ({
    id: a.id,
    slug: a.slug,
    titleEnglish: a.titleEnglish,
    titleRomaji: a.titleRomaji,
    communityScore: a.communityScore,
    seasonYear: a.seasonYear,
    gradient: a.gradient,
    emoji: a.emoji,
  }));
}
