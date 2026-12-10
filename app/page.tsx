import Link from "next/link";
import { Play, Flame, Newspaper, ArrowRight } from "lucide-react";
import { MOCK_ANIME, MOCK_NEWS } from "@/lib/mock-data";
import { AnimeCard } from "@/components/AnimeCard";

export default function HomePage() {
  const featured = MOCK_ANIME.slice(0, 3);
  const hero = MOCK_ANIME[0];
  const trending = MOCK_ANIME.slice(0, 8);
  const news = MOCK_NEWS.filter((n) => n.status === "PUBLISHED").slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: hero.gradient, opacity: 0.35 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0c0f17]" />
        <div className="relative mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
          <span className="chip">{hero.season} {hero.seasonYear}</span>
          <h1 className="mt-4 max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
            {hero.titleEnglish}
          </h1>
          <p className="mt-2 text-sm font-semibold text-muted">
            {hero.titleRomaji} · {hero.genres.join(" / ")}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{hero.synopsis}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/anime/${hero.slug}`} className="btn-primary">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Watch now
            </Link>
            <Link href="/browse" className="btn-ghost">
              Browse catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* Featured row */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold">Featured this week</h2>
          <Link href="/browse" className="flex items-center gap-1 text-xs font-semibold text-muted hover:text-ink">
            View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {featured.map((a) => (
            <AnimeCard key={a.id} anime={a} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6">
        <h2 className="flex items-center gap-2 text-xl font-extrabold">
          <Flame className="h-5 w-5 text-[#ff5c8a]" aria-hidden="true" />
          Trending now
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {trending.map((a) => (
            <AnimeCard key={a.id} anime={a} />
          ))}
        </div>
      </section>

      {/* News */}
      <section className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6">
        <h2 className="flex items-center gap-2 text-xl font-extrabold">
          <Newspaper className="h-5 w-5 text-[#8a5cff]" aria-hidden="true" />
          Newsroom
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {news.map((n) => (
            <Link key={n.id} href="/news" className="card p-5 transition-transform hover:-translate-y-1">
              <span className="text-2xl" aria-hidden="true">{n.emoji}</span>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#8a5cff]">{n.category}</p>
              <h3 className="mt-1 text-sm font-bold leading-snug text-ink">{n.title}</h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">{n.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
