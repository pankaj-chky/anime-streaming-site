import Link from "next/link";
import { Star } from "lucide-react";

export interface AnimeCardData {
  id: string;
  slug: string;
  titleEnglish: string;
  titleRomaji: string;
  seasonYear: number;
  communityScore?: number;
  format?: string;
  gradient?: string;
  emoji?: string;
}

export function AnimeCard({ anime, large = false }: { anime: AnimeCardData; large?: boolean }) {
  const gradient = anime.gradient ?? "linear-gradient(135deg,#2a2e3a,#1a1e2a)";
  return (
    <Link href={`/anime/${anime.slug}`} className="group block">
      <div
        className="relative overflow-hidden rounded-2xl border border-line shadow-lg transition-transform duration-200 group-hover:-translate-y-1"
        style={{ aspectRatio: "2 / 3", background: gradient }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <span className="text-5xl drop-shadow-lg" aria-hidden="true">
            {anime.emoji ?? "🎬"}
          </span>
          <span className="mt-3 text-sm font-extrabold leading-tight text-white drop-shadow">
            {anime.titleEnglish}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
        {typeof anime.communityScore === "number" && (
          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 text-xs font-bold text-white backdrop-blur">
            <Star className="h-3 w-3 fill-[#ffb454] text-[#ffb454]" aria-hidden="true" />
            {anime.communityScore.toFixed(1)}
          </span>
        )}
      </div>
      <div className="mt-2.5">
        <p className="truncate text-sm font-bold text-ink">{anime.titleEnglish}</p>
        <p className="truncate text-xs text-muted">
          {anime.titleRomaji} · {anime.seasonYear}
        </p>
      </div>
    </Link>
  );
}
