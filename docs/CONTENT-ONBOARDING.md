# Legal Content & Rights Onboarding Guide (`docs/CONTENT-ONBOARDING.md`)

Chaloanime enforces a **rights-first, zero-piracy** publishing model. No episode stream can be published to viewers unless it is linked to an active, non-expired `rights_records` entry containing verified licensing metadata.

---

## 1. Prerequisites Before Uploading Any Title
Before adding a non-demo anime title to production, obtain and retain outside the app (in legal records):
1. Signed distribution, master, or public-performance licence agreement with the rights holder or authorised distributor.
2. Licensor legal name and internal/external licence reference ID (`license_ref`).
3. Exact territorial grant: `WORLDWIDE`, `ALLOWLIST` (explicit ISO-3166-1 alpha-2 country codes, e.g. `["IN", "BD", "LK", "NP"]`), or `BLOCKLIST` (excluded codes).
4. Exact UTC validity window (`valid_from` and `valid_until`).
5. Embedding permission (`allow_embed`) if using official licensor YouTube uploads (`YOUTUBE` adapter).
6. Cleared rights & attribution text for key art (posters, banners, episode stills) and subtitle translations.

---

## 2. Step-by-Step Admin Onboarding Workflow (`/admin`)

### Step A — Create the Anime Title (`/admin/anime`)
1. Open **Admin Console → Anime & episodes**.
2. Fill in `titleRomaji`, optional `titleEnglish` and `titleNative`, clean URL `slug`, `format` (`TV`, `MOVIE`, `OVA`, `ONA`, `SPECIAL`), `status` (`RELEASING`, `FINISHED`, `NOT_YET_RELEASED`, `HIATUS`, `CANCELLED`), `season` / `seasonYear`, `episodeCount`, `episodeDurationMins`, `ageRating`, synopsis, and audio/subtitle language codes.
3. Keep `isPublished` off while staging incomplete metadata.

### Step B — Upload Key Art & Set Focal Points (`/admin/anime`)
- Upload `POSTER` (recommended 2:3), `BANNER` (recommended 16:9 theatrical visual), or `STILL` (16:9) via the artwork uploader (`POST /api/admin/artwork`).
- The server verifies file magic bytes (JPEG/PNG/WebP only), caps file size, strips EXIF metadata, and re-encodes to optimised WebP via `sharp`.
- Record accurate attribution text (`attribution`) and set focal coordinates (`focalX`, `focalY`, `0–100%`) so responsive hero scrims and cropped thumbnails frame characters cleanly.
- Titles with missing artwork automatically render a typographic animation-exposure-sheet fallback (`SafeArtwork`).

### Step C — Create Episode Rows (`/admin/anime`)
- Add single episodes or use the **Bulk Episode Generator** (`POST /api/admin/episodes` with `mode: "bulk"`) to create sequential numbered episodes (tested up to 1,042 episodes for `grand-horizon-voyagers`).
- Optionally attach `episode_markers` (`RECAP`, `INTRO`, `OUTRO`) so the Watch Player renders timeline segments, skip buttons, and automatic outro-completion detection.

### Step D — Create a Verified Rights Record (`/admin/streaming`)
1. Open **Admin Console → Streaming & rights**.
2. Create a `rights_records` entry with:
   - `animeId`
   - `licensor` & `licenseRef`
   - `territoryMode` (`WORLDWIDE` | `ALLOWLIST` | `BLOCKLIST`) and exact ISO alpha-2 country list
   - `validFrom` and `validUntil` timestamps (`validUntil` must be strictly after `validFrom`)
   - `allowEmbed` boolean and `isActive: true`

### Step E — Prepare & Attach a Video Source (`/admin/streaming`)
Choose the appropriate playback adapter:

| Adapter | When to Use | Stream Location |
| --- | --- | --- |
| `HLS` | Self-hosted / private owner-controlled multi-variant HLS | Local `web/storage/streams/<streamKey>/master.m3u8` (outside `public/`) or signed HTTPS manifest |
| `MANAGED` | Licensed CDN (Mux / Cloudflare Stream / CloudFront) | Adapter token / playback ID |
| `YOUTUBE` | Official licensor YouTube channel uploads (where `allowEmbed: true`) | 11-char YouTube video ID (`extractSafeYoutubeId`); gated behind viewer cookie/embed consent |
| `EXTERNAL` | Official external distributor landing page | Validated `https://` URL (no inline playback) |

#### Local HLS Fixture Packaging Reference (`web/scripts/generate-streams.sh`)
If generating synthetic test streams locally for QA:
```bash
cd web && pnpm assets:streams
```
Real licensed master encodes should use ABR HLS ladders (e.g. 1080p/720p/480p/360p H.264/AAC or fMP4), separate audio renditions (`EXT-X-MEDIA TYPE=AUDIO`), and UTF-8 WebVTT subtitle tracks (`TYPE=SUBTITLES`) stored privately (never inside `public/`).

### Step F — Publish (Automated Rights Gate)
- Toggle a video source to **Published** (`PATCH /api/admin/streaming`, `kind: "TOGGLE_PUBLISH"`).
- `canPublishSource()` enforces:
  - Attached `rights_record` exists
  - `isActive === true`
  - `validUntil > validFrom` and `validUntil > now`
  - Non-empty `allowedRegions` if `territoryMode === "ALLOWLIST"`
- Attempting to publish an unrighted, inactive, or expired source is **rejected with HTTP `422`** and never exposed to viewers.
- Every rights/source creation, publish toggle, pause, and deletion writes an immutable row to `audit_logs`.

---

## 3. Takedowns, Expiry & Emergency Revocation
- **Scheduled expiry:** Once `now > validUntil`, `evaluatePlaybackRights()` immediately denies new authorisations with `RIGHTS_EXPIRED` — no manual batch job is required for enforcement.
- **Expiring-soon monitoring:** The `/admin` dashboard highlights rights expiring within 30 days (e.g. seeded `paper-crane-battalion`), complemented by the `check-expiring-rights` job.
- **Immediate takedown / copyright claim:** In **Admin Console → Streaming & rights**, deactivate the `rights_record` (`isActive = false`) or unpublish the `video_source`. Incoming claims submitted via `/copyright` or `/contact` land in **Admin Console → Users & reports**.
