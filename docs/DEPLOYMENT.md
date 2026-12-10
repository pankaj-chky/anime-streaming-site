# Deployment & Operations Runbook (`docs/DEPLOYMENT.md`)

## 1. Docker Compose Deployment (Recommended Reference)
The repository root includes a multi-stage `Dockerfile` (Node 20 Alpine, Next.js `standalone` output, non-root execution) and `docker-compose.yml` pairing PostgreSQL 17 with the Next.js server.

```bash
cp .env.example .env
# Fill in strong 32+ character secrets, real DATABASE_URL, APP_URL, and STRICT_FRAME_ANCESTORS=true

docker compose up -d --build
# Apply versioned SQL migrations + GIN indexes on first boot:
docker compose exec web pnpm db:migrate
```

> **Production Warning:** Do **NOT** run `pnpm db:seed` against a real production database — it inserts fictional demo fixtures and well-known local demo accounts (`admin@chaloanime.local` / `viewer@chaloanime.local`). Provision real admin accounts securely and promote roles via SQL or a one-off audited script.

## 2. Environment Variables (`.env.example`)

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | **Yes** | PostgreSQL 17 connection URI (`postgresql://user:pass@host:5432/chaloanime`). Ensure `pg_trgm` and `pgcrypto` extensions are enabled. |
| `BETTER_AUTH_SECRET` | **Yes** | Random ≥32-char secret for Better Auth session signing. |
| `HLS_SIGNING_SECRET` | **Yes** | Independent random ≥32-char HMAC-SHA256 secret for `/api/playback/stream/[token]/*`. |
| `CRON_SECRET` | **Yes (prod)** | Bearer secret protecting `POST /api/cron/[job]`. |
| `APP_URL` / `NEXT_PUBLIC_APP_URL` | **Yes** | Public HTTPS origin (e.g. `https://chaloanime.example`). |
| `STRICT_FRAME_ANCESTORS` | Recommended | Set `"true"` in production to emit `X-Frame-Options: DENY`, `CSP frame-ancestors 'none'`, and HSTS (`max-age=63072000`). Leave unset in iframe-based preview sandboxes. |
| `GEO_COUNTRY_HEADER` | Recommended | Reverse-proxy ISO-3166-1 alpha-2 country header (defaults check configured header, then `cf-ipcountry`, then `x-vercel-ip-country`). Must be **stripped/overwritten by your trusted edge proxy** so clients cannot spoof territories. |
| `DEV_DEFAULT_REGION` | Dev only | Fallback region (`IN`) honoured **only** when `NODE_ENV !== "production"`. Ignored in production (fail-closed `UNKNOWN`). |
| `ALLOW_PUBLIC_REGISTRATION` | Optional | `"true"` / `"false"` gate for `/sign-up`. |
| `MINIMUM_AGE_POLICY_CONFIRMED` | Optional | Must be `"true"` alongside `ALLOW_PUBLIC_REGISTRATION` in production once age-gating counsel sign-off is complete. |
| `VIDEO_PROVIDER` | Optional | `"local-hls"` (default dev fixtures) or managed provider slug. |
| `METADATA_PROVIDER` | Optional | `"fixture"` or `"mal"`. |
| `MAL_CLIENT_ID` | Optional | Official MyAnimeList API v2 client ID (server-only; never expose with `NEXT_PUBLIC_`). |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional | Enables optional Google OAuth buttons on `/sign-in` and `/sign-up`. |
| `SMTP_URL` / `EMAIL_FROM` | Optional | Real transactional email transport (falls back to in-memory dev mailbox when unset). |
| `S3_ENDPOINT`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_PUBLIC_BASE_URL` | Optional | S3-compatible object storage for artwork uploads (falls back to local `web/public/uploads/`). |

## 3. Reverse Proxy & Geo-Header Hardening
Place Nginx, Caddy, Cloudflare, or a cloud load balancer in front of Node on port `3000`:
1. Terminate TLS 1.2/1.3 and enforce HTTPS redirects.
2. **Strip client-supplied** `x-forwarded-for`, `cf-ipcountry`, `x-vercel-ip-country`, and `x-test-region` headers at the edge before injecting trusted values from the edge proxy / GeoIP database.
3. Forward `Host`, `X-Forwarded-Host`, and `X-Forwarded-Proto: https` so Better Auth origin verification succeeds.
4. Set `client_max_body_size 12m;` to accommodate image uploads (`POST /api/admin/artwork` enforces its own server-side size cap & magic-byte validation).

## 4. Health Check & Scheduled Background Jobs
- **Liveness / Readiness:** `GET /api/health` performs a real PostgreSQL `SELECT 1` query and returns `200 {"status":"ok","database":"connected","timestamp":"..."}` (or `503` on failure).
- **Scheduled Jobs (`POST /api/cron/[job]` with `Authorization: Bearer $CRON_SECRET`):**
  - `recompute-catalogue-stats` — Recomputes real `library_count`, `community_vote_count`, and `community_score` across `anime` (recommended hourly).
  - `publish-scheduled-news` — Transitions `SCHEDULED` news articles with `published_at <= now()` to `PUBLISHED` (recommended every 5 minutes).
  - `check-expiring-rights` — Scans `rights_records` expiring within 30 days and logs findings into `job_runs` (recommended daily).
  - `cleanup-rate-limits` — Purges expired `rate_limits` window rows (recommended daily).

All runs persist start time, duration, status (`RUNNING | SUCCESS | FAILED`), and summary text in `job_runs` (visible in `/admin`).

## 5. Standalone Server Static Assets Note
When running `node .next/standalone/server.js` outside the Docker image (where the `Dockerfile` already copies these), ensure `public/`, `.next/static/`, and `storage/` are copied or symlinked into `.next/standalone/` and environment variables from `web/.env` are exported into the process environment.

## 6. Backups & Recovery
- Schedule automated daily `pg_dump --format=custom` backups with encrypted off-site retention and periodic restore drills.
- Back up uploaded artwork (`web/public/uploads/` or your S3 bucket with versioning enabled).
- Rotate `BETTER_AUTH_SECRET` and `HLS_SIGNING_SECRET` on suspected compromise (note: rotating `HLS_SIGNING_SECRET` immediately invalidates all issued 1-hour stream URLs; clients re-authorise transparently on next play).

## 7. Low-Memory Build Guidance
On memory-constrained hosts (`<= 2 GiB RAM`, 0 swap), run Next.js builds with:
```bash
NODE_OPTIONS="--max-old-space-size=1024" pnpm build
```
and set PostgreSQL `shared_buffers=64MB`.
