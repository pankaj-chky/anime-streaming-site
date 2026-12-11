"use server";

import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/server";
import { MOCK_ANIME, MOCK_NEWS } from "@/lib/mock-data";
import { slugify } from "@/lib/utils";
import {
  fetchAnimeCSV,
  fetchEpisodesCSV,
} from "@/lib/google-sheets";
import type {
  ContentRow,
  ContentInsert,
  ContentUpdate,
  SeasonRow,
  SeasonInsert,
  EpisodeRow,
  EpisodeInsert,
  MoviePartRow,
  MoviePartInsert,
  VideoSourceRow,
  VideoSourceInsert,
  TagRow,
  TagInsert,
  RelatedContentRow,
  RelatedContentInsert,
  CollectionRow,
  CollectionInsert,
  CollectionItemRow,
  CollectionItemInsert,
  ContentWithRelations,
  SeasonWithEpisodes,
  EpisodeWithSources,
  MoviePartWithSources,
  ContentWithTags,
  CollectionWithItems,
  Recommendation,
} from "@/lib/database.types";

// ─── Helpers ────────────────────────────────────────────────────────────────

function handleError(error: unknown, operation: string): never {
  console.error(`[db] ${operation} failed:`, error);
  throw error;
}

function mockToContent(mock: any): any {
  return {
    id: mock.id,
    slug: mock.slug,
    title: mock.titleEnglish,
    title_english: mock.titleEnglish,
    title_romaji: mock.titleRomaji,
    title_native: mock.titleNative,
    posterUrl: mock.emoji,
    poster_url: mock.emoji,
    synopsis: mock.synopsis,
    description: mock.synopsis,
    format: mock.format,
    content_type: mock.format,
    status: mock.status.toLowerCase(),
    season: mock.season.toLowerCase(),
    releaseYear: mock.seasonYear,
    season_year: mock.seasonYear,
    episodeCount: mock.episodeCount,
    episode_count: mock.episodeCount,
    episode_duration_mins: mock.episodeDurationMins,
    age_rating: mock.ageRating,
    source_material: mock.sourceMaterial,
    backdrop_url: null,
    community_score: mock.communityScore,
    communityScore: mock.communityScore,
    library_count: mock.libraryCount,
    tags: mock.genres,
    seasons: mock.__seasons || [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
}

// Convert a single Anime CSV row into the content shape used by pages.
function animeRowToContent(row: any, episodeCount: number): any {
  const genres = row.Genres
    ? row.Genres.split(",").map((g: string) => g.trim()).filter(Boolean)
    : [];
  const rating = parseFloat(row.Rating);
  const year = parseInt(row["Release Year"]);

  return {
    id: row["Anime ID"],
    slug: slugify(row["Anime Name"]),
    title: row["Anime Name"],
    title_english: row["Anime Name"],
    title_romaji: row["Anime Name"],
    title_native: row["Anime Name"],
    description: row.Description,
    synopsis: row.Description,
    content_type: row.Type,
    type: row.Type,
    status: row.Status,
    poster_url: row["Poster URL"],
    posterUrl: row["Poster URL"],
    banner_url: row["Banner URL"],
    bannerUrl: row["Banner URL"],
    release_year: isNaN(year) ? null : year,
    releaseYear: isNaN(year) ? null : year,
    season_year: isNaN(year) ? null : year,
    seasonYear: isNaN(year) ? null : year,
    community_score: isNaN(rating) ? 0 : rating,
    communityScore: isNaN(rating) ? 0 : rating,
    tags: genres,
    genres,
    episodeCount,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
}

// Convert Episode CSV rows into season-grouped episode data.
function episodesToSeasons(animeId: string, episodes: any[]) {
  const matching = episodes.filter((ep) => ep["Anime ID"] === animeId);

  const seasonsMap = new Map<
    number,
    { season_number: number; title: string; episodes: any[] }
  >();

  for (const ep of matching) {
    const seasonNum = parseInt(ep.Season) || 1;
    if (!seasonsMap.has(seasonNum)) {
      seasonsMap.set(seasonNum, {
        season_number: seasonNum,
        title: `Season ${seasonNum}`,
        episodes: [],
      });
    }
    seasonsMap.get(seasonNum)!.episodes.push({
      id: ep["Episode ID"],
      episode_number: parseInt(ep["Episode No."]) || 0,
      title: ep["Episode Title"],
      duration: parseInt(ep.Duration) || null,
      thumbnail_url: ep["Thumbnail URL"] || null,
      thumbnailUrl: ep["Thumbnail URL"] || null,
      video_url: ep["Video URL"] || null,
      embed_url: ep["Video URL"] || null,
      release_date: ep["Release Date"] || null,
      status: "released",
    });
  }

  // Sort episodes within each season by episode number
  for (const season of seasonsMap.values()) {
    season.episodes.sort((a: any, b: any) => a.episode_number - b.episode_number);
  }

  return Array.from(seasonsMap.values()).sort(
    (a: any, b: any) => a.season_number - b.season_number
  );
}

// ─── Content ────────────────────────────────────────────────────────────────

export async function getPublishedContent() {
  try {
    const [animeRows, episodeRows] = await Promise.all([
      fetchAnimeCSV(),
      fetchEpisodesCSV(),
    ]);

    // Fall back to mock data when CSV is empty/not configured
    if (animeRows.length === 0) {
      return MOCK_ANIME.map((mock) => mockToContent(mock));
    }

    // Count episodes per anime ID
    const episodeCounts: Record<string, number> = {};
    for (const ep of episodeRows) {
      const aid = ep["Anime ID"];
      if (aid) {
        episodeCounts[aid] = (episodeCounts[aid] || 0) + 1;
      }
    }

    return animeRows.map((row) =>
      animeRowToContent(row, episodeCounts[row["Anime ID"]] || 0)
    );
  } catch {
    return MOCK_ANIME.map((mock) => mockToContent(mock));
  }
}

export async function getContentBySlug(slug: string) {
  try {
    const [animeRows, episodeRows] = await Promise.all([
      fetchAnimeCSV(),
      fetchEpisodesCSV(),
    ]);

    const anime = animeRows.find((row) => slugify(row["Anime Name"]) === slug);
    if (anime) {
      const seasons = episodesToSeasons(anime["Anime ID"], episodeRows);
      return {
        ...animeRowToContent(anime, seasons.reduce((sum, s) => sum + s.episodes.length, 0)),
        seasons,
      };
    }

    // Fall back to mock data when CSV is empty or anime not found in CSV
    const mock = MOCK_ANIME.find((m) => m.slug === slug);
    if (mock) return mockToContent(mock);

    return null;
  } catch {
    const mock = MOCK_ANIME.find((m) => m.slug === slug);
    if (mock) return mockToContent(mock);
    return null;
  }
}

export async function getAllContent() {
  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from("content")
    .select(`
      *,
      seasons (*),
      content_tags ( tag:tags ( * ) ),
      collections ( collection:collections ( * ) )
    `)
    .order("created_at", { ascending: false });

  if (error) handleError(error, "getAllContent");
  return data;
}

export async function createContent(content: ContentInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("content").insert(content).select().single();

  if (error) handleError(error, "createContent");
  return data;
}

export async function updateContent(id: string, updates: ContentUpdate) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from("content")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) handleError(error, "updateContent");
  return data;
}

export async function deleteContent(id: string) {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("content").delete().eq("id", id);

  if (error) handleError(error, "deleteContent");
}

// ─── Seasons ────────────────────────────────────────────────────────────────

export async function getSeasonsByContent(contentId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("seasons")
    .select(`
      *,
      episodes (
        *,
        video_sources ( * )
      )
    `)
    .eq("content_id", contentId)
    .order("season_number", { ascending: true });

  if (error) handleError(error, "getSeasonsByContent");
  return data;
}

export async function createSeason(season: SeasonInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("seasons").insert(season).select().single();

  if (error) handleError(error, "createSeason");
  return data;
}

export async function updateSeason(id: string, updates: Partial<SeasonRow>) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from("seasons")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) handleError(error, "updateSeason");
  return data;
}

export async function deleteSeason(id: string) {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("seasons").delete().eq("id", id);

  if (error) handleError(error, "deleteSeason");
}

// ─── Episodes ───────────────────────────────────────────────────────────────

export async function getEpisodesBySeason(seasonId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("episodes")
    .select(`
      *,
      video_sources ( * )
    `)
    .eq("season_id", seasonId)
    .order("episode_number", { ascending: true });

  if (error) handleError(error, "getEpisodesBySeason");
  return data;
}

export async function createEpisode(episode: EpisodeInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("episodes").insert(episode).select().single();

  if (error) handleError(error, "createEpisode");
  return data;
}

export async function updateEpisode(id: string, updates: Partial<EpisodeRow>) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from("episodes")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) handleError(error, "updateEpisode");
  return data;
}

export async function deleteEpisode(id: string) {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("episodes").delete().eq("id", id);

  if (error) handleError(error, "deleteEpisode");
}

// ─── Movie Parts ────────────────────────────────────────────────────────────

export async function getMovieParts(contentId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("movie_parts")
    .select(`
      *,
      video_sources ( * )
    `)
    .eq("content_id", contentId)
    .order("part_number", { ascending: true });

  if (error) handleError(error, "getMovieParts");
  return data;
}

export async function createMoviePart(part: MoviePartInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("movie_parts").insert(part).select().single();

  if (error) handleError(error, "createMoviePart");
  return data;
}

// ─── Video Sources ──────────────────────────────────────────────────────────

export async function getVideoSourcesForEpisode(episodeId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("video_sources")
    .select("*")
    .eq("episode_id", episodeId)
    .eq("is_active", true)
    .order("priority", { ascending: true });

  if (error) handleError(error, "getVideoSourcesForEpisode");
  return data;
}

export async function getVideoSourcesForMoviePart(partId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("video_sources")
    .select("*")
    .eq("movie_part_id", partId)
    .eq("is_active", true)
    .order("priority", { ascending: true });

  if (error) handleError(error, "getVideoSourcesForMoviePart");
  return data;
}

export async function createVideoSource(source: VideoSourceInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("video_sources").insert(source).select().single();

  if (error) handleError(error, "createVideoSource");
  return data;
}

export async function updateVideoSource(id: string, updates: Partial<VideoSourceRow>) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from("video_sources")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) handleError(error, "updateVideoSource");
  return data;
}

export async function deleteVideoSource(id: string) {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("video_sources").delete().eq("id", id);

  if (error) handleError(error, "deleteVideoSource");
}

// ─── Tags ───────────────────────────────────────────────────────────────────

export async function getAllTags() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("tags").select("*").order("name", { ascending: true });

  if (error) handleError(error, "getAllTags");
  return data;
}

export async function getTagsForContent(contentId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("content_tags")
    .select(`
      *,
      tag:tags ( * )
    `)
    .eq("content_id", contentId);

  if (error) handleError(error, "getTagsForContent");
  return data;
}

export async function createTag(tag: TagInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("tags").insert(tag).select().single();

  if (error) handleError(error, "createTag");
  return data;
}

export async function updateTag(id: string, updates: Partial<TagRow>) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from("tags")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) handleError(error, "updateTag");
  return data;
}

export async function deleteTag(id: string) {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("tags").delete().eq("id", id);

  if (error) handleError(error, "deleteTag");
}

export async function assignTagToContent(contentId: string, tagId: string) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from("content_tags")
    .insert({ content_id: contentId, tag_id: tagId })
    .select()
    .single();

  if (error) handleError(error, "assignTagToContent");
  return data;
}

export async function removeTagFromContent(contentId: string, tagId: string) {
  const supabase = await createServiceClient();
  const { error } = await supabase
    .from("content_tags")
    .delete()
    .eq("content_id", contentId)
    .eq("tag_id", tagId);

  if (error) handleError(error, "removeTagFromContent");
}

// ─── Related Content ────────────────────────────────────────────────────────

export async function getRelatedContent(contentId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("related_content")
    .select(`
      *,
      related:content ( * )
    `)
    .eq("content_id", contentId)
    .eq("related.status", "published")
    .order("weight", { ascending: false });

  if (error) handleError(error, "getRelatedContent");
  return data;
}

export async function createRelatedContent(rel: RelatedContentInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("related_content").insert(rel).select().single();

  if (error) handleError(error, "createRelatedContent");
  return data;
}

export async function deleteRelatedContent(id: string) {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("related_content").delete().eq("id", id);

  if (error) handleError(error, "deleteRelatedContent");
}

// ─── Collections ────────────────────────────────────────────────────────────

export async function getPublishedCollections() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("collections")
    .select(`
      *,
      collection_items (
        *,
        content:content ( * )
      )
    `)
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) handleError(error, "getPublishedCollections");
  return data;
}

export async function createCollection(collection: CollectionInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("collections").insert(collection).select().single();

  if (error) handleError(error, "createCollection");
  return data;
}

export async function addCollectionItem(item: CollectionItemInsert) {
  const supabase = await createServiceClient();
  const { data, error } = await supabase.from("collection_items").insert(item).select().single();

  if (error) handleError(error, "addCollectionItem");
  return data;
}

// ─── Admin Stats ────────────────────────────────────────────────────────────

export async function getAdminStats() {
  const supabase = await createServiceClient();

  const [contentResult, seasonsResult, episodesResult, sourcesResult] = await Promise.all([
    supabase.from("content").select("id, content_type, status, created_at"),
    supabase.from("seasons").select("id"),
    supabase.from("episodes").select("id"),
    supabase.from("video_sources").select("id"),
  ]);

  const content = contentResult.data ?? [];
  const totalSeries = content.filter((c) => c.content_type === "series").length;
  const totalMovies = content.filter((c) => c.content_type === "movie").length;
  const totalSpecials = content.filter((c) => c.content_type === "special").length;
  const published = content.filter((c) => c.status === "published").length;
  const unpublished = content.filter((c) => c.status !== "published").length;
  const totalSeasons = (seasonsResult.data ?? []).length;
  const totalEpisodes = (episodesResult.data ?? []).length;
  const totalSources = (sourcesResult.data ?? []).length;
  const recentlyAdded = content
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);

  return {
    totalSeries,
    totalMovies,
    totalSpecials,
    totalSeasons,
    totalEpisodes,
    totalSources,
    published,
    unpublished,
    recentlyAdded,
  };
}
