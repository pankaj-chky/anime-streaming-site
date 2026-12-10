"use client";

import { Plus, Pencil } from "lucide-react";

type Article = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  status: string;
  publishedAt: string | null;
  emoji?: string;
};

export function AdminNewsClient({ initialArticles }: { initialArticles: Article[] }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold">Newsroom</h2>
        <button className="btn-primary text-xs">
          <Plus className="h-4 w-4" aria-hidden="true" /> New article
        </button>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {initialArticles.map((a) => (
          <div key={a.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <span className="text-2xl" aria-hidden="true">{a.emoji ?? "📰"}</span>
              <span className={`chip ${a.status === "PUBLISHED" ? "!text-[#37d67a]" : "!text-[#ffb454]"}`}>
                {a.status}
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#8a5cff]">{a.category}</p>
            <h3 className="mt-1 text-sm font-bold text-ink">{a.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{a.excerpt}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-muted">
                {a.publishedAt ? new Date(a.publishedAt).toLocaleDateString() : "Not published"}
              </span>
              <button className="btn-ghost !px-3 !py-1.5 text-xs">
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
