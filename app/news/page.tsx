import type { Metadata } from "next";
import Link from "next/link";
import { MOCK_NEWS } from "@/lib/mock-data";
import { getSiteName } from "@/lib/config";

export const metadata: Metadata = {
  title: { default: "Newsroom · Chaloanime", template: "%s · Chaloanime" },
};

export default function NewsroomPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <header className="border-b border-line bg-[var(--surface)]/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5c8a] to-[#8a5cff] text-white shadow-lg shadow-[#ff5c8a]/30">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">{getSiteName()}</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Home</Link>
            <Link href="/browse" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Browse</Link>
            <Link href="/schedule" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Schedule</Link>
            <Link href="/news" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">News</Link>
            <Link href="/requests" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Requests</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/sign-in" className="btn-primary text-xs">Sign in</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          <section className="lg:col-span-8 space-y-4">
            <h2 className="text-2xl font-extrabold text-[var(--ink)]">Newsfeed</h2>
            {MOCK_NEWS.map((article) => (
              <Link
                key={article.id}
                href="/news"
                className="flex items-center gap-3 rounded-lg p-4 transition-transform hover:-translate-y-1 bg-[var(--surface)]"
                aria-label={article.title}
              >
                <Newspaper
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8a5cff] to-[#ff5c8a] text-white"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">{article.category}</p>
                  <h3 className="mt-1 text-sm font-bold leading-snug text-ink">{article.title}</h3>
                  <p className="mt-0.5 text-xs text-muted line-clamp-2">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </section>

          <aside className="lg:col-span-4 space-y-4">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted">Latest</h3>
              <div className="space-y-2">
                {MOCK_NEWS
                  .filter((a) => a.status === "PUBLISHED")
                  .sort((a, b) => (b.publishedAt ? new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime() : 0))
                  .slice(0, 3)
                  .map((a) => (
                    <div
                      key={a.id}
                      className="flex items-center gap-3 rounded-lg p-3 bg-[var(--surface)] transition-transform hover:-translate-y-1"
                    >
                      <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#8a5cff] to-[#ff5c8a]"></span>
                      <div>
                        <p className="text-sm font-medium text-ink">{a.title}</p>
                        <p className="text-xs text-muted">{a.category}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted">Published</h3>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div>
                  <p className="text-xs font-medium text-muted">Published</p>
                  <p className="text-2xl font-bold text-[var(--ink)]">{MOCK_NEWS.filter((a) => a.status === "PUBLISHED").length}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted">Drafts</p>
                  <p className="text-2xl font-bold text-[var(--primary)]">{MOCK_NEWS.filter((a) => a.status === "DRAFT").length}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted">Scheduled</p>
                  <p className="text-2xl font-bold text-muted">{MOCK_NEWS.filter((a) => a.status === "SCHEDULED").length}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="mt-16 border-t border-line">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between text-xs text-muted">
            <div>{getSiteName()}</div>
            <div>
              <a href="/about" className="hover:text-ink">About</a>
              <span className="mx-2">|</span>
              <a href="/browse" className="hover:text-ink">Browse</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}