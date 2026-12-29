import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ART_THUMBS, ART_W1280 } from "@/data/editorial/artThumbs";
import { artSrcForSlot, artThumbSrc, isThumbSlot } from "./artThumb";

const ROOT = path.join(process.cwd(), "public", "brand-art");

describe("art thumbs", () => {
  it("recognises small fixed slots only", () => {
    expect(isThumbSlot("6rem")).toBe(true);
    expect(isThumbSlot("(min-width: 640px) 240px, 160px")).toBe(true);
    expect(isThumbSlot("(min-width: 640px) 40rem, 100vw")).toBe(false);
    expect(isThumbSlot("(min-width: 768px) 220px, 45vw")).toBe(false);
    expect(isThumbSlot("20rem")).toBe(false);
  });

  it("serves the copy to small slots and the original elsewhere", () => {
    const src = "/brand-art/articles/top10-rice.webp";
    expect(artSrcForSlot(src, "6rem")).toBe("/brand-art/thumbs/articles/top10-rice.webp");
    expect(artSrcForSlot(src, "100vw")).toBe("/brand-art/w1280/articles/top10-rice.webp");
    expect(artSrcForSlot(src, "(min-width: 1024px) 90rem, 100vw")).toBe(src);
    expect(artThumbSrc("/brand-art/brands/not-made-yet.webp")).toBe(
      "/brand-art/brands/not-made-yet.webp"
    );
  });

  it("serves the 1280px copy to reading-width slots when the original is wider", () => {
    expect(artSrcForSlot("/brand-art/articles/top10-rice.webp", "(min-width: 640px) 40rem, 100vw")).toBe(
      "/brand-art/w1280/articles/top10-rice.webp"
    );
    expect(artSrcForSlot("/brand-art/articles/top10-rice.webp", "(min-width: 640px) 40rem, 30rem")).toBe(
      "/brand-art/w1280/articles/top10-rice.webp"
    );
    expect(artSrcForSlot("/brand-art/brands/yumepirika.webp", "40rem")).toBe(
      "/brand-art/brands/yumepirika.webp"
    );
    expect(artSrcForSlot("/brand-art/collections/nabe.webp", "(min-width: 768px) 52rem, 100vw")).toBe(
      "/brand-art/collections/nabe.webp"
    );
  });

  it("has a copy for every editorial image (run npm run brand-art:thumbs)", () => {
    for (const dir of ["", "articles", "brands", "collections", "pairings", "prefectures", "regions"]) {
      for (const file of readdirSync(path.join(ROOT, dir))) {
        if (!file.endsWith(".webp")) continue;
        const rel = dir ? `${dir}/${file}` : file;
        expect(ART_THUMBS.has(rel), rel).toBe(true);
      }
    }
    for (const rel of ART_THUMBS) {
      expect(existsSync(path.join(ROOT, "thumbs", rel)), rel).toBe(true);
    }
    for (const rel of ART_W1280) {
      expect(existsSync(path.join(ROOT, "w1280", rel)), rel).toBe(true);
    }
  });
});
