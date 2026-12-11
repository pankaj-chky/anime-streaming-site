import Link from "next/link";
import { Play, Flame, Newspaper } from "lucide-react";
import { getPublishedContent } from "@/lib/db";
import { AnimeCard } from "@/components/AnimeCard";
interface CardData {
  slug: string;
  titleEnglish: string;
  titleRomaji: string;
  seasonYear: number;
  communityScore: number;
  posterUrl: string;
  status: string;
}
function toCardData(content: any): CardData {
  return {
    slug: content.slug,
    titleEnglish: content.title_english || content.title || content.titleEnglish,
    titleRomaji: content.title_romaji || content.titleOriginal || content.titleRomaji || content.title,
    seasonYear: content.season_year || content.releaseYear || content.seasonYear || 2024,
    communityScore: content.community_score || content.communityScore || 0,
    posterUrl: content.poster_url || content.posterUrl || content.posterUrl,
    status: content.status,
  };
}
export default async function HomePage() {
  const dbContent = (await getPublishedContent()) ?? [];
  const trending = dbContent.slice(0, 6).map(toCardData);

  return (
    <div className="min-h-screen text-sand bg-charcoal">
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-block border border-sand px-2 py-[1px] uppercase text-[10px] font-bold tracking-tighter text-sand-muted">Trending now</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {trending.length > 0 ? trending.map((anime) => <AnimeCard key={anime.slug} anime={anime} large />) : <div className="col-span-full text-sand-muted text-center py-8">No trending content available yet.</div>}
          </div>
        </div>
      </section>
    </div>
  );
}
