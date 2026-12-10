# Product & Functional Specification (`docs/SPEC.md`)

## 1. Purpose
Chaloanime is a modern, rights-gated anime discovery, progress-tracking, editorial newsroom, community-request, and lawful streaming web platform designed for India-first regional streaming while supporting worldwide and multi-territory distribution windows.

## 2. Visual Design System ("Broadcast Week")
- **Mood & Aesthetic:** Nocturnal anime broadcast timetable — structured grids, crisp hairline rules, tabular numerals, theatrical 16:9 key visuals with deep left-edge scrims, and restrained functional accent colours.
- **Colour Tokens (`web/app/globals.css`):**
  - **Dark theme (default):** Ground `#14173A`, Surface `#1F2352`, Elevated `#272C64`, Ink `#F4F6FD`, Muted `#A9AFD1`, Progress `#6FA8FF` (`#0C1230` ink), Live `#FF6B6B` (`#1A0910` ink), Status OK `#7BE3B5`, Status Warn `#FFD27D`.
  - **Light theme:** Ground `#F4F6FD`, Surface `#FFFFFF`, Elevated `#EAEEFB`, Ink `#14173A`, Muted `#4E547A`, Progress `#1F55C7` (`#F4F6FD` ink), Live `#C4272F` (`#FFFFFF` ink), Status OK `#0D6844`, Status Warn `#7C4A03`.
- **Signature Component (`EpisodeStrip`):** Inspired by traditional animation exposure sheets (timesheets). Each episode segment encodes state using **both shape and colour** (`watched` solid fill, `in_progress` partial fill, `unwatched` hollow outline, `new` live outline + indicator dot, `upcoming` dashed outline) plus an always-present accessible screen-reader caption (`describeEpisodeStrip`). Long-running series (such as the 1,042-episode seeded series `grand-horizon-voyagers`) group cleanly into 25- or 100-episode range tabs.
- **Responsive Breakpoints:** Verified without horizontal overflow at `360×800`, `390×844`, `768×1024`, `1280×800`, and `1920×1080`. Desktop navigation displays at `lg` (`>=1024px`); mobile & tablet below `lg` use a compact top bar paired with a 5-tab fixed bottom navigation bar (`Home`, `Browse`, `Schedule`, `Library`, `You`).

## 3. Complete Route Map (49 UI Routes + 37 API Routes = 86 Routes)

### Discovery & Watch
- `/` — 11-band Homepage (Hero Spotlight, Airing Today timetable, Continue Watching, Explainable Recommendations, Trending/Staff Picks, Most Tracked, Recently Added, Editorial Collections, Genre shortcuts, Latest Newsroom posts, Community Requests CTA)
- `/browse` — Multi-facet catalogue filter (genre, tags, format, status, season, year range, studio, episode count bucket, audio/subtitle language, region, playable-only, min score, exclude library, sort, mobile FilterSheet)
- `/search` — Full-text + trigram fuzzy search results
- `/genres`, `/genres/[slug]` — Genre index & detail feeds
- `/seasons`, `/seasons/[year]/[season]` — Seasonal charts
- `/schedule` — 7-day local-timezone simulcast timetable
- `/collections/[slug]` — Curated editorial collections
- `/random` — Filtered random title redirect
- `/anime/[slug]` — 6-tab title detail (Overview, Episodes, Streaming & Rights, Relations, Characters/Staff/Artwork, Details), countdown banner, rating & library controls, report dialog
- `/watch/[slug]/[episodeNumber]` — Rights-gated 4-adapter video player stage + episode drawer + skip markers + subtitle styling + issue reporting

### Community & Editorial
- `/news`, `/news/[slug]` — Category/query-filtered newsroom & article detail with safe Markdown rendering
- `/requests` — Official MyAnimeList API v2 proxy lookup (when `MAL_CLIENT_ID` is set) + manual submission fallback, optimistic 1-vote-per-account toggle, status filter, top-requested leaderboard, personal submissions panel

### Authentication, Library & Account
- `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password`, `/verify-email`, `/welcome`
- `/library`, `/library/history`, `/library/lists`, `/lists/[id]`, `/u/[handle]`, `/notifications`
- `/settings` (redirects to `/settings/account`), `/settings/{account,playback,appearance,notifications,privacy}`

### Admin Operations Console (RBAC: `ADMIN` / `MODERATOR`)
- `/admin` — Overview KPIs, expiring-rights alerts, provider statuses, manual job runner, dev mailbox preview, recent audit log
- `/admin/anime` — Title CRUD, single & bulk episode generator, WebP artwork uploader with focal point coordinates
- `/admin/streaming` — Rights records & video sources CRUD, publish gate enforcement (`422` without valid active rights)
- `/admin/homepage` — Curated collection & spotlight slide ordering
- `/admin/news` — Draft / Scheduled / Published article CMS
- `/admin/requests` — Status transitions (`SUBMITTED`, `REVIEWING`, `ACCEPTED`, `FULFILLED`, `DECLINED`), staff notes, duplicate merge (deduplicating user votes)
- `/admin/users` — Role management, account suspension, content & playback report triage

### Legal, Info & System Pages
- `/about`, `/help`, `/credits`, `/contact` (posts to `POST /api/reports`)
- `/terms`, `/privacy`, `/cookies` (interactive consent toggles), `/copyright` — clearly labelled **DRAFT — PENDING LEGAL COUNSEL REVIEW**; reference India's DPDP Act, 2023 and IT Rules, 2021 without claiming certified compliance
- `/offline`, `/maintenance`, `not-found.tsx` (404), `error.tsx` (500)

## 4. Playback Progress & Completion Rules
- **Resume threshold:** Resumes only when `positionSeconds > 30` and episode is incomplete (`shouldResumeEpisode`).
- **Completion threshold:** Automatically marks episode complete at `>= 90%` of duration **or** once reaching an `OUTRO` marker start timestamp (`isEpisodeComplete`).
- **Auto-library promotion:** Watching Episode 1 can update library status to `WATCHING`; completing all episodes of a `FINISHED` series promotes the entry to `COMPLETED`.
- **Guest progress:** Stored in browser `localStorage` (`lib/guest-progress.ts`) when optional preference storage is permitted; offered for merge into PostgreSQL upon sign-in via `POST /api/progress/merge`.

## 5. Seeded Edge-Case Fixtures
| Scenario | Seeded Slug |
| --- | --- |
| Worldwide active HLS (`fixture-alpha` / `fixture-beta`) | `monsoon-rail-nocturne`, `orbital-shrine-gate`, `blades-of-the-ash-pavilion`, `clockwork-raga-conservatory` |
| India-only allowlist (`IN`) | `echoes-of-deccan` (Ep 1) |
| Japan-only allowlist (`JP`, blocked in `IN`) | `winter-go-parlor` (Ep 1) |
| Expired rights window | `midnight-rangers-ova` |
| Future rights window (not yet valid) | `coral-frequency` |
| Expiring soon (+14 days) | `paper-crane-battalion` |
| Unpublished source with no rights record | `silver-sitar` |
| External link & YouTube embed adapter | `crimson-origami-film` |
| Long-running 1,042-episode series | `grand-horizon-voyagers` |
| Extra-long title stress test | `monsoon-chai-dispatcher` |
| Missing artwork & incomplete metadata | `unlisted-signal-zero` (Romaji-only `Mitoroku Shingou Zero`), `paper-lantern-sketch`, `untitled-studio-k-project` |
