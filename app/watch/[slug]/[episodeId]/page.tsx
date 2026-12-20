import React from "react";
import Link from "next/link";
import { getContentBySlug } from "@/lib/db";
import HelloAnimePlayer from "@/components/HelloAnimePlayer";
import { extractHelloAnimeStream } from "@/lib/helloanime";
import { notFound } from "next/navigation";

export default async function WatchEpisodePage({
  params,
}: {
  params: Promise<{ slug: string; episodeId: string }>;
}) {
  const { slug, episodeId } = await params;
  const anime = (await getContentBySlug(slug)) as any;

  if (!anime) return notFound();

  // Find the specific episode across all seasons
  let targetEpisode: any = null;
  for (const season of anime.seasons || []) {
    const ep = (season.episodes || []).find((e: any) => e.id === episodeId);
    if (ep) {
      targetEpisode = ep;
      break;
    }
  }

  if (!targetEpisode) return notFound();

  const videoUrl = targetEpisode.video_url || null;
  const helloStream = extractHelloAnimeStream(videoUrl);

  return (
    <main className="min-h-screen text-sand bg-charcoal">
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

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Video Player Column */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
              {helloStream ? (
                <HelloAnimePlayer embedUrl={helloStream.embedUrl} />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-sand-muted">No video available for this episode.</p>
                </div>
              )}
            </div>

            <h1 className="text-2xl font-bold text-sand">{anime.title}</h1>
            <p className="text-sand-muted text-sm">
              Season {targetEpisode.season} &bull; Episode {targetEpisode.episode_number}
            </p>
            {targetEpisode.title && (
              <p className="text-sand text-lg font-semibold">{targetEpisode.title}</p>
            )}
            <p className="text-sand-muted text-sm leading-relaxed mt-2">
              {targetEpisode.description || anime.description || anime.synopsis || ""}
            </p>
          </div>

          {/* Sidebar: Info + Episodes */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-sand bg-surface-charcoal p-4">
              <h3 className="font-bold text-sand mb-3">Details</h3>
              <div className="space-y-2 text-sm text-sand-muted">
                <p>
                  <span className="font-bold text-sand mr-2">Type:</span>{" "}
                  {anime.type}
                </p>
                <p>
                  <span className="font-bold text-sand mr-2">Status:</span>{" "}
                  {anime.status}
                </p>
                <p>
                  <span className="font-bold text-sand mr-2">Episodes:</span>{" "}
                  {anime.episode_count || anime.totalEpisodes || 0}
                </p>
                <p>
                  <span className="font-bold text-sand mr-2">Rating:</span>{" "}
                  {anime.rating || "N/A"}
                </p>
              </div>
            </div>

            <div className="border border-sand bg-surface-charcoal p-4">
              <h3 className="font-bold text-sand mb-3">Episodes</h3>
              <div className="space-y-2">
                {anime.seasons
                  ?.flatMap((s: any) => s.episodes || [])
                  .map((ep: any) => (
                    <Link
                      key={ep.id}
                      href={`/watch/${anime.slug}/${ep.id}`}
                      className={`block border border-sand px-3 py-2 text-sm ${
                        ep.id === episodeId
                          ? "bg-surface-charcoal text-sand font-semibold"
                          : "text-sand-muted hover:bg-surface-charcoal transition-colors"
                      }`}
                    >
                      Ep {ep.episode_number}{ep.title ? ` — ${ep.title}` : ""}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
