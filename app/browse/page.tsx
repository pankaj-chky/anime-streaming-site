import type { Metadata } from "next";
import Link from "next/link";
import { MOCK_ANIME } from "@/lib/mock-data";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getSiteName } from "@/lib/config";

export const metadata: Metadata = {
  title: { default: "Browse · Anime Voyage", template: "%s · Anime Voyage" },
};

export default function BrowsePage() {
  return (
    <div className="min-h-screen bg-[var(--color-ink)] text-[var(--color-parchment)]">
      <ThemeToggle />
      <header className="border-b border-border bg-[var(--color-surface-2)]/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-magenta)] text-ink shadow-lg shadow-[var(--color-coral)]/30">
              <svg
                className="h-4 w-4 fill-current"
                aria-hidden="true"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  stroke={ "currentColor" }
                  fill="none"
                  d="M12 15v4M5 12h14M5 9h5l14-4v2L16 5l-5-5L5 3v4l9 4v2L5 19v2z"
                />
              </svg>
            </span>
            <span className="text-lg font-extrabold tracking-tight text-parchment">{getSiteName()}</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-coral">Home</Link>
            <Link href="/browse" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-coral">Browse</Link>
            <Link href="/schedule" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-coral">Schedule</Link>
            <Link href="/news" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-coral">News</Link>
            <Link href="/requests" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-coral">Requests</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/sign-in" className="btn-primary text-xs">Sign in</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8">
        <aside className="mb-6">
          <div className="mb-4">
            <svg
              className="w-5 h-5 fill-current text-muted"
              aria-hidden="true"
              viewBox="0 0 24 24"
            >
              <path
                fill={ "currentColor" }
                d="M2.16 2.94a1.43 1.43 0 0 1 2.03 0L12 13.41l6.84-6.08a1.43 1.43 0 0 1 2.03 2.03L14.16 12l6.36 6.36a1.43 1.43 0 0 1 0 2.03L12 21.07l-6.84 6.08a1.43 1.43 0 0 1-2.03-2.03L9.84 12 3.48 5.64a1.43 1.43 0 0 1 0-2.03z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search anime..."
              className="ml-2 block w-full rounded-md border-border bg-[var(--color-surface-3)] text-[var(--color-parchment)] py-2.5 pr-8 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
            />
          </div>

          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-muted">Genres</span>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {["Sci-Fi", "Adventure", "Drama", "Action", "Fantasy"].map((genre) => (
                <button key={genre} className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-coral focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)]">
                  {genre}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-muted">Sort</span>
            <div className="mt-2 space-y-1">
              <button className="flex items-center rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-coral focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)]">
                Popularity
              </button>
              <button className="flex items-center rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-coral focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)]">
                A-Z
              </button>
              <button className="flex items-center rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-coral focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)]">
                Z-A
              </button>
            </div>
          </div>

          <div className="mt-4">
            <span className="text-xs font-medium uppercase tracking-wider text-muted">View</span>
            <div className="flex gap-1">
              <button className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-[var(--color-coral)] transition-colors">
                <svg className="h-3.5 w-3.5 fill-current" aria-hidden="true" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path stroke={ "currentColor" } fill="none" d="M12 15v4M5 12h14M5 9h5l14-4v2L16 5l-5-5L5 3v4l9 4v2L5 19v2z" />
                </svg>
              </button>
              <button className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted transition-colors">
                <svg className="h-3.5 w-3.5 fill-current" aria-hidden="true" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M10 9V7a5 5 0 0 1 10 0v2a5 5 0 0 1-10 0z" />
                  <path fill="currentColor" d="M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </button>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9 col-span-1">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {MOCK_ANIME.map((a) => (
              <article key={a.id} className="rounded-xl overflow-hidden bg-[var(--color-surface-2)] border border-border/30 hover:border-border transition-all duration-200">
                <div
                  className="relative h-48 w-full rounded-xl overflow-hidden bg-[var(--color-surface-2)]"
                  style={{ background: a.gradient }}
                >
                  <img
                    alt={a.titleEnglish}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ background: a.gradient }}
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs font-medium text-muted uppercase tracking-wider">{a.season} {a.seasonYear}</p>
                  <h3 className="mt-1 text-sm font-bold leading-snug text-[var(--color-parchment)]">{a.titleEnglish}</h3>
                  <p className="mt-0.5 text-xs text-muted line-clamp-2">{a.synopsis.substring(0, 80)}</p>
                </div>
              </article>
            ))}
          </div>

          {MOCK_ANIME.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted">
              <svg className="h-12 w-12 mx-auto fill-current mb-4" aria-hidden="true" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path stroke="currentColor" fill="none" d="M12 15v4M5 12h14M5 9h5l14-4v2L16 5l-5-5L5 3v4l9 4v2L5 19v2z" />
              </svg>
              <p>No anime found.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="mt-16 border-t border-border">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row justify-between text-xs text-muted">
            <div>{getSiteName()}</div>
            <div>
              <a href="/about" className="hover:text-coral">About</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}