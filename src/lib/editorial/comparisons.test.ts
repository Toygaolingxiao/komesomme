import { describe, expect, it } from "vitest";
import { COMPARISON_PAGES } from "@/data/editorial/comparisons";
import {
  COMPARISON_INDICATORS,
  allResolvedComparisons,
  resolveComparisonBySlug,
} from "@/lib/editorial/comparisons";

describe("COMPARISON_PAGES", () => {
  it("has unique slugs in A-vs-B form matching the brand ids", () => {
    const slugs = COMPARISON_PAGES.map((page) => page.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const page of COMPARISON_PAGES) {
      expect(page.slug).toBe(`${page.aId}-vs-${page.bId}`);
      expect(page.aId).not.toBe(page.bId);
    }
  });

  it("resolves every page against the catalogue", () => {
    expect(allResolvedComparisons()).toHaveLength(COMPARISON_PAGES.length);
    for (const page of COMPARISON_PAGES) {
      expect(resolveComparisonBySlug(page.slug)).not.toBeNull();
    }
  });

  it("states the same number of tied indicators as the catalogue", () => {
    for (const { page, a, b } of allResolvedComparisons()) {
      const tied = COMPARISON_INDICATORS.filter(({ key }) => a[key] === b[key]).length;
      const copy = [page.dek, ...page.lead].join("");
      for (const match of copy.matchAll(/12指標のうち(\d+)(?:つ|が|は)?(?:が)?同点/g)) {
        expect(Number(match[1]), page.slug).toBe(tied);
      }
      if (/12指標すべて(?:が)?同点/.test(copy)) expect(tied, page.slug).toBe(12);
    }
  });

  it("carries the Diff Gate editorial assets on every page", () => {
    for (const page of COMPARISON_PAGES) {
      expect(page.lead.length).toBeGreaterThanOrEqual(2);
      expect(page.coordinateNote.length).toBeGreaterThan(20);
      expect(page.verdictA.when.length).toBeGreaterThan(0);
      expect(page.verdictB.when.length).toBeGreaterThan(0);
      expect(page.faq.length).toBeGreaterThanOrEqual(3);
      for (const slug of page.relatedSlugs) {
        expect(COMPARISON_PAGES.some((row) => row.slug === slug)).toBe(true);
        expect(slug).not.toBe(page.slug);
      }
    }
  });
});
