# Architectural Decision Records (`docs/DECISIONS.md`)

## ADR-001: Direct `hls.js` React 19 Adapters Instead of `video.js`
- **Status:** Accepted
- **Context:** The application uses React 19.3 + Next.js 16 (Turbopack) and requires four distinct playback adapter types (`HLS`, `MANAGED`, `YOUTUBE`, `EXTERNAL`), skip markers (Recap/Intro/Outro), subtitle styling controls, dual audio track switching, and explicit WCAG 2.1 AA keyboard/ARIA compliance.
- **Decision:** Build `WatchPlayerClient.tsx` directly atop native `<video>` + `hls.js@1.7.4` with custom React controls and explicit capability flags (`VIDEO_ADAPTERS`), instead of wrapping `video.js`.
- **Consequences:** Much smaller client bundle, zero DOM mutation conflicts with React 19 strict rendering, full control over accessibility attributes (`label-content-name-mismatch`, focus rings, skip marker focus), and clean Safari native HLS fallback. Future DASH/DRM playback (e.g. Widevine/FairPlay) can plug into the `MANAGED` adapter descriptor via Shaka Player without rewriting UI controls.

## ADR-002: Fail-Closed Server-Side Rights Evaluation & Private Stream Storage
- **Status:** Accepted
- **Context:** Licensed anime rights vary strictly by territory and calendar window. Placing HLS playlists under `public/` would allow unauthenticated bypass of geo/window checks.
- **Decision:** Store synthetic HLS fixtures under private `web/storage/streams/` outside `public/`. Require every playable `video_sources` row to reference an active, unexpired `rights_records` row before Admin can publish (`canPublishSource` returns HTTP `422` otherwise). Unknown viewer regions resolve to `null` in production and only authorise `WORLDWIDE` sources. Serve manifests and segments exclusively through HMAC-SHA256 signed URLs (`/api/playback/stream/[token]/[...asset]`).
- **Consequences:** Eliminates accidental exposure of restricted streams; enforces defence-in-depth at both authorisation and asset-delivery time.

## ADR-003: Thin API Routes Delegating Strictly to `server/data-access/*`
- **Status:** Accepted
- **Context:** Scattering Drizzle queries directly inside HTTP route files invites inconsistent authorisation, duplicated joins, and untestable business logic.
- **Decision:** Confine all SQL/Drizzle queries to `server/data-access/*.ts`, `server/services/*.ts`, and `server/jobs/index.ts`. All 37 route handlers under `web/app/api/**` perform only auth/RBAC/origin/rate-limit/Zod checks and delegate to named helpers.
- **Consequences:** All domain logic is directly testable via Vitest integration tests without spinning up HTTP servers, and zero `@/server/db` imports remain in `web/app/api/**`.

## ADR-004: Better Auth + PostgreSQL Sessions & Relative Client Base Path
- **Status:** Accepted
- **Context:** The app runs behind dynamic preview proxy hosts (`https://{port}-{sandboxId}.e2b.app`) as well as standard production reverse proxies and Docker Compose.
- **Decision:** Use Better Auth `1.7.30` with the Drizzle PostgreSQL adapter (`server/auth/index.ts`), trust `https://*.e2b.app` plus configured `APP_URL`, and configure the React auth client (`lib/auth-client.ts`) with a relative `/api/auth` base path (never hardcoded `localhost`).
- **Consequences:** Works identically in local `localhost`, proxied live preview iframes, and custom production domains without CORS or hardcoded host breakage.

## ADR-005: Deterministic Explainable Recommendations (No Black-Box / Fake AI)
- **Status:** Accepted
- **Context:** Recommendations must accurately reflect real user library signals and show transparent reasoning without relying on external paid LLM APIs or fabricated engagement metrics.
- **Decision:** Implement `server/services/recommendations.ts` using weighted deterministic signals from the user's own `library_entries` (`WATCHING`, `COMPLETED`, `FAVOURITE`, 1–10 ratings, negative weights for `DROPPED`), genre/tag/studio/relation overlap, and persistent `recommendation_dismissals`. Each result returns an explicit human-readable `explanation` and `matchedFactors`.
- **Consequences:** Predictable, fast (<15 ms against PG), inspectable, zero external API cost, and supports instant dismiss + undo.

## ADR-006: Conditional Strict Framing Headers for Live Preview Compatibility
- **Status:** Accepted
- **Context:** Production deployments should send strict `X-Frame-Options: DENY`, `frame-ancestors 'none'`, and `HSTS`, whereas sandboxed live previews embed the app inside an HTTPS proxy iframe.
- **Decision:** Gate `X-Frame-Options: DENY`, `frame-ancestors 'none'`, and `Strict-Transport-Security` in `web/next.config.ts` on `NODE_ENV === "production" && STRICT_FRAME_ANCESTORS === "true"`.
- **Consequences:** Sandboxed iframe preview renders cleanly while production deployments enable strict clickjacking protection with a single env flag (`STRICT_FRAME_ANCESTORS=true`).

## ADR-007: Extract `parseBrowseParams` Out of `app/browse/page.tsx`
- **Status:** Accepted
- **Context:** Next.js 16 strictly forbids exporting arbitrary helper functions from App Router `page.tsx` modules during production builds.
- **Decision:** Place `parseBrowseParams` in `web/lib/browse-params.ts` and share it across `/browse`, `/search`, and unit tests.
- **Consequences:** Clean standalone Turbopack builds and direct unit-test coverage of query-parameter parsing.

## ADR-008: Exclude `storage/` from TypeScript & ESLint Globs
- **Status:** Accepted
- **Context:** FFmpeg MPEG-TS HLS video segments use the `.ts` file extension (`web/storage/streams/**/*.ts`), which matches TypeScript's default `**/*.ts` include glob (`TS1490: File appears to be binary`).
- **Decision:** Explicitly exclude `"storage"` in `web/tsconfig.json` and ignore `"storage/**"` in `web/eslint.config.mjs`.
- **Consequences:** `tsc --noEmit` and `eslint .` scan source code cleanly without reading binary video segments.
