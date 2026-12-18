import { describe, expect, it } from "vitest";
import { parseSproutStats } from "@/lib/ops/sproutStats";

const VALID = {
  project: "sprout",
  range: "7d",
  generatedAt: "2026-12-18T04:00:00.000Z",
  kpis: { pageViews: 120, sessions: 80, affiliateClicks: 3 },
  topPages: [{ path: "/ja", views: 50 }],
  referrers: [{ host: "google.com", count: 20 }],
  feedbackCount: 2,
  source: "somme-commons",
};

describe("parseSproutStats", () => {
  it("accepts the contracted shape", () => {
    const parsed = parseSproutStats(VALID);
    expect(parsed?.kpis).toMatchObject({ pageViews: 120, sessions: 80, affiliateClicks: 3 });
    expect(parsed?.feedbackCount).toBe(2);
    expect(parsed?.topPages).toEqual([{ path: "/ja", views: 50 }]);
    expect(parsed?.referrers).toEqual([{ host: "google.com", count: 20 }]);
    expect(parsed?.note).toBeUndefined();
  });

  it("rejects missing or negative kpis instead of inventing numbers", () => {
    expect(parseSproutStats(null)).toBeNull();
    expect(parseSproutStats({ ...VALID, kpis: { pageViews: 1 } })).toBeNull();
    expect(
      parseSproutStats({ ...VALID, kpis: { ...VALID.kpis, sessions: -1 } })
    ).toBeNull();
    expect(parseSproutStats({ ...VALID, feedbackCount: "2" })).toBeNull();
  });

  it("drops malformed list rows but keeps the rest", () => {
    const parsed = parseSproutStats({
      ...VALID,
      topPages: [{ path: "/ja", views: 50 }, { views: 3 }, "junk"],
      referrers: "nope",
      note: "partial window",
    });
    expect(parsed?.topPages).toEqual([{ path: "/ja", views: 50 }]);
    expect(parsed?.referrers).toEqual([]);
    expect(parsed?.note).toBe("partial window");
  });
});
