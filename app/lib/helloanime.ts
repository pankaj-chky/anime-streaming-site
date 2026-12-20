/**
 * HelloAnime / Blakite streaming integration.
 *
 * HelloAnime streams episodes by embedding a third-party player in an iframe:
 *   https://blakiteapi.xyz/embed/{anime_id}/{season}-{episode}
 *
 * The user-facing streaming page URL looks like:
 *   https://helloanime.in/streaming.html?type=Series&id=320909&src=blakite&s=1&ep=1
 *
 * We normalise both forms down to the direct embed URL so the player can be
 * shown inside an iframe on our watch page.
 */

export interface HelloAnimeStream {
  /** Direct embed URL to put in an iframe, e.g. https://blakiteapi.xyz/embed/320909/1-1 */
  embedUrl: string;
  /** Anime id from the source site */
  animeId: string;
  /** Season number */
  season: number;
  /** Episode number */
  episode: number;
  /** "movie" or "series" */
  type: "series" | "movie";
}

const BLAKITE_EMBED = "https://blakiteapi.xyz/embed";

/**
 * Extract HelloAnime/Blakite stream parameters from a URL. Returns null when
 * the URL is not a HelloAnime/Blakite stream link.
 */
export function extractHelloAnimeStream(
  url: string | null | undefined
): HelloAnimeStream | null {
  if (!url) return null;
  const u = url.trim();
  if (!u) return null;

  // Direct Blakite embed: https://blakiteapi.xyz/embed/320909/1-1
  // or https://blakiteapi.xyz/embed/320909 (movie)
  let m = u.match(/blakiteapi\.xyz\/embed\/([^/?#]+)(?:\/(\d+)-(\d+))?/);
  if (m) {
    const animeId = m[1];
    const season = m[2] ? parseInt(m[2], 10) : 1;
    const episode = m[3] ? parseInt(m[3], 10) : 1;
    const isMovie = !m[2];
    return {
      embedUrl: isMovie
        ? `${BLAKITE_EMBED}/${animeId}`
        : `${BLAKITE_EMBED}/${animeId}/${season}-${episode}`,
      animeId,
      season,
      episode,
      type: isMovie ? "movie" : "series",
    };
  }

  // HelloAnime streaming page:
  // https://helloanime.in/streaming.html?type=Series&id=320909&src=blakite&s=1&ep=1
  m = u.match(/helloanime\.in\/streaming[^?]*\?(.*)$/);
  if (m) {
    const qs = new URLSearchParams(m[1]);
    const animeId = qs.get("id");
    if (!animeId) return null;
    const type = (qs.get("type") || "Series").toLowerCase();
    const isMovie = type === "movie";
    const season = parseInt(qs.get("s") || "1", 10) || 1;
    const episode = parseInt(qs.get("ep") || "1", 10) || 1;
    return {
      embedUrl: isMovie
        ? `${BLAKITE_EMBED}/${animeId}`
        : `${BLAKITE_EMBED}/${animeId}/${season}-${episode}`,
      animeId,
      season,
      episode,
      type: isMovie ? "movie" : "series",
    };
  }

  return null;
}
