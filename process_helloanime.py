import json
import re

with open('/tmp/all_anime.json', encoding='utf-8') as f:
    data = json.load(f)

series = data['data']['series']
movies = data['data']['movies']
dramas = data['data'].get('dramas', {})

def slugify(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')

def extract_blakite_embed(tmdb_id, season=None, episode=None, is_movie=False):
    if is_movie:
        return f"https://blakiteapi.xyz/embed/{tmdb_id}"
    else:
        return f"https://blakiteapi.xyz/embed/{tmdb_id}/{season}-{episode}"

def extract_helloanime_stream_url(tmdb_id, season=None, episode=None, is_movie=False, language="ORG"):
    if is_movie:
        return f"https://helloanime.in/streaming.html?type=Movie&id={tmdb_id}&src=blakite"
    else:
        return f"https://helloanime.in/streaming.html?type=Series&id={tmdb_id}&src=blakite&s={season}&ep={episode}"

processed_anime = []
for key, val in series.items():
    tmdb_id = val.get('tmdbId', key)
    title = val.get('title', 'Unknown')
    language = val.get('language', 'ORG')
    tmdb_data = val.get('TMDB_DATA', {})
    images = val.get('IMAGES', {})
    slug = slugify(title)
    seasons = []
    total_episodes = 0
    for skey, sval in val.get('seasons', {}).items():
        season_num = sval.get('seasonNumber', int(skey))
        total_eps = sval.get('totalEpisodes', 0)
        total_episodes += total_eps
        rid_map = sval.get('rid', {})
        episodes = []
        for ep_num in range(1, total_eps + 1):
            ep_str = str(ep_num)
            rumble_id = rid_map.get(ep_str, '')
            blakite_embed = extract_blakite_embed(tmdb_id, season_num, ep_num)
            ha_url = extract_helloanime_stream_url(tmdb_id, season_num, ep_num, is_movie=False, language=language)
            episodes.append({
                "episode_id": f"{slug}-s{season_num}e{ep_num}",
                "anime_id": tmdb_id,
                "anime_name": title,
                "season": season_num,
                "episode_no": ep_num,
                "episode_title": f"Episode {ep_num}",
                "thumbnail_url": images.get('poster', ''),
                "duration": "24:00",
                "video_url": blakite_embed,
                "helloanime_url": ha_url,
                "language": language,
                "release_date": tmdb_data.get('releaseDate', ''),
                "episode_type": "Main",
                "description": tmdb_data.get('synopsis', ''),
                "rumble_id": rumble_id,
                "source": "blakiteapi"
            })
        seasons.append({
            "season_number": season_num,
            "status": sval.get('status', 'Ongoing'),
            "total_episodes": total_eps,
            "episodes": episodes
        })
    processed_anime.append({
        "anime_id": tmdb_id,
        "slug": slug,
        "title_english": title,
        "title_romaji": title,
        "title_native": title,
        "synopsis": tmdb_data.get('synopsis', ''),
        "format": "TV",
        "status": "Released",
        "season": "completed",
        "season_year": int(tmdb_data.get('releaseDate', '2024')[:4]) if tmdb_data.get('releaseDate') else 2024,
        "episode_count": total_episodes,
        "episode_duration_mins": 24,
        "age_rating": "PG-13",
        "source_material": "Original",
        "audio_languages": [language],
        "subtitle_languages": ["English"],
        "genres": tmdb_data.get('genres', []),
        "studios": [],
        "community_score": int(float(tmdb_data.get('rating', '0')) * 10) if tmdb_data.get('rating') else 0,
        "library_count": 0,
        "gradient": "to-gradient-to-r [132_174_255_100]",
        "emoji": "📺",
        "poster_url": images.get('poster', ''),
        "banner_url": images.get('backdrop', ''),
        "type": "Series",
        "language": language,
        "source": "blakiteapi",
        "seasons": seasons
    })

processed_movies = []
for key, val in movies.items():
    tmdb_id = val.get('tmdbId', key)
    title = val.get('title', 'Unknown')
    language = val.get('language', 'ORG')
    tmdb_data = val.get('TMDB_DATA', {})
    images = val.get('IMAGES', {})
    slug = slugify(title)
    blakite_embed = extract_blakite_embed(tmdb_id, is_movie=True)
    ha_url = extract_helloanime_stream_url(tmdb_id, is_movie=True, language=language)
    processed_movies.append({
        "anime_id": tmdb_id,
        "slug": slug,
        "title_english": title,
        "title_romaji": title,
        "title_native": title,
        "synopsis": tmdb_data.get('synopsis', ''),
        "format": "Movie",
        "status": "Released",
        "season": "completed",
        "season_year": int(tmdb_data.get('releaseDate', '2024')[:4]) if tmdb_data.get('releaseDate') else 2024,
        "episode_count": 1,
        "episode_duration_mins": 90,
        "age_rating": "PG-13",
        "source_material": "Original",
        "audio_languages": [language],
        "subtitle_languages": ["English"],
        "genres": tmdb_data.get('genres', []),
        "studios": [],
        "community_score": int(float(tmdb_data.get('rating', '0')) * 10) if tmdb_data.get('rating') else 0,
        "library_count": 0,
        "gradient": "to-gradient-to-r [132_174_255_100]",
        "emoji": "🎬",
        "poster_url": images.get('poster', ''),
        "banner_url": images.get('backdrop', ''),
        "type": "Movie",
        "language": language,
        "source": "blakiteapi",
        "video_url": blakite_embed,
        "helloanime_url": ha_url,
        "duration": "90:00",
        "release_date": tmdb_data.get('releaseDate', '')
    })

processed_dramas = []
for key, val in dramas.items():
    tmdb_id = val.get('tmdbId', key)
    title = val.get('title', 'Unknown')
    language = val.get('language', 'ORG')
    tmdb_data = val.get('TMDB_DATA', {})
    images = val.get('IMAGES', {})
    slug = slugify(title)
    blakite_embed = extract_blakite_embed(tmdb_id, is_movie=True)
    ha_url = extract_helloanime_stream_url(tmdb_id, is_movie=True, language=language)
    processed_dramas.append({
        "anime_id": tmdb_id,
        "slug": slug,
        "title_english": title,
        "title_romaji": title,
        "title_native": title,
        "synopsis": tmdb_data.get('synopsis', ''),
        "format": "Drama",
        "status": "Released",
        "season": "completed",
        "season_year": int(tmdb_data.get('releaseDate', '2024')[:4]) if tmdb_data.get('releaseDate') else 2024,
        "episode_count": 1,
        "episode_duration_mins": 60,
        "age_rating": "PG-13",
        "source_material": "Original",
        "audio_languages": [language],
        "subtitle_languages": ["English"],
        "genres": tmdb_data.get('genres', []),
        "studios": [],
        "community_score": int(float(tmdb_data.get('rating', '0')) * 10) if tmdb_data.get('rating') else 0,
        "library_count": 0,
        "gradient": "to-gradient-to-r [132_174_255_100]",
        "emoji": "📺",
        "poster_url": images.get('poster', ''),
        "banner_url": images.get('backdrop', ''),
        "type": "Drama",
        "language": language,
        "source": "blakiteapi",
        "video_url": blakite_embed,
        "helloanime_url": ha_url,
        "duration": "60:00",
        "release_date": tmdb_data.get('releaseDate', '')
    })

all_content = processed_anime + processed_movies + processed_dramas

output = {
    "total_anime": len(processed_anime),
    "total_movies": len(processed_movies),
    "total_dramas": len(processed_dramas),
    "total_episodes": sum(a["episode_count"] for a in processed_anime),
    "anime": processed_anime,
    "movies": processed_movies,
    "dramas": processed_dramas,
    "all_content": all_content
}

with open('/workspace/scraped_helloanime_data.json', 'w', encoding='utf-8') as f:
    json.dump(output, f, indent=2, ensure_ascii=False)

print(f"Processed {len(processed_anime)} series, {len(processed_movies)} movies, {len(processed_dramas)} dramas")
print(f"Total episodes: {sum(a['episode_count'] for a in processed_anime)}")
print("Saved to /workspace/scraped_helloanime_data.json")
