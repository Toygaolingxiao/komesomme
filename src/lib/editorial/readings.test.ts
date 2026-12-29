import { describe, expect, it } from "vitest";
import { READINGS } from "@/data/editorial/readings";
import { HOME_DISHES } from "@/data/editorial/homeDishes";
import { PAIRING_PAGES } from "@/data/editorial/pairings";
import { latestReadings, readingFreshness } from "./readings";

describe("readingFreshness", () => {
  it("orders by calendar day", () => {
    expect(readingFreshness("2026年12月26日")).toBeGreaterThan(readingFreshness("2026年12月8日"));
  });

  it("lets an update win over the publish date", () => {
    expect(readingFreshness("2026年12月8日（12月9日更新）")).toBe(
      readingFreshness("2026年12月9日")
    );
  });

  it("reads a January update of a December article as the next year", () => {
    expect(readingFreshness("2026年12月8日（1月5日更新）")).toBe(readingFreshness("2027年1月5日"));
  });

  it("can parse every published reading", () => {
    for (const row of READINGS) expect(readingFreshness(row.date), row.href).toBeGreaterThan(0);
  });
});

describe("latestReadings", () => {
  const row = (href: string, date: string) => ({ ...READINGS[0], href, date });

  it("returns the newest first and keeps listing order on ties", () => {
    const rows = [
      row("/a", "2026年12月26日"),
      row("/b", "2026年12月18日"),
      row("/c", "2026年12月26日"),
      row("/d", "2026年12月8日"),
    ];
    expect(latestReadings(3, rows).map((r) => r.href)).toEqual(["/a", "/c", "/b"]);
  });

  it("drops seasonal readings once their last Tokyo day has passed", () => {
    const hrefs = (iso: string) =>
      latestReadings(READINGS.length, READINGS, new Date(iso)).map((r) => r.href);
    expect(hrefs("2026-12-31T23:59:00+09:00")).toContain("/articles/furusato-december");
    const january = hrefs("2027-01-01T00:00:00+09:00");
    expect(january).not.toContain("/articles/furusato-december");
    expect(january).not.toContain("/articles/furusato-erabikata");
    expect(january.length).toBeGreaterThanOrEqual(3);
  });
});

describe("HOME_DISHES", () => {
  it("points at live pairing pages that have art", () => {
    expect(HOME_DISHES).toHaveLength(6);
    for (const dish of HOME_DISHES) {
      const page = PAIRING_PAGES.find((p) => p.slug === dish.slug);
      expect(page?.artFile, dish.slug).toBeTruthy();
    }
  });
});
