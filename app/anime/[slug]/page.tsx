import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Play, Star } from "lucide-react";
import Link from "next/link";
import { MOCK_ANIME } from "@/lib/mock-data";
import { getSiteName } from "@/lib/config";

export const metadata: Metadata = {
  title: { default: "Anime Detail · Chaloanime", template: "%s · Chaloanime" },
};

export default function AnimeDetailPage({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const allAnime = MOCK_ANIME;
  const anime = allAnime.find((a) => a.slug === slug);
  if (!anime) notFound();

  const similar = allAnime
    .filter((a) => a.id !== anime.id)
    .slice(0, 6)
    .map((a) => ({
      id: a.id,
      titleEnglish: a.titleEnglish,
      season: a.season,
      seasonYear: a.seasonYear,
      gradient: a.gradient,
    }));

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Header */}
      <header className="border-b border-line bg-[var(--surface)]/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5c8a] to-[#8a5cff] text-white shadow-lg shadow-[#ff5c8a]/30">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">{getSiteName()}</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Home</Link>
            <Link href="/browse" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Browse</Link>
            <Link href="/schedule" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Schedule</Link>
            <Link href="/news" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">News</Link>
            <Link href="/requests" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Requests</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/sign-in" className="btn-primary text-xs">Sign in</Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-6">

          {/* Left column - Anime info */}
          <div className="lg:col-span-7 space-y-4">
            {/* Banner */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--surface)] to-[#14173A]">
              <img
                src={anime.gradient}
                alt={anime.titleEnglish}
                className="h-[400px] w-full object-cover"
                style={{ background: anime.gradient }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)] to-transparent opacity-80"></div>
              <div className="relative z-10 flex flex-col items-start pt-4">
                <span className="text-xs font-medium uppercase tracking-wider text-muted">{anime.season} {anime.seasonYear}</span>
                <h1 className="mt-1 max-w-xl text-3xl font-black leading-tight tracking-tight text-[var(--ink)]">
                  {anime.titleEnglish}
                </h1>
                <p className="mt-0.5 text-base font-semibold text-muted">
                  {anime.titleRomaji} · {anime.ageRating}
                </p>
              </div>
            </div>

            {/* Info stats */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted">Episodes</p>
                <p className="mt-1 text-xl font-bold text-[var(--ink)]">{anime.episodeCount}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted">Duration</p>
                <p className="mt-1 text-xl font-bold text-[var(--ink)]">{anime.episodeCount * anime.episodeDurationMins} min</p>
              </div>
            </div>

            {/* Synopsis */}
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted">Synopsis</p>
              <p className="mt-1 text-lg leading-relaxed text-[var(--ink)] line-clamp-4">{anime.synopsis}</p>
            </div>

            {/* Episodes link */}
            <div>
              <Link
                href={`/anime/${anime.slug}/episodes`}
                className="mt-4 inline-flex items-center rounded-md border px-3 py-1.5 text-sm font-medium text-[var(--primary)] bg-[var(--primary)]/10 hover:bg-[var(--primary)] transition-colors"
              >
                <Play className="h-4 w-4 fill-current mr-1.5" aria-hidden="true" />
                Watch episodes
              </Link>
            </div>
          </div>

          {/* Right column - Episodes + Similar */}
          <div className="lg:col-span-5 space-y-4">
            {/* Episodes */}
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted">Episodes ({anime.episodeCount})</p>
              <div className="overflow-x-auto">
                <div className="min-w-full divide-y divide-line">
                  {[...Array(Math.min(anime.episodeCount, 10))].map((_, i) => {
                    const number = i + 1;
                    return (
                      <div
                        key={`ep-${number}`}
                        className="flex items-center rounded-md border px-3 py-1.5 text-sm font-medium text-[var(--ink)]"
                      >
                        <span className="w-8 text-center">{number}</span>
                        <span className="flex-1 truncate">Episode {number}</span>
                        <span className="w-20 text-right text-xs text-[var(--primary)]">24 min</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Similar anime */}
            {similar.length > 0 && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted">Recommended for you</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {similar.map((a) => (
                    <article
                      key={a.id}
                      className="rounded-xl overflow-hidden bg-[var(--surface)] transition-transform hover:-translate-y-1"
                    >
                      <img
                        src={a.gradient}
                        alt={a.titleEnglish}
                        className="h-20 w-full object-cover"
                        style={{ background: a.gradient }}
                      />
                      <div className="p-2">
                        <p className="text-xs font-medium text-muted uppercase tracking-wider">{a.season} {a.seasonYear}</p>
                        <h3 className="mt-0.5 text-sm font-bold leading-snug text-ink">{a.titleEnglish}</h3>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-line">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between text-xs text-muted">
            <div>{getSiteName()}</div>
            <div>
              <a href="/about" className="hover:text-ink">About</a>
              <span className="mx-2">|</span>
              <a href="/browse" className="hover:text-ink">Browse</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}