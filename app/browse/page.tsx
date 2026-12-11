import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedContent } from "@/lib/db";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimeCard } from "@/components/AnimeCard";
import { getSiteName } from "@/lib/config";
export const metadata: Metadata = {
  title: "Browse · Anime Voyage",
  description: "Discover anime streaming titles.",
};
export default async function BrowsePage() {
  const content = (await getPublishedContent()) ?? [];
  const cards = content.map((c: any) => ({
    slug: c.slug,
    titleEnglish: c.title_english || c.title,
    titleRomaji: (c.title_romaji || c.title_original) ?? c.title,
    seasonYear: c.season_year || c.release_year || 2024,
    communityScore: c.community_score || 0,
    posterUrl: c.poster_url || c.posterUrl,
    status: c.status,
  }));
  return (
    <div className="bg-charcoal min-h-screen text-sand p-4 sm:p-6">
      <nav className="flex items-center gap-4 text-sand-muted mb-8">
        <Link href="/" className="hover:text-sand transition-colors">Home</Link>
        <span>/</span>
        <span>Browse</span>
        <ThemeToggle />
      </nav>
      <h1 className="text-3xl font-bold tracking-tight mb-6 text-sand">Browse</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c) => (
          <AnimeCard key={c.slug} anime={c} />
        ))}
      </div>
    </div>
  );
}
