# Implementation & Verification Status (`docs/STATUS.md`)

**Last updated:** 2026-12-07

## 1. Completed & Verified in This Workspace

| Area | Status | Notes |
| --- | --- | --- |
| **Database & Seed** | Complete | Local PG `17.12` running (`chaloanime`), versioned migration `0000_brief_ironclad.sql` (46 tables, 22 enums, 7 GIN indexes). Seeded with **46 fictional anime**, **1,413 episode rows** (including 1,042-ep `grand-horizon-voyagers`), **6 news articles**, **5 requests**, and **2 Better Auth accounts**. |
| **Artwork & Streams** | Complete (demo) | 10 bespoke AI-generated `.jpg` hero/poster visuals + 82 `sharp`-generated WebP variants & PWA icons (`public/artwork/generated/`, `public/icons/`). Note: 11th AI image request in the asset turn hit the 10-image/turn platform cap; newsroom covers use generated WebP artwork cleanly. 2 synthetic FFmpeg HLS fixtures (`fixture-alpha` 90s / `fixture-beta` 60s, 720p & 360p, `ja`/`hi` audio, 5 WebVTT subtitle tracks) under private `web/storage/streams/`. |
| **Backend Layering** | Complete | 7 `server/data-access/*` modules, 4 `server/services/*` modules, 4 `server/integrations/*` modules, recorded `server/jobs/index.ts`. **0 direct `@/server/db` imports in `web/app/api/**`.** |
| **API Routes (37)** | Complete | All Zod-validated with uniform `jsonOk`/`jsonError`/`handleApiError` envelopes, RBAC checks, origin checks on mutations, and PG fixed-window rate limits. |
| **UI Routes (49)** | Complete | Discovery, Detail (6 tabs), Watch Player (4 adapters), Library/History/Lists/Public Profile, Notifications, Auth + 5 Settings screens, Newsroom, Requests, full Admin Console (7 routes), Legal/Info/System (12 routes incl. 404/error/offline/maintenance). |
| **Accessibility & Themes** | Complete | Broadcast Week Dark & Light themes. Verified via `@axe-core/playwright` WCAG 2.1 AA across core routes (0 critical, 0 serious violations after fixes). |
| **Responsive Layout** | Complete | Verified zero horizontal overflow at `360×800`, `390×844`, `768×1024`, `1280×800`, and `1920×1080` via Playwright headless Chromium. |
| **Documentation** | Complete | `README.md` + all 7 `docs/*.md` files reflecting actual workspace code. |

## 2. Explicit External Integrations Not Live-Configured Locally
These integration boundaries are implemented cleanly in code and degrade gracefully when credentials are absent:

1. **Transactional Email (SMTP):** Currently writes verification & password-reset messages to an in-memory dev mailbox (inspectable in `/admin`) and server logs. Set `SMTP_URL` + `EMAIL_FROM` for real email delivery, and flip `requireEmailVerification` to `true` before opening public production registration.
2. **Object Storage (S3/R2):** Artwork uploads (`POST /api/admin/artwork`) validate magic bytes, re-encode to WebP with `sharp`, and save locally to `web/public/uploads/`. Wire `S3_*` credentials and enable the S3 client upload path before deploying stateless multi-replica containers.
3. **Managed Video CDN (`MANAGED` adapter):** Local playback uses synthetic HLS fixtures (`VIDEO_PROVIDER=local-hls`). Connect a real licensed CDN (Mux / Cloudflare Stream / CloudFront signed URLs) for production catalogues.
4. **Google OAuth:** Optional provider; UI buttons render only when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set.
5. **MyAnimeList API v2:** `/api/requests/mal-search` falls back cleanly with an honest badge and manual submission form when `MAL_CLIENT_ID` is unset.
6. **Legal Templates:** `/terms`, `/privacy`, `/cookies`, and `/copyright` are **drafts pending qualified legal counsel review** (not certified DPDP Act, 2023 or IT Rules, 2021 compliance documents).
7. **Error Tracking & Analytics:** No third-party APM/Sentry DSN is configured locally.

## 3. Known Host / Environment Notes
- Sandbox packages (`postgresql`, `ffmpeg`, Chromium shared libraries) and `/var/lib/postgresql` live outside `/home/user` workspace snapshots. Running on a fresh container requires Docker Compose (`docker-compose.yml`) or installing PG 17 + running `pnpm db:migrate && pnpm db:seed`.
- Production host preview sets `STRICT_FRAME_ANCESTORS` unset so iframe preview works; set `STRICT_FRAME_ANCESTORS=true` in real production environments.
- One minor peer-dependency warning remains (`better-call` expecting `zod@^4` while `zod@3.25.76` is installed). `drizzle-orm` was upgraded to `0.45.4` (resolving Better Auth's Drizzle peer warning and patching `GHSA-gpj5-g38j-94v9`).

## 4. Verification Ledger
*(Updated immediately after the final rebuild & E2E re-run.)*
- `pnpm typecheck`: **0 errors**
- `pnpm lint`: **0 errors, 0 warnings**
- `pnpm vitest run`: **3 files, 31 / 31 passed** (unit + live PostgreSQL integration)
- `pnpm build`: **PASS** (`next@16.5.1` Turbopack standalone, 86 routes)
- `pnpm test:e2e`: **20 / 20 passed (1.1m)** (5 viewports zero overflow + artwork integrity + 0 serious/critical axe-core WCAG 2.1 AA violations across dark & light routes + rights/HLS/traversal API + Viewer & Admin RBAC + 422 publish gate)
- `pnpm audit --prod --audit-level=moderate`: **10 remaining** (`4 moderate | 4 high | 2 critical`) after upgrading `drizzle-orm` to `0.45.4` (down from 11; see `docs/SECURITY.md` for details & mitigations)
