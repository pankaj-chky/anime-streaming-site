import { getAdminStats } from "@/lib/db";
export default async function AdminDashboardPage() {
  const stats = await getAdminStats();
  return (
    <main className="max-w-7xl mx-auto p-6 sm:p-8 text-sand bg-charcoal min-h-screen">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="border border-sand bg-surface-charcoal p-4">
          <p className="text-xs text-sand-muted uppercase tracking-wider mb-2">Total Content</p>
          <p className="text-2xl font-bold text-sand">{stats.totalContent}</p>
        </div>
        <div className="border border-sand bg-surface-charcoal p-4">
          <p className="text-xs text-sand-muted uppercase tracking-wider mb-2">Published</p>
          <p className="text-2xl font-bold text-sand">{stats.published}</p>
        </div>
        <div className="border border-sand bg-surface-charcoal p-4">
          <p className="text-xs text-sand-muted uppercase tracking-wider mb-2">Unpublished</p>
          <p className="text-2xl font-bold text-sand">{stats.unpublished}</p>
        </div>
        <div className="border border-sand bg-surface-charcoal p-4">
          <p className="text-xs text-sand-muted uppercase tracking-wider mb-2">Total Episodes</p>
          <p className="text-2xl font-bold text-sand">{stats.totalEpisodes}</p>
        </div>
      </div>
      <div className="border border-sand bg-surface-charcoal p-6">
        <h2 className="text-lg font-bold text-sand mb-4">Recently Added</h2>
        <p className="text-sand-muted">No recent content yet.</p>
      </div>
    </main>
  );
}