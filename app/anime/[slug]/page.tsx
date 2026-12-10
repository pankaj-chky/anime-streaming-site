import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCurrentSession } from "@/server/auth/session";
import { getAnimeDetailBySlug, getAnimeEpisodesPage } from "@/server/data-access/anime";
import { getSimilarAnime } from "@/server/services/recommendations";
import { AnimeDetailClient, type SerializedAnimeDetail } from "@/features/anime/AnimeDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getAnimeDetailBySlug(slug, null);
  if (!detail) return { title: "Title not found" };
  const title = detail.anime.titleEnglish || detail.anime.titleRomaji;
  return {
    title,
    description:
      detail.anime.synopsis?.slice(0, 160) ??
      `Track and watch ${title} episodes with verified streaming rights.`,
  };
}

export default async function AnimeDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const [{ slug }, sp, session] = await Promise.all([params, searchParams, getCurrentSession()]);
  const detail = await getAnimeDetailBySlug(slug, session?.userId ?? null);
  if (!detail) notFound();

  const [initialEpisodes, similar] = await Promise.all([
    getAnimeEpisodesPage(
      detail.anime.id,
      1,
      detail.totalEpisodeRows > 200 ? 100 : 25,
      session?.userId ?? null,
    ),
    getSimilarAnime(detail.anime.id, 8),
  ]);

  const serialized: SerializedAnimeDetail = {
    anime: {
      id: detail.anime.id,
      slug: detail.anime.slug,
      titleEnglish: detail.anime.titleEnglish,
      titleRomaji: detail.anime.titleRomaji,
      titleNative: detail.anime.titleNative,
      synopsis: detail.anime.synopsis,
      format: detail.anime.format,
      status: detail.anime.status,
      season: detail.anime.season,
      seasonYear: detail.anime.seasonYear,
      releaseDate: null,
      episodeCount: detail.anime.episodeCount,
      episodeDurationMinutes: detail.anime.episodeDurationMins,
      ageRating: detail.anime.ageRating,
      countryOfOrigin: "JP",
      sourceMaterial: detail.anime.sourceMaterial,
      audioLanguages: detail.anime.audioLanguages,
      subtitleLanguages: detail.anime.subtitleLanguages,
      posterUrl: detail.anime.posterUrl,
      bannerUrl: detail.anime.bannerUrl,
      bannerFocalX: detail.anime.bannerFocalX,
      bannerFocalY: detail.anime.bannerFocalY,
      trailerUrl: null,
      delayNotice: detail.anime.delayNotice,
      communityScore: detail.anime.communityScore,
      communityVoteCount: detail.anime.communityVoteCount,
      libraryCount: detail.anime.libraryCount,
      isFictionalDemo: detail.anime.isFictionalDemo,
    },
    altTitles: detail.altTitles.map((x) => ({
      id: x.id,
      title: x.title,
      language: x.language,
    })),
    genres: detail.genres,
    tags: detail.tags,
    studios: detail.studios,
    characters: detail.characters,
    staff: detail.staff,
    relations: detail.relations,
    artwork: detail.artwork.map((x) => ({
      id: x.id,
      kind: x.kind,
      url: x.url,
      attribution: x.attribution,
      licenseNote: x.altText,
    })),
    rights: detail.rights.map((r) => ({
      id: r.id,
      licensor: r.licensor,
      territoryMode: r.territoryMode,
      allowedRegions: r.allowedRegions,
      validFrom: r.validFrom.toISOString(),
      validUntil: r.validUntil.toISOString(),
      isActive: r.isActive,
    })),
    totalEpisodeRows: detail.totalEpisodeRows,
    playableEpisodeCount: detail.playableEpisodeCount,
    firstPlayableNumber: detail.firstPlayableNumber,
    externalLinks: detail.externalLinks,
    stripItems: detail.stripItems,
    userLibrary: detail.userLibrary
      ? {
          status: detail.userLibrary.status,
          score: detail.userLibrary.score,
          isFavourite: detail.userLibrary.isFavourite,
          notes: detail.userLibrary.notes,
        }
      : null,
    watchedCount: detail.watchedCount,
    resumeEpisode: detail.resumeEpisode,
    nextEpisode: detail.nextEpisode,
  };

  return (
    <AnimeDetailClient
      detail={serialized}
      initialEpisodes={initialEpisodes}
      similar={similar}
      isAuthenticated={Boolean(session)}
      initialTab={sp.tab ?? "overview"}
    />
  );
}
