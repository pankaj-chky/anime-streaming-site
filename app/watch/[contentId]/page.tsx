import React from "react";
import Link from "next/link";
import { getContentBySlug } from "@/lib/db";
import RumblePlayer from "@/components/RumblePlayer";
import { extractRumbleVideoId } from "@/lib/rumble";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ contentId: string }>;
}) {
  const { contentId } = await params;
  const anime = (await getContentBySlug(contentId)) as any;

  if (!anime) {
    return (
      <main className="max-w-7xl mx-auto p-4 sm:p-6 text-sand bg-charcoal min-h-screen flex flex-col items-center justify-center h-screen">
        <h1 className="text-3xl font-bold text-sand">Anime not found</h1>
        <Link
          href="/browse"
          className="mt-4 inline-flex items-center border border-sand px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors"
        >
          ← Back to browse
        </Link>
      </main>
    );
  }

  // Find the first episode with a video URL across all seasons
  let videoUrl: string | null = null;
  let episodeTitle: string | null = null;
  for (const season of anime.seasons || []) {
    const ep = (season.episodes || []).find((e: any) => e.video_url);
    if (ep) {
      videoUrl = ep.video_url;
      episodeTitle = ep.title;
      break;
    }
  }

  const videoId = extractRumbleVideoId(videoUrl);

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
              {videoId ? (
                <RumblePlayer videoId={videoId} containerId="rumble-player-container" />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-sand-muted">No video available for this episode.</p>
                </div>
              )}
            </div>

            <h1 className="text-2xl font-bold text-sand">{anime.title}</h1>
            {episodeTitle && (
              <p className="text-sand-muted text-sm">{episodeTitle}</p>
            )}
            <p className="text-sand-muted text-sm leading-relaxed mt-2">
              {anime.description || anime.synopsis || ""}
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
                  <span className="font-bold text-sand mr-2">Release Year:</span>{" "}
                  {anime.releaseYear}
                </p>
              </div>
            </div>

            {(anime.seasons || []).length > 0 && (
              <div className="border border-sand bg-surface-charcoal p-4">
                <h3 className="font-bold text-sand mb-3">Episodes</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                  {(anime.seasons || []).map((season: any) => (
                    <div key={season.season_number} className="space-y-1">
                      <h4 className="font-bold text-sand-muted text-xs uppercase tracking-wider mb-1">
                        Season {season.season_number}
                      </h4>
                      {(season.episodes || []).map((ep: any) => (
                        <a
                          key={ep.id}
                          href={`/watch/${anime.slug}`}
                          className="flex items-center justify-between border border-sand px-3 py-2 text-xs font-bold uppercase tracking-wider text-sand hover:bg-surface-charcoal/80 transition-colors"
                        >
                          <span>{`Ep ${ep.episode_number}`}</span>
                          <span>{ep.duration ? `${ep.duration} min` : ""}</span>
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
