import Link from "next/link";
import { Star } from "lucide-react";

export interface AnimeCardData {
  slug: string;
  titleEnglish: string;
  titleRomaji: string;
  seasonYear: number;
  communityScore: number;
  posterUrl: string;
  status: "watching" | "completed" | "planned" | "dropped" | "paused";
  rating?: number;
}

export function AnimeCard({ anime, large = false }: { anime: AnimeCardData; large?: boolean }) {
  return (
    <Link href={`/anime/${anime.slug}`} className="block">
      <article
        className="relative flex flex-col border border-border rounded-sm overflow-hidden bg-surface hover:bg-surface-hover transition-colors"
        style={{ aspectRatio: large ? "2 / 3" : undefined }}
      >
        <div className="relative aspect-[2/3]">
          <img
            src={anime.posterUrl}
            alt={anime.titleEnglish}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 z-10 flex items-center gap-1">
            <span className="px-2 py-1 border border-border text-[10px] uppercase tracking-widest text-sand">
              {anime.status.toUpperCase()}
            </span>
          </div>
        </div>
        <div className="px-3 py-2 flex-grow">
          <h3 className="text-sm font-bold text-sand mb-1">{anime.titleEnglish}</h3>
          <p className="text-xs text-sand-muted">{anime.titleRomaji} · {anime.seasonYear}</p>
          <div className="mt-2 flex items-center gap-1">
            <Star className="h-3 w-3 fill-accent text-accent" aria-hidden="true" />
            <span className="text-xs font-bold text-sand">{anime.communityScore.toFixed(1)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}