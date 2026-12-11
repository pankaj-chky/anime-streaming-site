export function extractRumbleVideoId(
  url: string | null | undefined
): string | null {
  if (!url) return null;

  // Match patterns like:
  // https://rumble.com/v7h89l4-some-title.html  → v7h89l4
  // https://rumble.com/embed/v7h89l4/           → v7h89l4
  // https://rumble.com/v7h89l4                  → v7h89l4
  // v7h89l4 (bare ID)                           → v7h89l4
  const match =
    url.match(/rumble\.com\/(?:embed\/)?([a-zA-Z0-9]+)/) ||
    url.match(/^([a-zA-Z0-9]{6,12})$/);
  if (match) return match[1];

  return null;
}
