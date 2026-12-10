"use client";

import { useState, useEffect } from "react";
import { LuEye } from "lucide-react";

interface EpisodeInfo {
  total: number;
  watched: number;
  new: number;
}

export function EpisodeStrip({ total, watched, newCount }: {
  total: number;
  watched: number;
  newCount: number;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  const watchedPercent = watched / total;
  const newPercent = newCount / total;

  const episodeNumbers = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className="flex items-center gap-1">
      {episodeNumbers.map((num) => {
        const isWatched = num <= watched;
        const isNew = num > total - newCount;
        const index = num - 1;

        return (
          <button
            key={num}
            className={`flex-1 rounded-tl-[calc(var(--radius)-2px)] rounded-bl-[calc(var(--radius)-2px)] ${hovered === num ? "bg-accent-text" : isWatched ? "bg-good" : isNew ? "bg-warn" : "bg-muted"} text-xs font-medium text-[var(--ink)] ${
              hovered === num ? "text-white" : ""
            } transition-colors duration-150 ${
              isWatched ? "opacity-100" : ""
            } ${isNew ? "shadow-glow" : ""}`}
            onMouseEnter={() => setHovered(num)}
            onMouseLeave={() => setHovered(null)}
            aria-label={`Episode ${num}`}
            type="button"
          >
            {num}
          </button>
        );
      })}
    </div>
  );
}