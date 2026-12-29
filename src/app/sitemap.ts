import type { MetadataRoute } from "next";
import { encyclopediaManifest, loadEncyclopediaArticle } from "@/data/rice/encyclopedia/load";
import { READINGS } from "@/data/editorial/readings";
import { collectionLatestLabel, collectionPublishedIso } from "@/lib/editorial/collections";
import { readingFreshness } from "@/lib/editorial/readings";
import { EDITORIAL_COLLECTIONS } from "@/data/editorial/collections";
import { PAIRING_PAGES } from "@/data/editorial/pairings";
import { COMPARISON_PAGES } from "@/data/editorial/comparisons";
import { PREFECTURE_PAGES } from "@/lib/editorial/prefectures";
import { getSiteUrl } from "@/lib/site";

/** Only real content dates. Pages without one omit lastmod. */
function dated(value: string | number | undefined): { lastModified?: Date } {
  if (!value) return {};
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? {} : { lastModified: date };
}

const READING_DATES = new Map(READINGS.map((row) => [row.href, readingFreshness(row.date)]));

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/library",
    "/discover",
    "/pair",
    "/compare",
    "/shindan",
    "/prefectures",
    "/about",
    "/ratings",
    "/articles/yudai21-contest",
    "/dogu",
    "/articles/furusato-december",
    "/articles/furusato-erabikata",
    "/articles/top10-rice",
    "/articles/sametemo-oishii",
    "/articles/konohoshi",
    "/articles/yukimanten",
    "/privacy",
    "/terms",
    "/tokushoho",
  ].map((path) => ({
    url: `${origin}${path || "/"}`,
    ...dated(READING_DATES.get(path)),
    changeFrequency:
      path === "" ||
      path === "/library" ||
      path === "/discover" ||
      path === "/pair" ||
      path === "/compare" ||
      path === "/shindan" ||
      path === "/prefectures"
        ? "weekly"
        : "yearly",
    priority:
      path === ""
        ? 1
        : path === "/library" ||
            path === "/discover" ||
            path === "/pair" ||
            path === "/compare" ||
            path === "/shindan" ||
            path === "/prefectures"
          ? 0.8
          : 0.3,
  }));

  const prefectures: MetadataRoute.Sitemap = PREFECTURE_PAGES.map((page) => ({
    url: `${origin}/prefectures/${encodeURIComponent(page.slug)}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const collections: MetadataRoute.Sitemap = EDITORIAL_COLLECTIONS.map(
    (row) => ({
      url: `${origin}/collections/${encodeURIComponent(row.slug)}`,
      ...dated(collectionPublishedIso(collectionLatestLabel(row))),
      changeFrequency: "monthly",
      priority: 0.65,
    }),
  );

  const comparisons: MetadataRoute.Sitemap = COMPARISON_PAGES.map((row) => ({
    url: `${origin}/compare/${encodeURIComponent(row.slug)}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const pairings: MetadataRoute.Sitemap = PAIRING_PAGES.map((row) => ({
    url: `${origin}/pair/${encodeURIComponent(row.slug)}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  /** Canonical brand URLs live under /library/[id]. Legacy /{id} redirects permanently. */
  const libraryArticles: MetadataRoute.Sitemap = encyclopediaManifest().map(
    (entry) => {
      const article = loadEncyclopediaArticle(entry.id);
      return {
        url: `${origin}/library/${encodeURIComponent(entry.id)}`,
        ...dated(article?.revisedAt ?? article?.generatedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    },
  );

  return [
    ...staticRoutes,
    ...collections,
    ...pairings,
    ...comparisons,
    ...prefectures,
    ...libraryArticles,
  ];
}
