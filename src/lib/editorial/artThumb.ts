import { ART_THUMBS } from "@/data/editorial/artThumbs";

const PREFIX = "/brand-art/";
/** Widest slot the 640px copy serves, leaving room for 2x screens and crops. */
const MAX_SLOT_PX = 240;

/** The 640px copy when one was pre-rendered, otherwise the original. */
export function artThumbSrc(src: string): string {
  if (!src.startsWith(PREFIX)) return src;
  const rel = src.slice(PREFIX.length);
  return ART_THUMBS.has(rel) ? `${PREFIX}thumbs/${rel}` : src;
}

/** True when every candidate in `sizes` is a fixed length of 240px or less. */
export function isThumbSlot(sizes: string): boolean {
  return sizes.split(",").every((part) => {
    const length = part.trim().split(/\s+/).pop() ?? "";
    const match = /^(\d+(?:\.\d+)?)(px|rem)$/.exec(length);
    if (!match) return false;
    const px = Number(match[1]) * (match[2] === "rem" ? 16 : 1);
    return px <= MAX_SLOT_PX;
  });
}

export function artSrcForSlot(src: string, sizes: string): string {
  return isThumbSlot(sizes) ? artThumbSrc(src) : src;
}
