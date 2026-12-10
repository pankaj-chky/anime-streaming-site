import type { Metadata } from "next";
import Link from "next/link";
import { MOCK_NEWS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/primitives";
import { getSiteName } from "@/lib/config";

export const metadata: Metadata = {
  title: "Anime Newsroom",
};

export default function NewsroomPage() {
  return (
    <div className="bg-[var(--color-ink)] text-[var(--color-parchment)] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          <div>
            <p className="text-[var(--color-coral)] font-semibold uppercase tracking-wider text-sm">Anime Newsroom</p>
            <h1 className="mt-1 text-3xl font-extrabold text-[var(--color-parchment)] lg:text-4xl">Latest News</h1>
          </div>
          <Link href="/requests" className="px-4 py-2 bg-[var(--color-coral)] text-ink font-medium rounded-md hover:bg-[var(--color-magenta)] hover:text-[var(--color-ink)] transition-all">
            Request an Anime
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MOCK_NEWS.map((article) => (
            <article key={article.id} className="bg-[var(--color-surface-2)] border border-border rounded-xl p-5 hover:border-[var(--color-magenta)] hover:bg-[var(--color-surface-3)] transition-all group">
              <div className="h-32 overflow-hidden rounded-lg mb-4 group-hover:scale-105 transition-transform duration-300">
                <img src={article.cover} alt={article.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <Badge variant="secondary">{article.category}</Badge>
                <time className="text-xs text-muted">{article.date}</time>
              </div>
              <h3 className="text-lg font-bold text-[var(--color-parchment)] mb-2 group-hover:text-[var(--color-coral)] transition-colors">{article.title}</h3>
              <p className="text-muted text-sm leading-relaxed line-clamp-3">{article.excerpt}</p>
              <a href={`/news/${article.slug}`} className="mt-3 inline-flex items-center text-sm font-medium text-[var(--color-coral)] hover:text-[var(--color-magenta)]">
                Read more →
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}