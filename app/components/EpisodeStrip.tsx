"use client";

import { useState } from "react";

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

        return (
          <button
            key={num}
            className={`flex-1 h-8 rounded-lg transition-colors duration-150 ${isWatched ? "bg-coral text-ink font-bold" : isNew ? "bg-magenta text-white font-bold" : "bg-surface-3 text-muted hover:bg-coral hover:text-ink"}`}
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