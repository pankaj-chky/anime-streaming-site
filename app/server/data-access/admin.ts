import { MOCK_ANIME, MOCK_NEWS } from "@/lib/mock-data";

export async function adminListAnime(_q?: string) {
  return MOCK_ANIME.map((a) => ({
    id: a.id,
    slug: a.slug,
    titleEnglish: a.titleEnglish,
    titleRomaji: a.titleRomaji,
    format: a.format,
    status: a.status,
    seasonYear: a.seasonYear,
    episodeCount: a.episodeCount,
    isPublished: true,
    posterUrl: null,
    episodeRows: a.episodeCount,
    gradient: a.gradient,
    emoji: a.emoji,
  }));
}

export async function adminUpsertAnime(_input: any) {
  return { id: "stub", slug: "stub", titleRomaji: "Stub" };
}

export async function adminDeleteAnime(_id: string) {
  return { slug: "stub" };
}

export async function adminGetHomepageConfig() {
  return {
    sections: [
      {
        id: "hero",
        kind: "hero",
        title: "Featured this week",
        animeIds: MOCK_ANIME.slice(0, 3).map((a) => a.id),
      },
      { id: "trending", kind: "grid", title: "Trending now", animeIds: MOCK_ANIME.map((a) => a.id) },
    ],
    collections: [
      { id: "c1", title: "Winter 2026", animeIds: MOCK_ANIME.slice(0, 5).map((a) => a.id) },
      { id: "c2", title: "Staff Picks", animeIds: MOCK_ANIME.slice(3, 7).map((a) => a.id) },
    ],
  };
}

export async function adminCreateCollection(_input: any) {
  return { id: "stub" };
}
export async function adminAddCollectionItem(_input: any) {
  return { ok: true };
}
export async function adminRemoveCollectionItem(_input: any) {
  return { ok: true };
}
export async function adminUpdateHomeSection(_input: any) {
  return { ok: true };
}

export async function adminListEpisodes(_input: any) {
  return MOCK_ANIME.slice(0, 2).map((a) => ({
    id: a.id,
    animeId: a.id,
    animeTitle: a.titleEnglish,
    number: 1,
    title: "Episode 1",
    isPlayable: true,
  }));
}
export async function adminUpsertEpisode(_input: any) {
  return { id: "stub" };
}
export async function adminDeleteEpisode(_id: string) {
  return { ok: true };
}

export async function adminCreateArtworkAsset(_input: any) {
  return { id: "stub" };
}
export async function adminUpdateArtworkFocal(_assetId: string) {
  return { id: "stub" };
}

export async function adminListStreamingData() {
  return {
    rights: MOCK_ANIME.map((a, i) => ({
      id: `r${i}`,
      animeTitle: a.titleEnglish,
      licensor: "Fictional Studios",
      territoryMode: "GLOBAL",
      validUntil: "2027-12-31",
      isActive: true,
    })),
    sources: MOCK_ANIME.slice(0, 4).map((a, i) => ({
      id: `src${i}`,
      animeTitle: a.titleEnglish,
      label: "HD 1080p",
      isPublished: true,
    })),
    animeOptions: MOCK_ANIME.map((a) => ({ id: a.id, title: a.titleEnglish })),
  };
}
export async function adminCreateRightsRecord(_input: any) {
  return { id: "stub" };
}
export async function adminDeleteRightsRecord(_id: string) {
  return { ok: true };
}
export async function adminSetRightsActive(_id: string, _active: boolean) {
  return { id: "stub" };
}
export async function adminCreateVideoSource(_input: any) {
  return { id: "stub" };
}
export async function adminDeleteVideoSource(_id: string) {
  return { ok: true };
}
export async function adminToggleSourcePublished(_id: string, _published: boolean) {
  return { id: "stub" };
}

export async function adminListUsersAndReports() {
  return {
    users: [
      { id: "u1", email: "animefan@example.com", role: "USER", isBanned: false, joinedAt: "2025-06-12" },
      { id: "u2", email: "critic@example.com", role: "USER", isBanned: false, joinedAt: "2025-08-01" },
      { id: "u3", email: "mod@chaloanime.dev", role: "MODERATOR", isBanned: false, joinedAt: "2025-03-22" },
    ],
    contentReports: [
      { id: "cr1", target: "Midnight Ramen ep 4", reason: "Spoiler in synopsis", status: "OPEN" },
    ],
    playReports: [
      { id: "pr1", target: "Stellar Nova ep 12", reason: "Buffering on 1080p", status: "OPEN" },
    ],
    audits: [
      { id: "au1", actor: "mod@chaloanime.dev", action: "admin.anime.upsert", at: "2025-12-10T09:00:00Z" },
    ],
  };
}
export async function adminResolveReport(_id: string) {
  return { ok: true };
}
export async function adminSetUserBanned(_id: string, _banned: boolean) {
  return { ok: true };
}
export async function adminSetUserRole(_id: string, _role: string) {
  return { ok: true };
}

export async function getAdminDashboardOverview() {
  const totalEpisodes = MOCK_ANIME.reduce((s, a) => s + a.episodeCount, 0);
  return {
    catalogue: {
      publishedAnime: MOCK_ANIME.length,
      totalAnime: MOCK_ANIME.length,
      totalEpisodes: totalEpisodes,
      playableCoveragePct: 100,
      playableTitles: MOCK_ANIME.length,
      playableEpisodes: totalEpisodes,
      incompleteMetadata: 0,
    },
    rights: {
      expiringSoon: 0,
      expired: 0,
      total: MOCK_ANIME.length,
      alertRows: [],
    },
    operations: {
      openReports: 0,
      pendingRequests: 12,
      newsPublished: MOCK_NEWS.filter((n) => (n as any).status === "PUBLISHED").length,
      newsDrafts: MOCK_NEWS.filter((n) => (n as any).status === "DRAFT").length,
      newsScheduled: 0,
      failedJobs: 0,
      totalUsers: 48210,
    },
    providers: {},
    recentJobs: [],
    recentAudits: [],
  };
}
