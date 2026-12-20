import json
import re

def slugify(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')

def convert():
    with open('scraped_helloanime_data.json', encoding='utf-8') as f:
        data = json.load(f)

    mock_anime = []

    for anime in data['anime']:
        seasons = []
        for season in anime.get('seasons', []):
            eps = []
            for ep in season.get('episodes', []):
                eps.append({
                    'id': ep['episode_id'],
                    'episode_number': ep['episode_no'],
                    'title': ep['episode_title'],
                    'video_url': ep['video_url'],
                    'duration': 24,
                    'thumbnail_url': ep['thumbnail_url'],
                    'release_date': ep['release_date'],
                    'type': ep['episode_type'],
                })
            seasons.append({
                'season_number': season['season_number'],
                'episodes': eps,
            })

        mock_anime.append({
            'id': anime['anime_id'],
            'slug': anime['slug'],
            'titleEnglish': anime['title_english'],
            'titleRomaji': anime['title_romaji'],
            'titleNative': anime['title_native'],
            'synopsis': anime['synopsis'],
            'format': 'TV',
            'status': anime['status'],
            'season': anime['season'],
            'seasonYear': anime['season_year'],
            'episodeCount': anime['episode_count'],
            'episodeDurationMins': anime['episode_duration_mins'],
            'ageRating': anime['age_rating'],
            'sourceMaterial': anime['source_material'],
            'audioLanguages': anime['audio_languages'],
            'subtitleLanguages': anime['subtitle_languages'],
            'genres': anime['genres'],
            'studios': anime['studios'],
            'communityScore': anime['community_score'],
            'libraryCount': anime['library_count'],
            'gradient': anime['gradient'],
            'emoji': anime['emoji'],
            'poster_url': anime['poster_url'],
            'banner_url': anime['banner_url'],
            'type': anime['type'],
            'language': anime['language'],
            'seasons': seasons,
        })

    output = """export interface MockAnime {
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
  poster_url?: string;
  banner_url?: string;
  type?: string;
  language?: string;
  seasons?: MockSeason[];
}

export interface MockSeason {
  season_number: number;
  episodes: MockEpisode[];
}

export interface MockEpisode {
  id: string;
  episode_number: number;
  title: string;
  video_url: string | null;
  duration: number | null;
  thumbnail_url: string | null;
  release_date: string | null;
  type: "Main" | "Special" | "Recap" | "OVA";
}

export interface MockNews {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  publishedAt: string;
  category: string;
  tags: string[];
}

export const MOCK_ANIME: MockAnime[] = [
"""

    for i, anime in enumerate(mock_anime):
        output += "  {\n"
        output += f'    id: "{anime["id"]}",\n'
        output += f'    slug: "{anime["slug"]}",\n'
        output += f'    titleEnglish: {json.dumps(anime["titleEnglish"])},\n'
        output += f'    titleRomaji: {json.dumps(anime["titleRomaji"])},\n'
        output += f'    titleNative: {json.dumps(anime["titleNative"])},\n'
        output += f'    synopsis: {json.dumps(anime["synopsis"])},\n'
        output += f'    format: "{anime["format"]}",\n'
        output += f'    status: "{anime["status"]}",\n'
        output += f'    season: "{anime["season"]}",\n'
        output += f'    seasonYear: {anime["seasonYear"]},\n'
        output += f'    episodeCount: {anime["episodeCount"]},\n'
        output += f'    episodeDurationMins: {anime["episodeDurationMins"]},\n'
        output += f'    ageRating: "{anime["ageRating"]}",\n'
        output += f'    sourceMaterial: "{anime["sourceMaterial"]}",\n'
        output += f'    audioLanguages: {json.dumps(anime["audioLanguages"])},\n'
        output += f'    subtitleLanguages: {json.dumps(anime["subtitleLanguages"])},\n'
        output += f'    genres: {json.dumps(anime["genres"])},\n'
        output += f'    studios: {json.dumps(anime["studios"])},\n'
        output += f'    communityScore: {anime["communityScore"]},\n'
        output += f'    libraryCount: {anime["libraryCount"]},\n'
        output += f'    gradient: {json.dumps(anime["gradient"])},\n'
        output += f'    emoji: {json.dumps(anime["emoji"])},\n'
        if anime.get('poster_url'):
            output += f'    poster_url: {json.dumps(anime["poster_url"])},\n'
        if anime.get('banner_url'):
            output += f'    banner_url: {json.dumps(anime["banner_url"])},\n'
        if anime.get('type'):
            output += f'    type: {json.dumps(anime["type"])},\n'
        if anime.get('language'):
            output += f'    language: {json.dumps(anime["language"])},\n'
        output += '    seasons: [\n'
        for season in anime.get('seasons', []):
            output += '      {\n'
            output += f'        season_number: {season["season_number"]},\n'
            output += '        episodes: [\n'
            for ep in season['episodes']:
                output += '          {\n'
                output += f'            id: {json.dumps(ep["id"])},\n'
                output += f'            episode_number: {ep["episode_number"]},\n'
                output += f'            title: {json.dumps(ep["title"])},\n'
                output += f'            video_url: {json.dumps(ep["video_url"])},\n'
                output += f'            duration: {ep["duration"]},\n'
                output += f'            thumbnail_url: {json.dumps(ep["thumbnail_url"])},\n'
                output += f'            release_date: {json.dumps(ep["release_date"])},\n'
                output += f'            type: "{ep["type"]}",\n'
                output += '          },\n'
            output += '        ],\n'
            output += '      },\n'
        output += '    ],\n'
        output += '  },\n'

    output += "];\n\nexport const MOCK_NEWS: MockNews[] = [];\n"

    with open('app/lib/mock-data.ts', 'w', encoding='utf-8') as f:
        f.write(output)

    print(f"Converted {len(mock_anime)} anime to mock-data.ts")

if __name__ == '__main__':
    convert()
