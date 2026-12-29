import {
  collectionDateDisplay,
  type EditorialCollection,
} from "@/data/editorial/collections";
import {
  COLLECTION_CATEGORIES,
  READINGS,
  type ReadingCategoryId,
} from "@/data/editorial/readings";
import { collectionArtSrc } from "@/lib/editorial/art";
import { collectionLatestLabel, collectionPublishedIso } from "@/lib/editorial/collections";
import { jstDateKey, jstMonth } from "@/lib/editorial/jst";
import { readingFreshness, type Reading } from "@/lib/editorial/readings";

/**
 * One reader-facing entry for both kinds of editorial content.
 * Collections and articles keep their own data, pages and URLs.
 */
export type Story = {
  href: string;
  title: string;
  dek: string;
  art: string | null;
  date: string;
  category: ReadingCategoryId;
  /** Set for collections, which keep their click tracking and art transition. */
  collectionSlug?: string;
  /** Tokyo month when the piece is in season now. */
  seasonMonth?: number;
  expired: boolean;
  sortKey: number;
};

function fromReading(row: Reading, today: string): Story {
  return {
    href: row.href,
    title: row.title,
    dek: row.dek,
    art: row.art,
    date: row.date,
    category: row.category,
    expired: Boolean(row.featureUntil && today > row.featureUntil),
    sortKey: readingFreshness(row.date),
  };
}

function fromCollection(row: EditorialCollection, month: number): Story {
  const latest = collectionLatestLabel(row);
  const iso = collectionPublishedIso(latest);
  const shown = collectionDateDisplay(latest);
  return {
    href: `/collections/${row.slug}`,
    title: row.title,
    dek: row.dek,
    art: collectionArtSrc(row.artFile),
    date: row.updatedLabel ? `更新 ${shown}` : shown,
    category: COLLECTION_CATEGORIES[row.slug] ?? "shokutaku",
    collectionSlug: row.slug,
    seasonMonth: row.months.includes(month) ? month : undefined,
    expired: false,
    // Compare calendar days: readings carry no clock time.
    sortKey: iso ? Date.parse(`${iso.slice(0, 10)}T00:00:00Z`) : 0,
  };
}

/** Every story, newest first. */
export function allStories(
  collections: EditorialCollection[],
  now: Date | number = Date.now(),
  readings: Reading[] = READINGS
): Story[] {
  const today = jstDateKey(now);
  const month = jstMonth(now);
  return [
    ...readings.map((row) => fromReading(row, today)),
    ...collections.map((row) => fromCollection(row, month)),
  ].sort((a, b) => b.sortKey - a.sortKey);
}

/** In-season pieces lead, then the rest by date, with expired ones last. */
export function seasonalFirst(stories: Story[]): Story[] {
  const rank = (s: Story) => (s.expired ? 2 : s.seasonMonth ? 0 : 1);
  return [...stories].sort((a, b) => rank(a) - rank(b) || b.sortKey - a.sortKey);
}

/**
 * Short selection: the newest piece leads, and up to `seasonal` of the
 * remaining slots go to in-season pieces so older seasonal picks still show.
 */
export function pickStories(stories: Story[], count: number, seasonal = 2): Story[] {
  const live = stories.filter((s) => !s.expired);
  const [lead, ...rest] = live;
  if (!lead || count <= 0) return [];
  const slots = count - 1;
  const inSeason = rest.filter((s) => s.seasonMonth).slice(0, Math.min(seasonal, slots));
  const others = rest.filter((s) => !inSeason.includes(s)).slice(0, slots - inSeason.length);
  return [lead, ...[...others, ...inSeason].sort((a, b) => b.sortKey - a.sortKey)];
}
