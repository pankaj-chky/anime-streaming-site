import Link from "next/link";
import { Play, Flame, Newspaper, ArrowRight } from "lucide-react";
import { MOCK_ANIME, MOCK_NEWS } from "@/lib/mock-data";
import { AnimeCard } from "@/components/AnimeCard";

export default function HomePage() {
  const featured = MOCK_ANIME.filter((a) => a.featured);
  const trending = MOCK_ANIME.filter((a) => a.trending);
  const news = MOCK_NEWS.slice(0, 3);

  return (
    <div className="relative z-0">
      {/* Hero — edge-to-edge, no dark box */}
      <section className="relative px-6 sm:px-8 py-24 sm:py-32 border-b border-[var(--border-sand)]">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[var(--border-sand)] text-[var(--text-sand)] text-[10px] uppercase tracking-widest font-bold mb-6">
          WINTER 2026
        </div>
        <h1 className="text-[3rem] sm:text-[5rem] font-extrabold leading-none text-[var(--text-sand)] tracking-tighter mb-6">
          Stellar Nova
        </h1>
        <p className="text-lg sm:text-xl text-[var(--text-sand-muted)] max-w-md mb-8">
          In a world where the stars are dying one by one, a young astrologer discovers she can reignite them by reliving her past lives. A sweeping cosmic adventure about memory, loss, and light.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/anime/stellar-nova" className="px-6 py-3 text-[var(--bg-charcoal)] font-bold text-sm uppercase tracking-wider border border-[var(--accent-matte-pop)] bg-[var(--accent-matte-pop)] hover:bg-[var(--accent-matte-hover)]">
            Watch now
          </Link>
          <Link href="/browse" className="px-6 py-3 text-[var(--text-sand)] font-bold text-sm uppercase tracking-wider border border-[var(--text-sand)] bg-transparent hover:bg-[var(--text-sand)] hover:text-[var(--bg-charcoal)]">
            Browse catalogue
          </Link>
        </div>
      </section>

      {/* Featured grid */}
      <section className="px-6 sm:px-8 py-16 border-b border-[var(--border-sand)]">
        <h2 className="text-sm sm:text-base font-extrabold text-[var(--text-sand)] uppercase tracking-wider mb-6">
          Featured this week
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((a) => (
            <AnimeCard key={a.id} anime={a} large={false} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="px-6 sm:px-8 py-16 border-b border-[var(--border-sand)]">
        <div className="flex items-center gap-2 mb-6">
          <Flame className="h-4 w-4 text-[var(--accent-matte-pop)]" aria-hidden="true" />
          <h2 className="text-sm sm:text-base font-extrabold text-[var(--text-sand)] uppercase tracking-wider">
            Trending now
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trending.map((a) => (
            <AnimeCard key={a.id} anime={a} large={false} />
          ))}
        </div>
      </section>

      {/* Newsroom */}
      <section className="px-6 sm:px-8 py-16">
        <h2 className="text-sm sm:text-base font-extrabold text-[var(--text-sand)] uppercase tracking-wider mb-6">
          Anime Newsroom
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {news.map((n) => (
            <article key={n.slug} className="border border-[var(--border-sand)] p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-sand)] block mb-3">{n.category}</span>
              <h3 className="text-lg font-bold text-[var(--text-sand)] mb-2">{n.title}</h3>
              <p className="text-sm text-[var(--text-sand-muted)] mb-4">{n.excerpt}</p>
              <Link href={`/news/${n.slug}`} className="text-xs font-bold uppercase tracking-wider text-[var(--accent-matte-pop)] hover:underline">
                Read story
                <ArrowRight className="ml-1 h-3 w-3 inline" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}