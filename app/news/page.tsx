import type { Metadata } from "next";
import Link from "next/link";
import { MOCK_NEWS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/primitives";
import { getSiteName } from "@/lib/config";

export const metadata: Metadata = {
  title: { default: "Newsroom · Anime Voyage", template: "%s · Anime Voyage" },
  description: "Latest anime industry news, simulcast announcements, and editorials.",
};

export default function NewsroomPage() {
  return (
    <div className="bg-charcoal min-h-screen text-sand p-4 sm:p-6">
      <nav className="flex items-center gap-4 text-sand-muted mb-8">
        <Link href="/" className="hover:text-sand transition-colors">Home</Link>
        <span>/</span>
        <span>Newsroom</span>
      </nav>
      <h1 className="text-3xl font-extrabold tracking-tight mb-6 text-sand">Latest News</h1>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MOCK_NEWS.map((article) => (
            <article
              key={article.id}
              className="bg-[var(--color-surface-2)] border border-border p-4 hover:border-[var(--border-sand)] hover:bg-[var(--color-surface-charcoal)] transition-colors"
            >
              <div className="h-32 mb-4">
                <img src={article.cover} alt={article.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <Badge variant="secondary">{article.category}</Badge>
                <time className="text-xs text-[var(--text-sand-muted)]">{article.date}</time>
              </div>
              <h3 className="text-lg font-bold text-sand mb-2 hover:text-[var(--text-sand)] transition-colors">{article.title}</h3>
              <p className="text-[var(--text-sand-muted)] text-sm leading-relaxed line-clamp-3">{article.excerpt}</p>
              <a href={`/news/${article.slug}`} className="mt-3 inline-flex items-center text-sm font-bold text-[var(--accent-matte-pop)] hover:text-[var(--accent-matte-hover)]">
                Read more →
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
