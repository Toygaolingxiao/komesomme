import { ART_THUMBS, ART_W1280 } from "@/data/editorial/artThumbs";

const PREFIX = "/brand-art/";
/** Widest slot the 640px copy serves, leaving room for 2x screens and crops. */
const MAX_THUMB_PX = 240;
/** Widest slot the 1280px copy serves (about 672px at 2x). */
const MAX_MID_PX = 672;

function copySrc(src: string, dir: string, made: Set<string>): string {
  if (!src.startsWith(PREFIX)) return src;
  const rel = src.slice(PREFIX.length);
  return made.has(rel) ? `${PREFIX}${dir}/${rel}` : src;
}

/** The 640px copy when one was pre-rendered, otherwise the original. */
export function artThumbSrc(src: string): string {
  return copySrc(src, "thumbs", ART_THUMBS);
}

function slotWidths(sizes: string): number[] | null {
  const widths: number[] = [];
  for (const part of sizes.split(",")) {
    const length = part.trim().split(/\s+/).pop() ?? "";
    // Full-width slots are phones and small tablets, where 1280px covers 3x.
    if (length === "100vw") {
      widths.push(MAX_MID_PX);
      continue;
    }
    const match = /^(\d+(?:\.\d+)?)(px|rem)$/.exec(length);
    if (!match) return null;
    widths.push(Number(match[1]) * (match[2] === "rem" ? 16 : 1));
  }
  return widths;
}

/** True when every candidate in `sizes` is a fixed length of 240px or less. */
export function isThumbSlot(sizes: string): boolean {
  const widths = slotWidths(sizes);
  return widths !== null && widths.every((px) => px <= MAX_THUMB_PX);
}

/** True when every candidate is a fixed length of 640px or less. */
export function isMidSlot(sizes: string): boolean {
  const widths = slotWidths(sizes);
  return widths !== null && widths.every((px) => px <= MAX_MID_PX);
}

export function artSrcForSlot(src: string, sizes: string): string {
  if (isThumbSlot(sizes)) return artThumbSrc(src);
  if (isMidSlot(sizes)) return copySrc(src, "w1280", ART_W1280);
  return src;
}
