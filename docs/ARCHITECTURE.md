# System Architecture (`docs/ARCHITECTURE.md`)

## 1. High-Level Stack
- **Runtime & Framework:** Next.js `16.5.1` (App Router, Turbopack, `output: "standalone"`), React `19.3.1`, Node.js `20`.
- **Styling & UI:** Tailwind CSS `4.3.5`, Radix UI primitives (`DropdownMenu`, `Dialog`), `lucide-react` icons, CSS custom-property theme switching (`data-theme="dark" | "light"`).
- **Database & ORM:** PostgreSQL `17` (`pg@8.23.1` connection pool) + Drizzle ORM `0.45.4` with versioned SQL migrations (`web/drizzle/0000_brief_ironclad.sql`).
- **Authentication:** Better Auth `1.7.30` with Drizzle PostgreSQL adapter, cookie-backed server sessions, bcrypt/scrypt password hashing, and optional Google OAuth.
- **Media & Assets:** `hls.js@1.7.4` for client-side adaptive HLS playback; FFmpeg (`scripts/generate-streams.sh`) for synthetic multi-variant test fixtures; `sharp@0.34.5` for server-side image validation & WebP re-encoding.
- **Validation:** Zod `3.25.76` on environment variables (`lib/env.ts`) and every API route handler.

## 2. Strict Layered Backend Design

```text
app/**/page.tsx (RSC) & app/api/**/route.ts (thin HTTP handlers)
        │  Zod input validation, auth/RBAC/origin checks, rate limits
        ▼
server/data-access/*.ts (anime, library, playback, news, requests, account, admin)
        │  Typed DTO mapping, transactions, pagination
        ▼
server/services/*.ts (rights, rate-limit, audit, recommendations)
server/integrations/* (video/adapters, storage, mail, metadata)
server/jobs/index.ts (recorded background jobs)
        │
        ▼
server/db/{schema,index}.ts  ──▶  PostgreSQL 17 (46 tables + 7 GIN indexes)
```

**Verified invariant:** Zero direct `@/server/db` imports exist inside `web/app/api/**`. All 37 route handlers delegate data persistence to `server/data-access/*` and `server/services/*`, and use shared `jsonOk` / `jsonError` / `handleApiError` helpers in `server/http.ts`.

## 3. Relational Schema Overview (46 Tables, 22 Enums)
Defined in `web/server/db/schema.ts` and applied by `web/drizzle/0000_brief_ironclad.sql`:
- **Auth & Users:** `user`, `session`, `account`, `verification`, `user_profiles`, `user_preferences`, `user_genre_preferences`.
- **Catalogue:** `anime`, `anime_alt_titles`, `genres`, `anime_genres`, `tags`, `anime_tags`, `studios`, `anime_studios`, `anime_relations`, `characters`, `anime_characters`, `staff`, `anime_staff`, `artwork_assets`, `external_links`, `airing_schedules`.
- **Episodes & Legal Streaming:** `episodes`, `episode_markers`, `rights_records`, `video_sources`, `audio_tracks`, `subtitle_tracks`, `playback_events`, `playback_reports`.
- **Library & Engagement:** `library_entries`, `episode_progress`, `watch_history`, `custom_lists`, `custom_list_items`, `notifications`, `recommendation_dismissals`.
- **Editorial & Requests:** `collections`, `collection_items`, `news_articles`, `news_article_anime`, `anime_requests`, `anime_request_votes`.
- **Operations & Safety:** `reports`, `audit_logs`, `rate_limits`, `job_runs`.

### Search Indexing (7 PostgreSQL GIN Indexes)
Created idempotently in `web/server/db/migrate.ts`:
- `pg_trgm` trigram indexes on `anime` English/Romaji/Native titles & `anime_alt_titles` for typo-tolerant search and autocomplete (`/api/search/suggestions`).
- Full-text `tsvector` GIN indexes on `anime` metadata and `news_articles` for weighted ranking.

## 4. Playback & Stream Token Flow
1. Viewer requests `/watch/[slug]/[episodeNumber]` (SSR) or `GET|POST /api/playback/authorize`.
2. Server resolves ISO-3166-1 alpha-2 country via `resolveViewerRegion(headers)` reading the configured reverse-proxy header (`GEO_COUNTRY_HEADER`, `cf-ipcountry`, `x-vercel-ip-country`). In production, missing/unknown headers resolve to `null` (`UNKNOWN`), permitting **only** `WORLDWIDE` sources.
3. `evaluatePlaybackRights()` checks: `isPublished`, linked `rights_record`, `isActive`, `validFrom <= now <= validUntil`, territory `WORLDWIDE` / `ALLOWLIST` / `BLOCKLIST`, and YouTube embed flags.
4. For authorised `HLS` fixtures, `signStreamToken()` issues a 1-hour HMAC-SHA256 token containing `{ sourceId, streamKey, region, exp }`.
5. `GET /api/playback/stream/[token]/[...asset]` verifies signature (`crypto.timingSafeEqual`), expiry, safe `streamKey` regex (`^[a-z0-9-]+$`), rejects `..`/absolute path traversal via `path.resolve` containment inside `web/storage/streams/`, enforces MIME allowlists (`.m3u8`, `.ts`, `.vtt`, `.m4s`, `.mp4`), supports byte `Range` requests, and streams directly from private disk with `Cache-Control: private, no-store` on manifests.

## 5. Swappable Integration Boundaries

| Boundary | Path | Active Local Implementation | Production Swap Hook |
| --- | --- | --- | --- |
| **Video Streaming** | `server/integrations/video/adapters.ts` | Local FFmpeg HLS fixtures via HMAC proxy (`VIDEO_PROVIDER=local-hls`) | Managed video CDN (Mux / Cloudflare Stream / Bunny / S3+CloudFront signed URLs) |
| **Object Storage** | `server/integrations/storage/index.ts` | Magic-byte verified `sharp` WebP conversion written to `web/public/uploads/` | S3-compatible bucket (`S3_ENDPOINT`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`) |
| **Transactional Mail** | `server/integrations/mail/index.ts` | In-memory dev mailbox (viewable in `/admin`) + structured console log | SMTP transport (`SMTP_URL`, `EMAIL_FROM`) |
| **Metadata Lookup** | `server/integrations/metadata/index.ts` | Local fixture mode + official MyAnimeList API v2 proxy (5-min memory cache) | Set `MAL_CLIENT_ID` for live MAL v2 lookup (never exposed to client bundle) |
| **Rate Limiting** | `server/services/rate-limit.ts` | PostgreSQL atomic fixed-window `rate_limits` table | Optional Redis swap behind the same helper signature |
| **Background Jobs** | `server/jobs/index.ts` | Manual trigger (`/api/admin/jobs`) & authenticated cron endpoint (`/api/cron/[job]`) | External scheduler (systemd timer, Kubernetes CronJob, GitHub Actions, Cloud Scheduler) |
