"use client";

import { Plus, Pencil } from "lucide-react";

type RightRow = {
  id: string;
  animeTitle: string;
  licensor: string;
  territoryMode: string;
  validUntil: string;
  isActive: boolean;
};

type SourceRow = {
  id: string;
  animeTitle: string;
  label: string;
  isPublished: boolean;
};

export function AdminStreamingClient({
  rights,
  sources,
  animeOptions,
}: {
  rights: RightRow[];
  sources: SourceRow[];
  animeOptions: { id: string; title: string }[];
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold">Streaming &amp; rights</h2>
        <button className="btn-primary text-xs">
          <Plus className="h-4 w-4" aria-hidden="true" /> Add rights record
        </button>
      </div>

      <h3 className="mt-6 text-sm font-extrabold uppercase tracking-wide text-muted">Rights records</h3>
      <div className="card mt-3 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-semibold">Title</th>
                <th className="px-5 py-3 font-semibold">Licensor</th>
                <th className="px-5 py-3 font-semibold">Territory</th>
                <th className="px-5 py-3 font-semibold">Valid until</th>
                <th className="px-5 py-3 font-semibold">Active</th>
                <th className="px-5 py-3 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {rights.map((r) => (
                <tr key={r.id} className="border-b border-line/60 last:border-0 hover:bg-white/[0.02]">
                  <td className="px-5 py-3 font-bold text-ink">{r.animeTitle}</td>
                  <td className="px-5 py-3 text-muted">{r.licensor}</td>
                  <td className="px-5 py-3 text-muted">{r.territoryMode}</td>
                  <td className="px-5 py-3 text-muted">{r.validUntil}</td>
                  <td className="px-5 py-3">
                    <span className={`chip ${r.isActive ? "!text-[#37d67a]" : "!text-[#ff5c5c]"}`}>
                      {r.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button className="btn-ghost !px-3 !py-1.5 text-xs">
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h3 className="mt-8 text-sm font-extrabold uppercase tracking-wide text-muted">Video sources</h3>
      <div className="card mt-3 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-semibold">Title</th>
                <th className="px-5 py-3 font-semibold">Label</th>
                <th className="px-5 py-3 font-semibold">Published</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((s) => (
                <tr key={s.id} className="border-b border-line/60 last:border-0 hover:bg-white/[0.02]">
                  <td className="px-5 py-3 font-bold text-ink">{s.animeTitle}</td>
                  <td className="px-5 py-3 text-muted">{s.label}</td>
                  <td className="px-5 py-3">
                    <span className={`chip ${s.isPublished ? "!text-[#37d67a]" : "!text-[#ffb454]"}`}>
                      {s.isPublished ? "Live" : "Draft"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">{animeOptions.length} titles available for sourcing</p>
    </div>
  );
}
