import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Admin · Anime Voyage",
};
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-charcoal min-h-screen text-sand">
      <nav className="border-b border-sand bg-charcoal sticky top-0 z-40 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <a href="/admin" className="font-bold text-2xl tracking-tight uppercase text-sand hover:text-sand/80 transition-colors">Admin</a>
          <div className="flex gap-2">
            <a href="/admin" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Dashboard</a>
            <a href="/admin/content" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Content</a>
            <a href="/admin/seasons" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Seasons</a>
            <a href="/admin/episodes" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Episodes</a>
            <a href="/admin/movies" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Movies</a>
            <a href="/admin/sources" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Sources</a>
            <a href="/admin/tags" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Tags</a>
            <a href="/admin/recommendations" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Recommendations</a>
            <a href="/admin/collections" className="border border-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sand hover:bg-surface-charcoal transition-colors">Collections</a>
          </div>
          <a href="/" className="text-sand-muted hover:text-sand transition-colors text-sm">Back to site</a>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto p-6 sm:p-8">
        {children}
      </main>
    </div>
  );
}