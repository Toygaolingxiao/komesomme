import { brandArtSrc } from "@/lib/editorial/art";
import { artThumbSrc } from "@/lib/editorial/artThumb";

const warmed = new Set<string>();

/** Warm a single editorial art URL (browser cache). Safe to call often. */
export function prefetchArtUrl(src: string | null | undefined): void {
  if (!src || typeof window === "undefined") return;
  if (warmed.has(src)) return;
  warmed.add(src);
  const img = new window.Image();
  img.decoding = "async";
  img.src = src;
}

export function prefetchBrandArt(
  id: string,
  region: string,
  prefecture?: string | null
): void {
  // The rail and the detail panel both show brand art in small slots.
  const src = brandArtSrc(id, region, prefecture);
  prefetchArtUrl(src ? artThumbSrc(src) : null);
}
