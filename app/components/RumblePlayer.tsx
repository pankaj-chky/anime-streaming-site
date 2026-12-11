"use client";

import React from "react";

export default function RumblePlayer({
  videoId,
  containerId = "rumble-player-container",
}: {
  videoId: string;
  containerId?: string;
}) {
  return (
    <iframe
      className="rumble w-full h-full"
      src={`https://rumble.com/embed/${videoId}/?pub=4r565c`}
      frameBorder="0"
      allowFullScreen
      title="Rumble video player"
      style={{ width: "100%", height: "100%", border: "none" }}
    />
  );
}
