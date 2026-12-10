"use client";

import { Plus, Upload, RefreshCw, FileDown } from "lucide-react";

export function AdminDashboardActions() {
  const actions = [
    { label: "Add anime", icon: Plus },
    { label: "Upload artwork", icon: Upload },
    { label: "Re-sync rights", icon: RefreshCw },
    { label: "Export report", icon: FileDown },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {actions.map((a) => {
        const Icon = a.icon;
        return (
          <button key={a.label} className="card flex flex-col items-center gap-2 p-4 text-center transition-transform hover:-translate-y-0.5">
            <Icon className="h-5 w-5 text-[#ff5c8a]" aria-hidden="true" />
            <span className="text-xs font-bold text-ink">{a.label}</span>
          </button>
        );
      })}
    </div>
  );
}
