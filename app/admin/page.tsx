import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { getAdminDashboardOverview } from "@/server/data-access/admin";
import { getDevMailboxMessages } from "@/server/integrations/mail";
import { AdminDashboardActions } from "@/features/admin/AdminDashboardActions";
import { Badge } from "@/components/ui/primitives";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminDashboardPage() {
  const overview = await getAdminDashboardOverview();
  const mailbox = getDevMailboxMessages(20);

  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          [
            "Catalogue titles",
            `${overview.catalogue.publishedAnime} / ${overview.catalogue.totalAnime}`,
            `${overview.catalogue.totalEpisodes.toLocaleString()} ep rows`,
          ],
          [
            "Playable coverage",
            `${overview.catalogue.playableCoveragePct}%`,
            `${overview.catalogue.playableTitles} titles · ${overview.catalogue.playableEpisodes} eps`,
          ],
          [
            "Expiring rights (30d)",
            String(overview.rights.expiringSoon),
            `${overview.rights.expired} expired · ${overview.rights.total} total`,
          ],
          [
            "Open reports",
            String(overview.operations.openReports),
            `${overview.operations.pendingRequests} pending requests`,
          ],
          [
            "Newsroom",
            `${overview.operations.newsPublished} live`,
            `${overview.operations.newsDrafts} draft · ${overview.operations.newsScheduled} scheduled`,
          ],
          [
            "Incomplete metadata",
            String(overview.catalogue.incompleteMetadata),
            "Missing poster / synopsis",
          ],
          ["Failed jobs", String(overview.operations.failedJobs), "Last 20 recorded below"],
          ["Registered users", String(overview.operations.totalUsers), "Local Better Auth"],
        ].map(([label, value, sub]) => (
          <div key={label} className="surface-card rounded-lg p-4">
            <dt className="text-xs font-bold text-muted">{label}</dt>
            <dd className="mt-1 text-2xl font-extrabold text-ink tabular">{value}</dd>
            <p className="mt-0.5 text-xs text-muted">{sub}</p>
          </div>
        ))}
      </dl>

      {/* Expiring Rights Alerts */}
      {overview.rights.alertRows.length > 0 && (
        <section className="rounded-lg border border-warn bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 text-sm font-bold text-warn">
              <AlertTriangle className="h-4 w-4" />
              Rights expiring soon
            </h2>
            <Link
              href="/admin/streaming"
              className="text-xs font-semibold text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink"
            >
              Manage rights →
            </Link>
          </div>
          <ul className="mt-2 divide-y divide-line text-xs">
            {overview.rights.alertRows.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                <span className="font-semibold text-ink">
                  {r.animeTitle} ({r.licensor})
                </span>
                <span className="text-warn tabular">
                  Expires {new Date(r.validUntil).toISOString().slice(0, 10)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Provider Configuration States */}
      <section className="rounded-lg border border-line bg-surface p-5">
        <h2 className="mb-3 text-sm font-bold text-ink">Integration &amp; provider status</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {Object.entries(overview.providers).map(([key, p]) => (
            <div key={key} className="rounded-lg border border-line bg-ground p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-ink">{p.label}</span>
                <Badge tone={p.configured ? "ok" : "warn"}>
                  {p.configured ? "Ready" : "Local/Off"}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-muted">{p.mode}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Manual Job triggers & Dev mailbox */}
      <AdminDashboardActions
        initialMailbox={mailbox.map((m) => ({
          id: m.id,
          to: m.to,
          subject: m.subject,
          text: m.text,
          sentAt: m.sentAt,
        }))}
      />

      {/* Recent Jobs & Audit Logs */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-line bg-surface p-5">
          <h2 className="mb-3 text-sm font-bold text-ink">Recent job runs</h2>
          {overview.recentJobs.length === 0 ? (
            <p className="text-xs text-muted">No jobs have executed yet.</p>
          ) : (
            <ul className="divide-y divide-line text-xs">
              {overview.recentJobs.map((j) => (
                <li key={j.id} className="flex items-center justify-between gap-2 py-2">
                  <div>
                    <p className="font-bold text-ink">{j.jobName}</p>
                    <p className="text-xs text-muted tabular">
                      {new Date(j.startedAt).toLocaleString()}
                    </p>
                  </div>
                  <Badge
                    tone={
                      j.status === "SUCCESS" ? "ok" : j.status === "FAILED" ? "live" : "progress"
                    }
                  >
                    {j.status}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-lg border border-line bg-surface p-5">
          <h2 className="mb-3 text-sm font-bold text-ink">Recent audit trail</h2>
          {overview.recentAudits.length === 0 ? (
            <p className="text-xs text-muted">No admin actions recorded yet.</p>
          ) : (
            <ul className="divide-y divide-line text-xs">
              {overview.recentAudits.map((au) => (
                <li key={au.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-ink">{au.action}</p>
                    <p className="truncate text-xs text-muted">
                      {au.actorEmail || "system"} · {au.targetType}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-muted tabular">
                    {new Date(au.createdAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
