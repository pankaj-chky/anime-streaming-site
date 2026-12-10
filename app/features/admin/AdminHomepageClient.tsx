"use client";

import { LayoutTemplate, Layers, Pencil } from "lucide-react";

type Section = { id: string; kind: string; title: string; animeIds: string[] };
type Collection = { id: string; title: string; animeIds: string[] };

export function AdminHomepageClient({
  sections,
  collections,
  animeOptions,
}: {
  sections: Section[];
  collections: Collection[];
  animeOptions: { id: string; title: string }[];
}) {
  return (
    <div>
      <h2 className="text-lg font-extrabold">Homepage &amp; lists</h2>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-center gap-2">
            <LayoutTemplate className="h-4 w-4 text-[#8a5cff]" aria-hidden="true" />
            <h3 className="text-sm font-extrabold">Sections</h3>
          </div>
          <div className="mt-3 space-y-3">
            {sections.map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl border border-line bg-black/20 p-3">
                <div>
                  <p className="text-sm font-bold text-ink">{s.title}</p>
                  <p className="text-xs text-muted">{s.kind} · {s.animeIds.length} titles</p>
                </div>
                <button className="btn-ghost !px-3 !py-1.5 text-xs">
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#ff5c8a]" aria-hidden="true" />
            <h3 className="text-sm font-extrabold">Collections</h3>
          </div>
          <div className="mt-3 space-y-3">
            {collections.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-xl border border-line bg-black/20 p-3">
                <div>
                  <p className="text-sm font-bold text-ink">{c.title}</p>
                  <p className="text-xs text-muted">{c.animeIds.length} titles</p>
                </div>
                <button className="btn-ghost !px-3 !py-1.5 text-xs">
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
