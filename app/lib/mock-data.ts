export interface MockAnime {
  id: string;
  slug: string;
  titleEnglish: string;
  titleRomaji: string;
  titleNative: string;
  synopsis: string;
  format: string;
  status: string;
  season: string;
  seasonYear: number;
  episodeCount: number;
  episodeDurationMins: number;
  ageRating: string;
  sourceMaterial: string;
  audioLanguages: string[];
  subtitleLanguages: string[];
  genres: string[];
  studios: string[];
  communityScore: number;
  libraryCount: number;
  gradient: string;
  emoji: string;
}

export interface MockNews {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  status: string;
  publishedAt: string;
  emoji: string;
}

export const MOCK_ANIME: MockAnime[] = [
  {
    id: "sample-1",
    slug: "sample-rumble-episode",
    titleEnglish: "Sample Rumble Episode",
    titleRomaji: "Sample Rumble Episode",
    titleNative: "サンプルランブルエピソード",
    synopsis: "This is a sample episode demonstrating the Rumble.com video player integration. Replace this with your own content from Google Sheets.",
    format: "series",
    status: "released",
    season: "ongoing",
    seasonYear: 2026,
    episodeCount: 1,
    episodeDurationMins: 24,
    ageRating: "PG-13",
    sourceMaterial: "original",
    audioLanguages: ["English", "Japanese"],
    subtitleLanguages: ["English"],
    genres: ["Sample", "Demo"],
    studios: ["Anime Voyage"],
    communityScore: 0,
    libraryCount: 0,
    gradient: "from-sand/10 to-transparent",
    emoji: "🎬",
    // Embedded sample episode data for Rumble player demo
    __seasons: [
      {
        season_number: 1,
        title: "Season 1",
        episodes: [
          {
            id: "sample-ep-1",
            episode_number: 1,
            title: "Sample Rumble Video — v7h89l4",
            duration: 24,
            thumbnail_url: null,
            video_url: "https://rumble.com/v7h89l4-sample-video.html",
            embed_url: "https://rumble.com/v7h89l4-sample-video.html",
            release_date: "2026-01-01",
            status: "released",
          },
        ],
      },
    ],
  },
];

export const MOCK_NEWS: MockNews[] = [
  {
    id: "n1",
    title: "Winter 2026 season lineup revealed — 46 series confirmed",
    excerpt: "Our biggest season yet, with 12 exclusive simulcasts and full Hindi/Tamil/Telugu audio tracks.",
    category: "Announcements",
    status: "PUBLISHED",
    publishedAt: "2025-12-01",
    emoji: "📣",
  },
  {
    id: "n2",
    title: "Stellar Nova episode 12 delayed by one week",
    excerpt: "Studio Aurora has confirmed a one-week delay for episode 12 due to production scheduling.",
    category: "Schedule",
    status: "PUBLISHED",
    publishedAt: "2025-12-08",
    emoji: "🗓️",
  },
  {
    id: "n3",
    title: "New feature: offline downloads for premium subscribers",
    excerpt: "Download episodes and watch offline — rolling out to all platforms this month.",
    category: "Features",
    status: "PUBLISHED",
    publishedAt: "2025-12-15",
    emoji: "⬇️",
  },
  {
    id: "n4",
    title: "Community watch parties return for finale week",
    excerpt: "Join live watch parties with chat for your favorite shows' season finales.",
    category: "Community",
    status: "DRAFT",
    publishedAt: "",
    emoji: "🎉",
  },
];
