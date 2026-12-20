"use client";

import { useState } from "react";
import { Play, Star, Calendar, Clock, Tv, Globe, BadgeCheck } from "lucide-react";
import { AnimeCard } from "@/components/AnimeCard";

export type SerializedAnimeDetail = {
  anime: {
    id: string;
    slug: string;
    titleEnglish: string;
    titleRomaji: string;
    titleNative: string;
    synopsis: string;
    format: string;
    status: string;
    season: string;
    seasonYear: number;
    episodeCount: number;
    episodeDurationMinutes: number;
    ageRating: string;
    sourceMaterial: string;
    audioLanguages: string[];
    subtitleLanguages: string[];
    communityScore: number;
    communityVoteCount: number;
    libraryCount: number;
    gradient?: string;
    emoji?: string;
  };
  genres: { id: string; name: string }[];
  studios: { id: string; name: string }[];
  totalEpisodeRows: number;
  playableEpisodeCount: number;
};

type Episode = {
  id: string;
  number: number;
  title: string;
  synopsis: string;
  durationMinutes: number;
  isPlayable: boolean;
  isFree: boolean;
};

export function AnimeDetailClient({
  detail,
  initialEpisodes,
  similar,
  isAuthenticated,
  initialTab,
}: {
  detail: SerializedAnimeDetail;
  initialEpisodes: { items: Episode[]; total: number };
  similar: { id: string; slug: string; titleEnglish: string; titleRomaji: string; communityScore: number; seasonYear: number; posterUrl?: string; status?: string; gradient?: string; emoji?: string }[];
  isAuthenticated: boolean;
  initialTab: string;
}) {
  const { anime } = detail;
  const [tab, setTab] = useState(initialTab);
  const gradient = anime.gradient ?? "linear-gradient(135deg,#2a2e3a,#1a1e2a)";
  const episodes = initialEpisodes.items;

  return (
    <div>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: gradient, opacity: 0.4 }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0c0f17]/40 to-[#0c0f17]" />
        <div className="relative mx-auto flex max-w-[1440px] flex-col gap-6 px-4 pb-8 pt-10 sm:px-6 md:flex-row md:items-end md:pb-12 md:pt-16">
          <div
            className="hidden h-72 w-48 shrink-0 overflow-hidden rounded-2xl border border-line shadow-2xl sm:block"
            style={{ background: gradient }}
          >
            <div className="flex h-full flex-col items-center justify-center p-4 text-center">
              <span className="text-6xl" aria-hidden="true">{anime.emoji ?? "🎬"}</span>
              <span className="mt-3 text-sm font-extrabold text-white drop-shadow">{anime.titleEnglish}</span>
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip">{anime.format}</span>
              <span className="chip">{anime.status.replace("_", " ")}</span>
              <span className="chip">{anime.ageRating}</span>
              <span className="chip">{anime.sourceMaterial.replace("_", " ")}</span>
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{anime.titleEnglish}</h1>
            <p className="mt-1 text-sm font-semibold text-muted">
              {anime.titleRomaji} · {anime.titleNative}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#ffb454] text-[#ffb454]" aria-hidden="true" />
                <strong className="text-ink">{anime.communityScore.toFixed(1)}</strong>
                ({anime.communityVoteCount.toLocaleString()} votes)
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {anime.season} {anime.seasonYear}
              </span>
              <span className="flex items-center gap-1.5">
                <Tv className="h-4 w-4" aria-hidden="true" />
                {anime.episodeCount} episodes
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                ~{anime.episodeDurationMinutes} min each
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="h-4 w-4" aria-hidden="true" />
                {anime.audioLanguages.join(" / ")}
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="btn-primary">
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Play episode 1
              </button>
              <button className="btn-ghost">+ Add to library</button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Tabs */}
        <div className="mt-6 flex gap-1 border-b border-line">
          {["overview", "episodes", "details"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-t-lg px-4 py-2.5 text-sm font-bold capitalize transition-colors ${
                tab === t ? "border-b-2 border-[#ff5c8a] text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <h2 className="text-lg font-extrabold">Synopsis</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{anime.synopsis}</p>

              <h2 className="mt-8 text-lg font-extrabold">Genres</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {detail.genres.map((g) => (
                  <span key={g.id} className="chip">{g.name}</span>
                ))}
              </div>

              {detail.studios.length > 0 && (
                <>
                  <h2 className="mt-8 text-lg font-extrabold">Studios</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {detail.studios.map((s) => (
                      <span key={s.id} className="chip">{s.name}</span>
                    ))}
                  </div>
                </>
              )}
            </div>

            <aside className="card h-fit p-5">
              <h3 className="text-sm font-extrabold">At a glance</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted">Format</dt><dd className="font-semibold">{anime.format}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Status</dt><dd className="font-semibold">{anime.status.replace("_", " ")}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Season</dt><dd className="font-semibold">{anime.season} {anime.seasonYear}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Episodes</dt><dd className="font-semibold">{anime.episodeCount}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Duration</dt><dd className="font-semibold">{anime.episodeDurationMinutes} min</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Age rating</dt><dd className="font-semibold">{anime.ageRating}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Source</dt><dd className="font-semibold">{anime.sourceMaterial.replace("_", " ")}</dd></div>
              </dl>
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-line bg-black/20 p-3 text-xs text-muted">
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#37d67a]" aria-hidden="true" />
                Licensed stream · server-verified rights
              </div>
            </aside>
          </div>
        )}

        {tab === "episodes" && (
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">Episodes</h2>
              <span className="text-xs text-muted">{initialEpisodes.total} total</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {episodes.map((ep) => (
                <button key={ep.id} className="card flex items-center gap-4 p-4 text-left transition-transform hover:-translate-y-0.5">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ background: gradient }}
                  >
                    <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-muted">Episode {ep.number}</span>
                    <span className="block truncate text-sm font-bold text-ink">{ep.title}</span>
                    <span className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                      <Clock className="h-3 w-3" aria-hidden="true" /> {ep.durationMinutes} min
                      {ep.isFree && <span className="chip !text-[#37d67a]">Free</span>}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "details" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div className="card p-5">
              <h3 className="text-sm font-extrabold">Audio languages</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {anime.audioLanguages.map((l) => <span key={l} className="chip">{l}</span>)}
              </div>
            </div>
            <div className="card p-5">
              <h3 className="text-sm font-extrabold">Subtitles</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {anime.subtitleLanguages.map((l) => <span key={l} className="chip">{l}</span>)}
              </div>
            </div>
          </div>
        )}

        {/* Similar */}
        {similar.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-extrabold">You might also like</h2>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {similar.map((a) => (
                <AnimeCard key={a.id} anime={{ ...a, posterUrl: a.posterUrl || "", status: a.status || "Unknown" }} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
