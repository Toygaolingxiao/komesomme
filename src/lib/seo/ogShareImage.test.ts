import { describe, expect, it } from "vitest";
import { ogShareImage } from "@/lib/seo/ogShareImage";

describe("ogShareImage", () => {
  it("points share cards at a .png path", () => {
    expect(ogShareImage("/library/hinohikari", "ヒノヒカリ")).toMatchObject({
      url: "/library/hinohikari/opengraph-image.png",
      width: 1200,
      height: 630,
      type: "image/png",
    });
    expect(ogShareImage("/", "home")).toMatchObject({
      url: "/opengraph-image.png",
    });
  });
});
