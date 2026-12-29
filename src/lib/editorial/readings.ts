import { READINGS } from "@/data/editorial/readings";
import { jstDateKey } from "@/lib/editorial/jst";

export type Reading = (typeof READINGS)[number];

/**
 * Sortable day for a reading's display date. Accepts "2026年12月8日" and
 * "2026年12月8日（12月9日更新）"; the update wins. Returns 0 when unparseable.
 */
export function readingFreshness(date: string): number {
  const match = /^(\d{4})年(\d{1,2})月(\d{1,2})日(?:（(\d{1,2})月(\d{1,2})日更新）)?$/.exec(
    date.trim()
  );
  if (!match) return 0;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  if (!match[4]) return Date.UTC(year, month - 1, day);

  const updatedMonth = Number(match[4]);
  // The update carries no year, so an earlier month means it crossed New Year.
  const updatedYear = updatedMonth < month ? year + 1 : year;
  return Date.UTC(updatedYear, updatedMonth - 1, Number(match[5]));
}

/**
 * Newest readings first. Ties keep the hand-set order of READINGS.
 * Seasonal pieces drop out after their `featureUntil` day in Tokyo.
 */
export function latestReadings(
  count: number,
  rows: Reading[] = READINGS,
  now: Date | number = Date.now()
): Reading[] {
  const today = jstDateKey(now);
  return rows
    .filter((row) => !row.featureUntil || today <= row.featureUntil)
    .sort((a, b) => readingFreshness(b.date) - readingFreshness(a.date))
    .slice(0, count);
}
