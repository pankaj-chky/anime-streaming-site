"use client";

import { ShieldAlert, Flag } from "lucide-react";

type UserRow = {
  id: string;
  email: string;
  role: string;
  isBanned: boolean;
  joinedAt: string;
};

type ReportRow = { id: string; target: string; reason: string; status: string };
type AuditRow = { id: string; actor: string; action: string; at: string };

export function AdminUsersClient({
  currentUserId,
  users,
  contentReports,
  playReports,
  audits,
}: {
  currentUserId: string;
  users: UserRow[];
  contentReports: ReportRow[];
  playReports: ReportRow[];
  audits: AuditRow[];
}) {
  const reports = [...contentReports, ...playReports];
  return (
    <div>
      <h2 className="text-lg font-extrabold">Users &amp; reports</h2>

      <h3 className="mt-6 text-sm font-extrabold uppercase tracking-wide text-muted">Users</h3>
      <div className="card mt-3 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Joined</th>
                <th className="px-5 py-3 font-semibold">State</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-line/60 last:border-0 hover:bg-white/[0.02]">
                  <td className="px-5 py-3">
                    <span className="font-bold text-ink">{u.email}</span>
                    {u.id === currentUserId && <span className="chip ml-2 !text-[#8a5cff]">You</span>}
                  </td>
                  <td className="px-5 py-3">
                    <span className="chip">{u.role}</span>
                  </td>
                  <td className="px-5 py-3 text-muted">{u.joinedAt}</td>
                  <td className="px-5 py-3">
                    <span className={`chip ${u.isBanned ? "!text-[#ff5c5c]" : "!text-[#37d67a]"}`}>
                      {u.isBanned ? "Banned" : "Active"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h3 className="mt-8 text-sm font-extrabold uppercase tracking-wide text-muted">Open reports</h3>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        {reports.length === 0 && (
          <div className="card p-5 text-sm text-muted">No open reports. All clear!</div>
        )}
        {reports.map((r) => (
          <div key={r.id} className="card flex items-start gap-3 p-4">
            <Flag className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5c8a]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink">{r.target}</p>
              <p className="mt-1 text-xs text-muted">{r.reason}</p>
            </div>
            <span className="chip ml-auto shrink-0 !text-[#ffb454]">{r.status}</span>
          </div>
        ))}
      </div>

      <h3 className="mt-8 text-sm font-extrabold uppercase tracking-wide text-muted">Audit trail</h3>
      <div className="card mt-3 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-semibold">Actor</th>
                <th className="px-5 py-3 font-semibold">Action</th>
                <th className="px-5 py-3 font-semibold">When</th>
              </tr>
            </thead>
            <tbody>
              {audits.map((a) => (
                <tr key={a.id} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-3 text-muted">{a.actor}</td>
                  <td className="px-5 py-3 font-semibold text-ink">{a.action}</td>
                  <td className="px-5 py-3 text-muted">{a.at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
