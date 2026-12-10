import { MOCK_ANIME, MOCK_NEWS } from "@/lib/mock-data";

export async function getAnimeDetailBySlug(slug: string, _userId?: string | null) {
  const anime = MOCK_ANIME.find((a) => a.slug === slug);
  if (!anime) return null;

  return {
    anime: {
      id: anime.id,
      slug: anime.slug,
      titleEnglish: anime.titleEnglish,
      titleRomaji: anime.titleRomaji,
      titleNative: anime.titleNative,
      synopsis: anime.synopsis,
      format: anime.format,
      status: anime.status,
      season: anime.season,
      seasonYear: anime.seasonYear,
      episodeCount: anime.episodeCount,
      episodeDurationMins: anime.episodeDurationMins,
      ageRating: anime.ageRating,
      sourceMaterial: anime.sourceMaterial,
      audioLanguages: anime.audioLanguages,
      subtitleLanguages: anime.subtitleLanguages,
      posterUrl: null,
      bannerUrl: null,
      bannerFocalX: 50,
      bannerFocalY: 50,
      delayNotice: null,
      communityScore: anime.communityScore,
      communityVoteCount: Math.round(anime.libraryCount * 0.4),
      libraryCount: anime.libraryCount,
      isFictionalDemo: true,
      gradient: anime.gradient,
      emoji: anime.emoji,
    },
    altTitles: [
      { id: "at1", title: anime.titleRomaji, language: "ROMAJI" },
      { id: "at2", title: anime.titleNative, language: "JAPANESE" },
    ],
    genres: anime.genres.map((g, i) => ({ id: `g${i}`, name: g })),
    tags: anime.genres.map((g, i) => ({ id: `t${i}`, name: g, rank: 0 })),
    studios: anime.studios.map((s, i) => ({ id: `s${i}`, name: s })),
    characters: [],
    staff: [],
    relations: [],
    artwork: [],
    rights: [
      {
        id: "r1",
        licensor: "Fictional Studios",
        territoryMode: "GLOBAL",
        allowedRegions: ["IN", "US", "JP", "GB"],
        validFrom: new Date("2025-01-01"),
        validUntil: new Date("2027-12-31"),
        isActive: true,
      },
    ],
    totalEpisodeRows: anime.episodeCount,
    playableEpisodeCount: anime.episodeCount,
    firstPlayableNumber: 1,
    externalLinks: [],
    stripItems: [],
    userLibrary: null,
    watchedCount: 0,
    resumeEpisode: null,
    nextEpisode: null,
  };
}

export async function getAnimeEpisodesPage(_animeId: string, _page = 1, _limit = 25, _userId?: string | null) {
  const anime = MOCK_ANIME.find((a) => a.id === _animeId);
  const total = anime?.episodeCount ?? 0;
  const items = Array.from({ length: Math.min(total, _limit) }, (_, i) => {
    const number = i + 1;
    return {
      id: `ep-${number}`,
      number,
      title: `Episode ${number}`,
      synopsis: "A new chapter unfolds.",
      durationMinutes: anime?.episodeDurationMins ?? 24,
      isPlayable: true,
      isFree: number <= 3,
      isAvailableInRegion: true,
      sources: [{ id: `src-${number}`, label: "HD 1080p", url: "#" }],
    };
  });
  return { items, total, page: _page };
}

export async function getAnimeIdBySlug(slug: string) {
  const anime = MOCK_ANIME.find((a) => a.slug === slug);
  return anime?.id ?? null;
}

export async function listAllAnime() {
  return MOCK_ANIME;
}

export async function listNewsArticles() {
  return MOCK_NEWS;
}
