# Security Posture & Controls (`docs/SECURITY.md`)

## 1. Threat Model Summary
Chaloanime handles user accounts & credentials, private personal library/notes, RBAC administrative operations, licensed territorial video playback, user-submitted text/reports/requests, and server-side image uploads.

## 2. Implemented Security Controls

### Authentication & Session Management
- **Better Auth (`1.7.30`)** backed by PostgreSQL sessions (`session`, `account`, `user`, `verification`).
- Strong salted password hashing handled by Better Auth; zero plaintext passwords stored or returned in any DTO or API response.
- Minimum password complexity validated on sign-up and reset forms.
- HttpOnly session cookies scoped safely; active sessions viewable and individually revocable via `/settings/account` (`DELETE /api/account/sessions`).
- Account deletion (`POST /api/account/delete`) requires re-entering the account password **and** typing the exact confirmation phrase `DELETE MY ACCOUNT`, cascades deletion, and recomputes affected aggregate counts.
- **Local dev exception:** `requireEmailVerification` is set to `false` locally because SMTP is not configured in the sandbox. Enable `requireEmailVerification: true` alongside `SMTP_URL` before production launch.

### Authorisation (RBAC) & Origin Protection
- Three roles: `USER`, `MODERATOR`, `ADMIN`.
- Server helpers (`requireSession`, `requireStaff`, `requireAdmin` in `web/server/auth/session.ts`) run inside **every** protected API route and RSC layout.
- All `/api/admin/**` routes require `ADMIN` (except `/api/admin/requests` which permits `MODERATOR` via `requireStaff`). Verified by E2E tests: `USER` receives HTTP `403` on `/api/admin/anime` and an explicit `403 · Staff access required` gate on `/admin` without leaking admin DOM or queries.
- State-changing endpoints verify same-origin headers (`assertSameOrigin`) against configured `APP_URL` / request host.
- Cron endpoints (`/api/cron/[job]`) require `Authorization: Bearer $CRON_SECRET`.

### Licensed Stream Protection
- Private HLS fixtures reside under `web/storage/streams/` (outside Next.js `public/`).
- Playback requires server-side `evaluatePlaybackRights()` approval (`isPublished`, linked active `rights_records`, valid date window, territory allowlist/blocklist, fail-closed on unknown region in production).
- Authorised streams receive a **1-hour HMAC-SHA256 signed token** (`HLS_SIGNING_SECRET`), verified using constant-time `crypto.timingSafeEqual`.
- `GET /api/playback/stream/[token]/[...asset]` enforces:
  - `streamKey` strict allowlist regex (`^[a-z0-9-]+$`)
  - Canonical `path.resolve` containment preventing `../`, URL-encoded `%2e%2e`, null bytes, and symlink escapes
  - Strict extension/MIME allowlist (`.m3u8`, `.ts`, `.vtt`, `.m4s`, `.mp4`)
  - `Cache-Control: private, no-store` on playlist manifests
- Verified via Vitest unit tests + Playwright HTTP security tests (forged token → `403`, path traversal `..%2F..%2Fpackage.json` → blocked).

### Input Validation, XSS, SQLi & Open-Redirect Defences
- **SQL Injection:** All database queries use Drizzle ORM parameterised builders. Zero string-concatenated SQL. Zero `@/server/db` imports inside `web/app/api/**`.
- **Input Validation:** Every API route validates payloads and query parameters with strict Zod schemas.
- **XSS / Safe Markdown:** `SafeMarkdown.tsx` renders Markdown without `dangerouslySetInnerHTML` and filters all link/image URLs through `isSafeHref()` / `isSafeImageSrc()` (blocking `javascript:`, `data:`, `vbscript:`).
- **Open Redirects:** Post-auth redirects pass through `safeRedirectPath()`, rejecting protocol-relative (`//evil.example`), backslash (`/\`), and absolute external URLs.
- **File Uploads (`POST /api/admin/artwork`):** Admin-only; checks byte size limits, validates image magic bytes, decodes and re-encodes via `sharp` to clean WebP (stripping EXIF and polyglot payloads), generates UUID filenames, and never executes uploaded files.
- **Secrets Hygiene:** `MAL_CLIENT_ID`, `BETTER_AUTH_SECRET`, `HLS_SIGNING_SECRET`, `CRON_SECRET`, `SMTP_URL`, and `S3_SECRET_ACCESS_KEY` are strictly server-only (validated in `lib/env.ts`, never prefixed with `NEXT_PUBLIC_`). `web/.env` is listed in `.gitignore`.

### Rate Limiting & Audit Logging
- **PostgreSQL Fixed-Window Rate Limiter (`server/services/rate-limit.ts`):** Throttles auth, report submissions, playback issue reports, anime requests, votes, and search proxy calls without requiring Redis locally.
- **Immutable Audit Trail (`audit_logs`):** Records actor user ID, action, target type/ID, IP address, and metadata for administrative mutations (anime CRUD, artwork upload, rights/source creation & publish toggles, news publishing, request merges, user role/suspension changes, report resolution).

### HTTP Security Headers (`web/next.config.ts`)
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` restricting camera, microphone, geolocation, and payment APIs
- Content-Security-Policy with `object-src 'none'`, `base-uri 'self'`, and YouTube `frame-src` allowed strictly for official `youtube-nocookie.com` embeds (only mounted after explicit user consent)
- Conditional on `NODE_ENV === "production" && STRICT_FRAME_ANCESTORS === "true"`: `X-Frame-Options: DENY`, `frame-ancestors 'none'`, and `Strict-Transport-Security`.

## 3. Dependency Audit Findings (`pnpm audit --prod`)
Last executed: `2026-12-07` (`pnpm audit --prod --audit-level=moderate` — see results recorded below before/after patching):

| Severity | Package | Advisory | Notes / Mitigation |
| --- | --- | --- | --- |
| High *(patched)* | `drizzle-orm` `<0.45.2` | `GHSA-gpj5-g38j-94v9` (SQL identifier escaping) | **Patched:** upgraded to `drizzle-orm@0.45.4` in `web/package.json` (and app uses static schema identifiers only). |
| High | `sharp` `<0.35.5` | `CVE-2026-33327/33328/35590/35591`, `GHSA-rgj7-g3m4-5g8c`, `CVE-2026-96889` | Artwork upload endpoint is strictly `ADMIN`-only (`requireAdmin`) and accepts only JPEG/PNG/WebP magic bytes (SVG/HEIF rejected). Upgrade `sharp` to `>=0.35.5` when building production Docker image. |
| High | `zod` `<4.6.6` | `GHSA-mrhx-c7xc-m3w5` (oversized collection memory) | API routes bound string/array lengths explicitly and sit behind body-size limits. Migrating `zod` v3 → v4 is a breaking major upgrade deferred to a dedicated maintenance task. |
| Critical / Mod | `tinypool`, `vitest`, `@vitest/mocker`, `esbuild` | Transitive optional deps under `better-auth` (`better-auth > vitest > tinypool`, `drizzle-kit > esbuild`) | Dev/test libraries — **never imported or executed in production request handling** (and stripped from `.next/standalone` bundle). |

## 4. Reporting Security Issues
Do not post unpatched vulnerabilities publicly. In production, configure a dedicated `security@` contact and `/.well-known/security.txt` before launch.
