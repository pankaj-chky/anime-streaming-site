/**
 * Google Sheets CSV configuration.
 *
 * HOW TO GET THESE URLS:
 * 1. Open your Google Sheet
 * 2. File > Share > Publish to web
 * 3. Publish the "Anime" tab as Comma-separated values (.csv) → copy the URL
 * 4. Publish the "Episodes" tab as Comma-separated values (.csv) → copy the URL
 * 5. Paste both URLs into the constants below
 *
 * Example URL format:
 * https://docs.google.com/spreadsheets/d/<SHEET_ID>/export?format=csv&gid=<GID>
 */

// Paste your published "Anime" sheet CSV URL here
export const GOOGLE_SHEETS_ANIME_CSV_URL = "";

// Paste your published "Episodes" sheet CSV URL here
export const GOOGLE_SHEETS_EPISODES_CSV_URL = "";

// Cache TTL: 5 minutes. Changes made in Google Sheets appear on the website
// after the next successful refresh (within this window).
const CACHE_TTL_MS = 5 * 60 * 1000;

const cache = new Map<string, { data: string; timestamp: number }>();

async function fetchCSVText(url: string): Promise<string> {
  if (!url) return "";

  const now = Date.now();
  const cached = cache.get(url);
  if (cached && now - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(
      `Failed to fetch Google Sheets CSV: ${response.status} ${response.statusText}`
    );
  }

  const text = await response.text();
  cache.set(url, { data: text, timestamp: now });
  return text;
}

export interface AnimeCSVRow {
  "Anime ID": string;
  "Anime Name": string;
  Type: string;
  Description: string;
  "Poster URL": string;
  "Banner URL": string;
  "Release Year": string;
  Status: string;
  Rating: string;
  Genres: string;
}

export interface EpisodeCSVRow {
  "Episode ID": string;
  "Anime ID": string;
  Season: string;
  "Episode No.": string;
  "Episode Title": string;
  "Thumbnail URL": string;
  Duration: string;
  "Video URL": string;
  "Release Date": string;
}

export async function fetchAnimeCSV(): Promise<AnimeCSVRow[]> {
  const text = await fetchCSVText(GOOGLE_SHEETS_ANIME_CSV_URL);
  if (!text.trim()) return [];
  return (await import("./csv-parser"))
    .parseCSVToObjects(text) as unknown as AnimeCSVRow[];
}

export async function fetchEpisodesCSV(): Promise<EpisodeCSVRow[]> {
  const text = await fetchCSVText(GOOGLE_SHEETS_EPISODES_CSV_URL);
  if (!text.trim()) return [];
  return (await import("./csv-parser"))
    .parseCSVToObjects(text) as unknown as EpisodeCSVRow[];
}
