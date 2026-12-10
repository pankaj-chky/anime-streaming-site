"use client";

import { ThumbsUp, Check } from "lucide-react";

type RequestRow = {
  id: string;
  title: string;
  votes: number;
  status: string;
  createdAt: string;
};

export function AdminRequestsClient({
  initialRequests,
}: {
  initialRequests: RequestRow[];
}) {
  return (
    <div>
      <h2 className="text-lg font-extrabold">Anime requests</h2>

      <div className="card mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-semibold">Request</th>
                <th className="px-5 py-3 font-semibold">Votes</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Created</th>
                <th className="px-5 py-3 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {initialRequests.map((r) => (
                <tr key={r.id} className="border-b border-line/60 last:border-0 hover:bg-white/[0.02]">
                  <td className="px-5 py-3 font-bold text-ink">{r.title}</td>
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-1 text-muted">
                      <ThumbsUp className="h-3.5 w-3.5 text-[#ff5c8a]" aria-hidden="true" />
                      {r.votes}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`chip ${
                      r.status === "OPEN" ? "!text-[#ffb454]" :
                      r.status === "MERGED" ? "!text-[#37d67a]" : "!text-[#8a5cff]"
                    }`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted">{r.createdAt}</td>
                  <td className="px-5 py-3 text-right">
                    <button className="btn-ghost !px-3 !py-1.5 text-xs">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" /> Resolve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
