/**
 * Share-card URL with a file extension.
 * Cloudflare Bot Fight challenges extension-less paths, so X / Slack receive
 * a challenge page instead of the PNG. `next.config` rewrites this onto the
 * `opengraph-image` route; the card itself is unchanged.
 */
export function ogShareImage(pagePath: string, alt: string, version?: number) {
  const base = pagePath.replace(/\/+$/, "");
  // Versioned path busts crawler caches (X caches by image URL) after a
  // card redesign; `next.config` rewrites it onto the same route.
  const file = version ? `opengraph-image-v${version}.png` : "opengraph-image.png";
  return {
    url: `${base}/${file}`,
    width: 1200,
    height: 630,
    alt,
    type: "image/png" as const,
  };
}
