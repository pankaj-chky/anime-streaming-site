import Link from "next/link";
import { Star } from "lucide-react";
export interface AnimeCardData {
  slug: string;
  titleEnglish: string;
  titleRomaji: string;
  seasonYear: number;
  communityScore: number;
  posterUrl: string;
  status: string;
  rating?: number;
}
export function AnimeCard({ anime, large = false }: { anime: AnimeCardData; large?: boolean }) {
  return (
    <Link href={`/anime/${anime.slug}`} className="block">
      <article className="border border-sand bg-surface-charcoal overflow-hidden group hover:bg-surface-charcoal/80 transition-colors">
        <div className="poster-frame relative aspect-[2/3] overflow-hidden">
          <img src={anime.posterUrl} alt={anime.titleEnglish} className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300" loading="lazy" />
        </div>
        <div className="p-4">
          <h3 className="font-bold text-sand mb-1 line-clamp-1">{anime.titleEnglish}</h3>
          <p className="text-xs text-sand-muted mb-2 line-clamp-2">{anime.titleRomaji}</p>
          <div className="flex items-center justify-between text-xs text-sand-muted">
            <span>{anime.seasonYear}</span>
            <span className="border border-sand px-1.5 py-0.5">{anime.status}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}