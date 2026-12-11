export type ContentStatus = "draft" | "published" | "archived";
export type ContentType = "series" | "movie" | "special" | "news";
export type SeasonStatus = "upcoming" | "ongoing" | "completed";
export type EpisodeStatus = "upcoming" | "released" | "delayed";
export type SourceProvider = "youtube" | "vimeo" | "embed" | "custom";
export type TagCategory =
  | "genre"
  | "theme"
  | "story"
  | "mood"
  | "experience"
  | "setting"
  | "character"
  | "audience";

export interface ContentRow {
  id: string;
  title: string;
  slug: string;
  description: string;
  content_type: ContentType;
  status: ContentStatus;
  poster_url: string | null;
  banner_url: string | null;
  release_year: number | null;
  created_at: string;
  updated_at: string;
}

export interface ContentInsert {
  title: string;
  slug: string;
  description: string;
  content_type: ContentType;
  status?: ContentStatus;
  poster_url?: string | null;
  banner_url?: string | null;
  release_year?: number | null;
}

export interface ContentUpdate {
  title?: string;
  slug?: string;
  description?: string;
  content_type?: ContentType;
  status?: ContentStatus;
  poster_url?: string | null;
  banner_url?: string | null;
  release_year?: number | null;
}

export interface SeasonRow {
  id: string;
  content_id: string;
  season_number: number;
  title: string;
  status: SeasonStatus;
  created_at: string;
  updated_at: string;
}

export interface SeasonInsert {
  content_id: string;
  season_number: number;
  title: string;
  status?: SeasonStatus;
}

export interface SeasonUpdate {
  season_number?: number;
  title?: string;
  status?: SeasonStatus;
}

export interface EpisodeRow {
  id: string;
  season_id: string;
  episode_number: number;
  title: string;
  duration: number | null;
  thumbnail_url: string | null;
  status: EpisodeStatus;
  created_at: string;
  updated_at: string;
}

export interface EpisodeInsert {
  season_id: string;
  episode_number: number;
  title: string;
  duration?: number | null;
  thumbnail_url?: string | null;
  status?: EpisodeStatus;
}

export interface EpisodeUpdate {
  season_id?: string;
  episode_number?: number;
  title?: string;
  duration?: number | null;
  thumbnail_url?: string | null;
  status?: EpisodeStatus;
}

export interface MoviePartRow {
  id: string;
  content_id: string;
  part_number: number;
  title: string;
  duration: number | null;
  thumbnail_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface MoviePartInsert {
  content_id: string;
  part_number: number;
  title: string;
  duration?: number | null;
  thumbnail_url?: string | null;
}

export interface MoviePartUpdate {
  part_number?: number;
  title?: string;
  duration?: number | null;
  thumbnail_url?: string | null;
}

export interface VideoSourceRow {
  id: string;
  content_id: string | null;
  episode_id: string | null;
  movie_part_id: string | null;
  provider: SourceProvider;
  embed_url: string;
  priority: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface VideoSourceInsert {
  content_id?: string | null;
  episode_id?: string | null;
  movie_part_id?: string | null;
  provider: SourceProvider;
  embed_url: string;
  priority?: number;
  is_active?: boolean;
}

export interface VideoSourceUpdate {
  content_id?: string | null;
  episode_id?: string | null;
  movie_part_id?: string | null;
  provider?: SourceProvider;
  embed_url?: string;
  priority?: number;
  is_active?: boolean;
}

export interface TagRow {
  id: string;
  name: string;
  category: TagCategory;
  created_at: string;
  updated_at: string;
}

export interface TagInsert {
  name: string;
  category: TagCategory;
}

export interface TagUpdate {
  name?: string;
  category?: TagCategory;
}

export interface ContentTagRow {
  id: string;
  content_id: string;
  tag_id: string;
  created_at: string;
}

export interface ContentTagInsert {
  content_id: string;
  tag_id: string;
}

export interface RelatedContentRow {
  id: string;
  content_id: string;
  related_content_id: string;
  explanation: string | null;
  weight: number;
  created_at: string;
  updated_at: string;
}

export interface RelatedContentInsert {
  content_id: string;
  related_content_id: string;
  explanation?: string | null;
  weight?: number;
}

export interface RelatedContentUpdate {
  related_content_id?: string;
  explanation?: string | null;
  weight?: number;
}

export interface CollectionRow {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface CollectionInsert {
  title: string;
  slug: string;
  description?: string | null;
  is_published?: boolean;
}

export interface CollectionUpdate {
  title?: string;
  slug?: string;
  description?: string | null;
  is_published?: boolean;
}

export interface CollectionItemRow {
  id: string;
  collection_id: string;
  content_id: string;
  order_position: number;
  created_at: string;
}

export interface CollectionItemInsert {
  collection_id: string;
  content_id: string;
  order_position: number;
}

export interface CollectionItemUpdate {
  order_position?: number;
}

export interface ContentWithRelations extends ContentRow {
  seasons?: SeasonRow[];
  tags?: TagRow[];
  video_sources?: VideoSourceRow[];
  related_content?: RelatedContentRow[];
}

export interface SeasonWithEpisodes extends SeasonRow {
  episodes?: EpisodeRow[];
}

export interface EpisodeWithSources extends EpisodeRow {
  video_sources?: VideoSourceRow[];
}

export interface MoviePartWithSources extends MoviePartRow {
  video_sources?: VideoSourceRow[];
}

export interface ContentWithTags extends ContentRow {
  tags?: TagRow[];
}

export interface CollectionWithItems extends CollectionRow {
  items?: CollectionItemRow[];
}

export interface Recommendation extends RelatedContentRow {
  content?: ContentRow;
}
