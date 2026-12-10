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
    id: "a1",
    slug: "stellar-nova",
    titleEnglish: "Stellar Nova",
    titleRomaji: "Seirei no Nova",
    titleNative: "星霊のノヴァ",
    synopsis:
      "In a world where the stars are dying one by one, a young astrologer discovers she can reignite them by reliving her past lives. A sweeping cosmic adventure about memory, loss, and the light we carry forward.",
    format: "TV",
    status: "RELEASING",
    season: "WINTER",
    seasonYear: 2026,
    episodeCount: 24,
    episodeDurationMins: 24,
    ageRating: "PG-13",
    sourceMaterial: "ORIGINAL",
    audioLanguages: ["Japanese", "English", "Hindi"],
    subtitleLanguages: ["English", "Hindi", "Tamil", "Telugu"],
    genres: ["Sci-Fi", "Adventure", "Drama"],
    studios: ["Studio Aurora"],
    communityScore: 8.7,
    libraryCount: 12480,
    gradient: "linear-gradient(135deg,#4b2e83,#8a5cff 45%,#2e6b8a)",
    emoji: "🌌",
  },
  {
    id: "a2",
    slug: "midnight-ramen",
    titleEnglish: "Midnight Ramen",
    titleRomaji: "Mayonaka no Ramen-ya",
    titleNative: "真夜中のラーメン屋",
    synopsis:
      "A 24-hour ramen shop in Tokyo becomes the crossroads for lost souls, late-night philosophers, and one very tired salaryman who learns that every bowl tells a story.",
    format: "TV",
    status: "RELEASING",
    season: "WINTER",
    seasonYear: 2026,
    episodeCount: 12,
    episodeDurationMins: 22,
    ageRating: "PG-13",
    sourceMaterial: "MANGA",
    audioLanguages: ["Japanese", "Hindi"],
    subtitleLanguages: ["English", "Hindi", "Tamil"],
    genres: ["Slice of Life", "Comedy", "Drama"],
    studios: ["Studio Kitsune"],
    communityScore: 8.9,
    libraryCount: 9321,
    gradient: "linear-gradient(135deg,#7a2b1c,#ff6b4a 50%,#1c1c2a)",
    emoji: "🍜",
  },
  {
    id: "a3",
    slug: "iron-bloom",
    titleEnglish: "Iron Bloom",
    titleRomaji: "Tetsu no Hana",
    titleNative: "鉄の花",
    synopsis:
      "In a steampunk city where flowers are forged from metal, a young blacksmith inherits a legendary bloom that can either save her city or consume it.",
    format: "TV",
    status: "FINISHED",
    season: "FALL",
    seasonYear: 2025,
    episodeCount: 25,
    episodeDurationMins: 24,
    ageRating: "PG-13",
    sourceMaterial: "LIGHT_NOVEL",
    audioLanguages: ["Japanese", "English", "Tamil"],
    subtitleLanguages: ["English", "Hindi", "Telugu"],
    genres: ["Action", "Fantasy", "Adventure"],
    studios: ["Studio Forge"],
    communityScore: 8.4,
    libraryCount: 15020,
    gradient: "linear-gradient(135deg,#3a2a1c,#c07a3a 50%,#3a1c2a)",
    emoji: "⚙️",
  },
  {
    id: "a4",
    slug: "echoes-of-velvet",
    titleEnglish: "Echoes of Velvet",
    titleRomaji: "Birudetto no Kodama",
    titleNative: "ビロードのこだま",
    synopsis:
      "A pianist who lost her hearing discovers she can hear music through the memories of the instruments she plays. A lyrical tale of art, grief, and healing.",
    format: "TV",
    status: "RELEASING",
    season: "WINTER",
    seasonYear: 2026,
    episodeCount: 13,
    episodeDurationMins: 24,
    ageRating: "PG-13",
    sourceMaterial: "ORIGINAL",
    audioLanguages: ["Japanese", "English"],
    subtitleLanguages: ["English", "Hindi", "Tamil", "Telugu"],
    genres: ["Drama", "Music", "Romance"],
    studios: ["Studio Sonata"],
    communityScore: 9.1,
    libraryCount: 11050,
    gradient: "linear-gradient(135deg,#2a1c3a,#8a4a9a 50%,#1c2a3a)",
    emoji: "🎹",
  },
  {
    id: "a5",
    slug: "crimson-circuit",
    titleEnglish: "Crimson Circuit",
    titleRomaji: "Shinku no Saakitto",
    titleNative: "真紅のサーキット",
    synopsis:
      "Underground hover-bike racing in a neon-drenched megacity. A prodigy mechanic enters the Crimson Circuit to clear her brother's name — and win the crown.",
    format: "TV",
    status: "FINISHED",
    season: "SUMMER",
    seasonYear: 2025,
    episodeCount: 22,
    episodeDurationMins: 23,
    ageRating: "PG-13",
    sourceMaterial: "MANGA",
    audioLanguages: ["Japanese", "English", "Telugu"],
    subtitleLanguages: ["English", "Hindi", "Telugu"],
    genres: ["Action", "Sports", "Sci-Fi"],
    studios: ["Studio Neon"],
    communityScore: 8.1,
    libraryCount: 9800,
    gradient: "linear-gradient(135deg,#3a0a0a,#c02a2a 50%,#1a0a3a)",
    emoji: "🏁",
  },
  {
    id: "a6",
    slug: "paper-cranes",
    titleEnglish: "Paper Cranes",
    titleRomaji: "Origami no Tsuru",
    titleNative: "折り紙の鶴",
    synopsis:
      "Every origami crane a high-school girl folds brings a small miracle to someone she loves. But each miracle costs her a memory. A bittersweet story of sacrifice.",
    format: "TV",
    status: "RELEASING",
    season: "WINTER",
    seasonYear: 2026,
    episodeCount: 12,
    episodeDurationMins: 24,
    ageRating: "PG",
    sourceMaterial: "ORIGINAL",
    audioLanguages: ["Japanese", "Hindi"],
    subtitleLanguages: ["English", "Hindi", "Tamil"],
    genres: ["Drama", "Supernatural", "Slice of Life"],
    studios: ["Studio Crane"],
    communityScore: 8.8,
    libraryCount: 7650,
    gradient: "linear-gradient(135deg,#1c2a3a,#5a8a9a 50%,#f2f2f2)",
    emoji: "🕊️",
  },
  {
    id: "a7",
    slug: "ghost-protocol",
    titleEnglish: "Ghost Protocol",
    titleRomaji: "Gōsuto Purotokoru",
    titleNative: "ゴースト・プロトコル",
    synopsis:
      "A black-ops hacker is uploaded into a decaying simulation of a dead city to retrieve a rogue AI. The catch: the city is built from his own erased memories.",
    format: "TV",
    status: "FINISHED",
    season: "SPRING",
    seasonYear: 2025,
    episodeCount: 16,
    episodeDurationMins: 24,
    ageRating: "R-17",
    sourceMaterial: "ORIGINAL",
    audioLanguages: ["Japanese", "English"],
    subtitleLanguages: ["English", "Hindi", "Tamil", "Telugu"],
    genres: ["Thriller", "Sci-Fi", "Mystery"],
    studios: ["Studio Null"],
    communityScore: 8.6,
    libraryCount: 13200,
    gradient: "linear-gradient(135deg,#0a1a1a,#1a4a4a 50%,#0a0a1a)",
    emoji: "👻",
  },
  {
    id: "a8",
    slug: "monsoon-kitchen",
    titleEnglish: "Monsoon Kitchen",
    titleRomaji: "Utsuwa no Kitchin",
    titleNative: "雨季のキッチン",
    synopsis:
      "A young chef returns to her grandmother's coastal town during monsoon season to reopen a shuttered family restaurant. Warm food, family secrets, and the rain that brings them together.",
    format: "TV",
    status: "RELEASING",
    season: "WINTER",
    seasonYear: 2026,
    episodeCount: 12,
    episodeDurationMins: 23,
    ageRating: "PG",
    sourceMaterial: "MANGA",
    audioLanguages: ["Japanese", "Hindi", "Tamil"],
    subtitleLanguages: ["English", "Hindi", "Tamil", "Telugu"],
    genres: ["Slice of Life", "Drama", "Food"],
    studios: ["Studio Haru"],
    communityScore: 8.3,
    libraryCount: 6420,
    gradient: "linear-gradient(135deg,#1c3a2a,#4a8a5a 50%,#3a2a1c)",
    emoji: "🌧️",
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
