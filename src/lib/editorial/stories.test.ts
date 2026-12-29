import { describe, expect, it } from "vitest";
import { EDITORIAL_COLLECTIONS } from "@/data/editorial/collections";
import { COLLECTION_CATEGORIES, READINGS } from "@/data/editorial/readings";
import { allStories, pickStories, seasonalFirst } from "./stories";

const DEC = new Date("2026-12-29T12:00:00+09:00");
const JAN = new Date("2027-01-05T12:00:00+09:00");

describe("stories", () => {
  const stories = allStories(EDITORIAL_COLLECTIONS, DEC);

  it("lists every article and collection once", () => {
    expect(stories).toHaveLength(READINGS.length + EDITORIAL_COLLECTIONS.length);
    expect(new Set(stories.map((s) => s.href)).size).toBe(stories.length);
    for (const s of stories) expect(s.sortKey, s.href).toBeGreaterThan(0);
  });

  it("gives every collection a category", () => {
    for (const row of EDITORIAL_COLLECTIONS) {
      expect(COLLECTION_CATEGORIES[row.slug], row.slug).toBeTruthy();
    }
  });

  it("leads with the newest and keeps room for in-season pieces", () => {
    const picked = pickStories(stories, 5);
    expect(picked).toHaveLength(5);
    expect(picked[0].href).toBe(stories[0].href);
    expect(picked.filter((s) => s.seasonMonth === 12).length).toBeGreaterThanOrEqual(2);
  });

  it("keeps listing order on ties", () => {
    const row = (href: string, date: string) => ({ ...READINGS[0], href, date });
    const rows = [row("/b", "2026年12月18日"), row("/c", "2026年12月26日"), row("/a", "2026年12月26日")];
    expect(allStories([], DEC, rows).map((s) => s.href)).toEqual(["/c", "/a", "/b"]);
  });

  it("features seasonal pieces through their last Tokyo day", () => {
    const hrefs = (iso: string) => pickStories(allStories([], new Date(iso)), 30).map((s) => s.href);
    expect(hrefs("2026-12-31T23:59:00+09:00")).toContain("/articles/furusato-erabikata");
    expect(hrefs("2027-01-01T00:00:00+09:00")).not.toContain("/articles/furusato-erabikata");
  });

  it("stops featuring expired pieces but keeps them in the index", () => {
    const january = allStories(EDITORIAL_COLLECTIONS, JAN);
    const href = "/articles/furusato-december";
    expect(pickStories(january, 30).map((s) => s.href)).not.toContain(href);
    const ordered = seasonalFirst(january);
    expect(ordered[0].seasonMonth).toBe(1);
    expect(ordered.at(-1)?.expired).toBe(true);
    expect(ordered.map((s) => s.href)).toContain(href);
  });
});
