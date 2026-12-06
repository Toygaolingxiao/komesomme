/**
 * Share-card URL with a file extension.
 * Cloudflare Bot Fight challenges extension-less paths, so X / Slack receive
 * a challenge page instead of the PNG. `next.config` rewrites this onto the
 * `opengraph-image` route; the card itself is unchanged.
 */
export function ogShareImage(pagePath: string, alt: string) {
  const base = pagePath.replace(/\/+$/, "");
  return {
    url: `${base}/opengraph-image.png`,
    width: 1200,
    height: 630,
    alt,
    type: "image/png" as const,
  };
}
