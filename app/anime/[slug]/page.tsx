import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Play, Star } from "lucide-react";
import Link from "next/link";
import { getContentBySlug } from "@/lib/db";
import { EpisodeStrip } from "@/components/EpisodeStrip";
import { getSiteName } from "@/lib/config";

export const metadata: Metadata = {
  title: { default: "Anime Detail · Anime Voyage", template: "%s · Anime Voyage" },
};

export default async function AnimeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const anime = (await getContentBySlug(slug)) as any;
  if (!anime) return notFound();

  const seasons = anime.seasons || [];
  const poster = anime.posterUrl || anime.poster_url || "";

  return (
    <div className="min-h-screen text-sand bg-charcoal">
      <header className="border-b border-sand bg-charcoal sticky top-0 z-40">
        <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="border border-sand px-2 py-[2px] uppercase text-[10px] font-bold tracking-wider text-sand">Anime Voyage</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            <Link href="/" className="border border-sand px-3 py-2 text-xs font-semibold uppercase tracking-wider text-sand-muted hover:text-sand hover:border-sand transition-colors">Home</Link>
            <Link href="/browse" className="border border-sand px-3 py-2 text-xs font-semibold uppercase tracking-wider text-sand-muted hover:text-sand hover:border-sand transition-colors">Browse</Link>
            <Link href="/news" className="border border-sand px-3 py-2 text-xs font-semibold uppercase tracking-wider text-sand-muted hover:text-sand hover:border-sand transition-colors">News</Link>
          </nav>
          <div className="flex items-center gap-2">
            <a href="/sign-in" className="border border-sand px-3 py-2 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Sign in</a>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="relative">
              <div className="poster-frame h-[500px] overflow-hidden mb-3">
                <img src={poster} alt={anime.title} className="w-full h-full object-cover" />
              </div>
              <span className="inline-block border border-sand px-2 py-[1px] uppercase text-[10px] font-bold tracking-tighter text-sand-muted mb-1">{anime.releaseYear}</span>
              <h1 className="text-[3rem] font-extrabold leading-tight tracking-tighter uppercase letter-spacing-tight text-sand">{anime.title}</h1>
              <p className="text-sand-muted text-sm leading-relaxed mb-4">{anime.description}</p>
              {seasons.length > 0 && seasons[0].episodes.length > 0 ? (
                <Link
                  href={`/watch/${anime.slug}/${seasons[0].episodes[0].id}`}
                  className="inline-flex items-center border border-sand px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors"
                >
                  <Play className="h-4 w-4 fill-current mr-1.5" aria-hidden="true" />
                  Watch episodes
                </Link>
              ) : (
                <Link
                  href="/browse"
                  className="inline-flex items-center border border-sand px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors"
                >
                  <Play className="h-4 w-4 fill-current mr-1.5" aria-hidden="true" />
                  Watch episodes
                </Link>
              )}
            </div>

            {seasons.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-bold text-sand text-lg uppercase tracking-wider">Episodes</h2>
                {seasons.map((season: any) => (
                  <div key={season.season_number} className="space-y-3">
                    <h3 className="font-bold text-sand-muted text-xs uppercase tracking-wider">Season {season.season_number}</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                      {season.episodes.map((ep: any) => (
                        <article key={ep.id} className="border border-sand bg-surface-charcoal p-3 hover:bg-surface-charcoal/80 transition-colors">
                          {ep.thumbnail_url || poster ? (
                            <img src={ep.thumbnail_url || poster} alt={ep.title} className="w-full h-24 object-cover mb-2" />
                          ) : null}
                          <h4 className="font-bold text-sand text-xs leading-tight mb-1 line-clamp-2">{ep.title}</h4>
                          <div className="flex items-center justify-between text-[10px] text-sand-muted">
                            <span>Ep {ep.episode_number}</span>
                            <span>{ep.duration ? `${ep.duration} min` : ""}</span>
                          </div>
                          {ep.video_url && (
                            <Link
                              href={`/watch/${anime.slug}/${ep.id}`}
                              className="w-full mt-2 block border border-sand px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors text-center"
                            >
                              Watch
                            </Link>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            )}
          </div>
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-sand bg-surface-charcoal p-4">
              <h3 className="font-bold text-sand mb-3">Details</h3>
              <div className="space-y-2 text-sm text-sand-muted">
                <p><span className="font-bold text-sand mr-2">Type:</span> {anime.type}</p>
                <p><span className="font-bold text-sand mr-2">Status:</span> {anime.status}</p>
                <p><span className="font-bold text-sand mr-2">Release Year:</span> {anime.releaseYear}</p>
              </div>
            </div>
            <EpisodeStrip total={anime.episodeCount || 0} watched={0} newCount={0} />
          </div>
        </div>
      </main>
    </div>
  );
}
