import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Watch Firefly Wedding (Hindi Dubbed) S1 E4 — Anime Voyage",
};

const STREAM_URL =
  "https://helloanime.in/streaming?type=Series&id=320909&s=1&ep=1&episode=4&src=blakite";

export default function DemoPlayerPage() {
  return (
    <main className="min-h-screen text-sand bg-charcoal">
      <header className="border-b border-sand bg-charcoal sticky top-0 z-40">
        <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="border border-sand px-2 py-[2px] uppercase text-[10px] font-bold tracking-wider text-sand">Anime Voyage</span>
          </Link>
          <Link
            href="/"
            className="border border-sand px-3 py-2 text-xs font-semibold uppercase tracking-wider text-sand-muted hover:text-sand hover:border-sand transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-xl sm:text-2xl font-bold text-sand mb-1">
          Firefly Wedding (Hindi Dubbed)
        </h1>
        <p className="text-sand-muted text-sm mb-4">Season 1 — Episode 4</p>

        <div className="relative w-full overflow-hidden rounded-xl bg-black" style={{ aspectRatio: "16 / 9" }}>
          <iframe
            src={STREAM_URL}
            className="absolute top-0 left-0 h-full w-full"
            style={{ border: "none" }}
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            scrolling="no"
            title="Firefly Wedding (Hindi Dubbed) — Season 1 Episode 4"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={STREAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-sand px-4 py-2 text-xs font-bold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors"
          >
            Open on HelloAnime ↗
          </a>
          <a
            href="https://blakiteapi.xyz/embed/320909/1-4"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-sand px-4 py-2 text-xs font-bold uppercase tracking-wider text-sand-muted hover:text-sand hover:border-sand transition-colors"
          >
            Direct stream (Blakite) ↗
          </a>
        </div>

        <p className="mt-4 text-xs text-sand-muted">
          Stream provided by a third party (HelloAnime / Blakite). If the player stays black, tap
          “Open on HelloAnime” — some providers block embedding on certain networks.
        </p>
      </div>
    </main>
  );
}
