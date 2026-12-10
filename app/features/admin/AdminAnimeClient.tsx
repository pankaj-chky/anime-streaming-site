"use client";

import { Plus, Pencil } from "lucide-react";

type AnimeRow = {
  id: string;
  slug: string;
  titleEnglish: string;
  titleRomaji: string;
  format: string;
  status: string;
  seasonYear: number;
  episodeCount: number;
  isPublished: boolean;
  gradient?: string;
  emoji?: string;
};

export function AdminAnimeClient({ initialAnime }: { initialAnime: AnimeRow[] }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold">Anime &amp; episodes</h2>
        <button className="btn-primary text-xs">
          <Plus className="h-4 w-4" aria-hidden="true" /> Add title
        </button>
      </div>

      <div className="card mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-semibold">Title</th>
                <th className="px-5 py-3 font-semibold">Format</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Season</th>
                <th className="px-5 py-3 font-semibold">Episodes</th>
                <th className="px-5 py-3 font-semibold">Published</th>
                <th className="px-5 py-3 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {initialAnime.map((a) => (
                <tr key={a.id} className="border-b border-line/60 last:border-0 hover:bg-white/[0.02]">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg"
                        style={{ background: a.gradient ?? "#2a2e3a" }}
                        aria-hidden="true"
                      >
                        {a.emoji ?? "🎬"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-bold text-ink">{a.titleEnglish}</p>
                        <p className="truncate text-xs text-muted">{a.titleRomaji}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted">{a.format}</td>
                  <td className="px-5 py-3">
                    <span className={`chip ${a.status === "RELEASING" ? "!text-[#37d67a]" : ""}`}>
                      {a.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted">{a.seasonYear}</td>
                  <td className="px-5 py-3 text-muted">{a.episodeCount}</td>
                  <td className="px-5 py-3">
                    <span className={`chip ${a.isPublished ? "!text-[#37d67a]" : "!text-[#ffb454]"}`}>
                      {a.isPublished ? "Live" : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button className="btn-ghost !px-3 !py-1.5 text-xs">
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
