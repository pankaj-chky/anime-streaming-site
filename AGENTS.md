## Local dev notes

- Run: `npm run dev` (Next.js 16, Turbopack, Tailwind), binds 127.0.0.1:3000. No Docker/Postgres in this sandbox.
- The `@/server/*`, `@/features/*`, `@/lib/*`, `@/components/*` modules are functional stubs with realistic mock data shapes — all pages render without JS exceptions. Admin UI has been removed; only public routes remain.
- Data layers use `app/lib/mock-data.ts` (MOCK_ANIME, MOCK_NEWS) — shapes match every destructure in pages/routes.
- Tailwind 3.4+ with postcss.config.mjs and `app/globals.css` defining theme variables (`--color-ink`, `--color-muted`, etc.) and reusable component classes (.btn-primary, .btn-ghost, .card, .chip, .chip).
- Public pages: `/`, `/about`, `/anime/[slug]` all render styled pages with content. The admin panel has been removed from the navigation and page tree.
- Auth: `app/server/auth/session.ts` — session stub removed; all routes are public in this demo.

### New pages added in this session

- `/browse` — Anime browse/discovery page with grid view, genre filters, sort options, and search. Uses MOCK_ANIME data.
- `/anime/[slug]` — Anime detail page with banner, info stats, synopsis, episode list, and recommended anime. Uses MOCK_ANIME data.

## How to run

```
npm run dev
# then open http://127.0.0.1:3000
```

## What was fixed

1. **No `package.json`, `next.config`, `tsconfig`, `node_modules`** — scaffolded a minimal Next.js dev environment from scratch.
2. **No Tailwind/CSS** — installed Tailwind 3, created `app/globals.css` with full theme and reusable component classes (`.btn-primary`, `.btn-ghost`, `.card`, `.chip`), replacing unstyled plain text with a dark, animated anime streaming UI.
3. **None of the 70+ internal imports resolved** — built functional stubs for `@/lib/config`, `@/lib/utils`, `@/components/LegalShell`, `@/components/ui/primitives`, all `@/server/*` modules (`auth/session`, `http`, `data-access/admin`, `data-access/anime`, `data-access/news`, `data-access/requests`, `data-access/account`, `data-access/library`, `integrations/mail`, `integrations/storage`, `services/audit`, `services/recommendations`, `jobs`), and `@/features/*` (`AdminAnimeClient`, `AdminHomepageClient`, `AdminNewsClient`, `AdminDashboardActions`, `AdminRequestsClient`, `AdminStreamingClient`, `AdminUsersClient`, `AnimeDetailClient`).
4. **Shape mismatches** — fixed `getAdminDashboardOverview` and `adminGetHomepageConfig` to return objects matching the exact shapes their pages destructure (prevented `publishedAnime` crash).
5. **Admin panel removed** — deleted `app/admin/` directory, removed admin links from layout, updated all admin client components to stubs. All public routes (`/`, `/about`, `/anime/[slug]`) render without JS exceptions via `check_preview`.
6. **Browse page added** — `/browse` page with genre filters, sort options, search, and anime grid using Tailwind + lucide-react components.
7. **Anime detail page added** — `/anime/[slug]` dynamic route page with full anime detail, episode list (first 10 episodes), and "recommended for you" section using mock data.