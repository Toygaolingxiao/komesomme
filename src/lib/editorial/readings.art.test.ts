import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { READINGS } from "@/data/editorial/readings";

describe("reading art", () => {
  it("points every reading at a file that exists", () => {
    for (const row of READINGS) {
      expect(existsSync(path.join(process.cwd(), "public", row.art)), row.art).toBe(true);
    }
  });
});
