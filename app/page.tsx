import Link from "next/link";
import { Flame, Newspaper } from "lucide-react";
import { getPublishedContent } from "@/lib/db";
import { AnimeCard } from "@/components/AnimeCard";

function toCardData(content: any) {
  return {
    id: content.id || content.slug || "",
    slug: content.slug || "",
    title: content.title || content.name || "Untitled",
    titleEnglish: content.titleEnglish || content.title || "",
    titleRomaji: content.titleRomaji || content.title || "",
    posterUrl: content.posterUrl || content.poster_url || "",
    bannerUrl: content.bannerUrl || content.banner_url || "",
    type: content.type || "Series",
    year: content.year || "",
    rating: content.rating || "N/A",
    synopsis: content.synopsis || content.description || "",
    totalEpisodes: content.totalEpisodes || content.episode_count || 0,
    watchedEpisodes: content.watchedEpisodes || 0,
    seasonYear: content.seasonYear || 0,
    communityScore: content.communityScore || 0,
    status: content.status || "RELEASED",
  };
}

export default async function HomePage() {
  const dbContent = (await getPublishedContent()) ?? [];
  const contents = dbContent.map(toCardData);
  const trending = contents.slice(0, 10);

  return (
    <div className="min-h-screen text-sand bg-charcoal overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 py-4 sm:py-6 mb-4 sm:mb-6 overflow-hidden">
        <div className="relative rounded-xl bg-charcoal border border-[var(--border-sand)] overflow-hidden aspect-video sm:aspect-[16/9] max-h-[240px] lg:max-h-[360px]">
          {trending[0] ? (
            <Link href={`/anime/${trending[0].slug}`}>
              <img
                src={trending[0].bannerUrl || trending[0].posterUrl || "/placeholder-anime.png"}
                alt={trending[0].title}
                className="w-full h-full object-cover"
              />
            </Link>
          ) : (
            <div className="w-full h-full bg-charcoal flex items-center justify-center">
              <span className="text-muted text-sm">No featured anime available</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-4 sm:p-6 z-10">
            {trending[0] ? (
              <>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--accent-matte-pop)] text-[var(--bg-charcoal)] text-xs font-bold rounded-full uppercase tracking-tighter mb-2">
                  {trending[0].type} • {trending[0].year}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2">{trending[0].title}</h1>
                <p className="text-sm sm:text-base line-clamp-3 mb-4 text-muted">{trending[0].synopsis}</p>
                <div className="flex items-center gap-3 text-xs sm:text-sm">
                  <span className="font-bold">{trending[0].rating}</span>
                  <span className="text-muted">{trending[0].totalEpisodes} eps</span>
                </div>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/watch/${trending[0].slug}`}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-[var(--accent-matte-pop)] text-[var(--bg-charcoal)] text-xs font-bold rounded hover:bg-charcoal hover:text-[var(--text-sand)] transition-colors"
                  >
                    Watch Now
                  </Link>
                  <Link
                    href={`/anime/${trending[0].slug}`}
                    className="flex items-center justify-center gap-2 px-4 py-2 border border-[var(--border-sand)] text-xs font-bold rounded hover:bg-charcoal hover:text-[var(--text-sand)] transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </>
            ) : (
              <div className="text-center">
                <span className="text-muted text-sm">No featured content available</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="px-4 sm:px-6 mb-8 sm:mb-12">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tighter">TRENDING NOW</h2>
          <Link
            href="/browse"
            className="text-xs sm:text-sm font-bold text-[var(--accent-matte-pop)] uppercase tracking-tight hover:text-[var(--text-sand)] transition-colors"
          >
            VIEW ALL →
          </Link>
        </div>
        <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 sm:pb-4 scrollbar-hide -mx-4 sm:-mx-6">
          {trending.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </section>

      {/* Browse Grid */}
      <section className="px-4 sm:px-6 pb-24 sm:pb-32">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {contents.slice(0, 20).map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </section>
    </div>
  );
}