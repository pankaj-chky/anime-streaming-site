"use client";

import React from "react";

/**
 * Embeds a HelloAnime/Blakite stream in an iframe.
 * The embed page hosts an HTML5 video player (HLS/MP4).
 */
export default function HelloAnimePlayer({
  embedUrl,
}: {
  embedUrl: string;
}) {
  return (
    <iframe
      src={embedUrl}
      className="w-full h-full"
      allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
      allowFullScreen
      scrolling="no"
      title="HelloAnime video player"
      style={{ width: "100%", height: "100%", border: "none" }}
    />
  );
}
