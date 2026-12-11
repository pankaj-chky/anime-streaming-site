import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedContent } from "@/lib/db";
import { getSiteName } from "@/lib/config";
export const metadata: Metadata = {
  title: "Newsroom · Anime Voyage",
};
export default async function NewsroomPage() {
  const content = (await getPublishedContent()) ?? [];
  const news = content.filter((c: any) => c.type === "news");
  return (
    <div className="bg-charcoal min-h-screen text-sand p-4 sm:p-6">
      <nav className="flex items-center gap-4 text-sand-muted mb-8">
        <Link href="/" className="hover:text-sand transition-colors">Home</Link>
        <span>/</span>
        <span>Newsroom</span>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight mb-6 text-sand">Newsroom</h1>
      {news.length === 0 ? (
        <p className="text-sand-muted">No news articles yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {news.map((item: any) => (
            <article key={item.id} className="border border-sand bg-surface-charcoal p-4">
              <h3 className="font-bold text-sand mb-2">{item.title}</h3>
              <p className="text-sand-muted text-sm line-clamp-3">{item.description}</p>
              <Link href={`/news/${item.slug}`} className="border border-sand text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal px-2 py-1 inline-block">Read Story</Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}