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

export const MOCK_ANIME: MockAnime[] = [];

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
