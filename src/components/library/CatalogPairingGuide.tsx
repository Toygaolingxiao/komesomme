import type { RiceProfileV2 } from "@/types/rice";
import { joinClauses } from "@/lib/copy/joinClauses";
import {
  catalogDrinkPairings,
  catalogSeasonPairings,
  hasCatalogPairingGuide,
} from "@/lib/rice/catalogPairings";

const unique = (items: string[]) => [...new Set(items.map((item) => item.trim()).filter(Boolean))];

/**
 * Season and drink pairings from the catalogue, one line each.
 * The four-season and four-drink tables repeated the same shape on every
 * brand page, so they were folded into single lines (2026-12-29).
 */
export function CatalogPairingGuide({ rice }: { rice: RiceProfileV2 }) {
  if (!hasCatalogPairingGuide(rice)) return null;

  const seasons = unique(catalogSeasonPairings(rice).flatMap(({ items }) => items)).slice(0, 6);
  const drinks = unique(catalogDrinkPairings(rice).flatMap(({ items }) => items)).slice(0, 6);
  const scenes = unique(rice.lifestyle_scenes);

  return (
    <section className="mt-14 border-t border-[var(--km-border)] pt-10">
      <h2 className="font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]">
        季節と飲み物
      </h2>
      <div className="mt-5 space-y-3">
        {seasons.length > 0 ? (
          <p className="text-[14px] leading-[1.85] text-[var(--km-ink-soft)]">
            <span className="font-medium text-[var(--km-ink)]">季節の一品</span>
            <span className="mx-2 text-[var(--km-muted)]">/</span>
            {joinClauses(seasons)}
          </p>
        ) : null}
        {drinks.length > 0 ? (
          <p className="text-[14px] leading-[1.85] text-[var(--km-ink-soft)]">
            <span className="font-medium text-[var(--km-ink)]">飲み物</span>
            <span className="mx-2 text-[var(--km-muted)]">/</span>
            {joinClauses(drinks)}
          </p>
        ) : null}
        {scenes.length > 0 ? (
          <p className="text-[14px] leading-[1.85] text-[var(--km-ink-soft)]">
            <span className="font-medium text-[var(--km-ink)]">こんなとき</span>
            <span className="mx-2 text-[var(--km-muted)]">/</span>
            {joinClauses(scenes)}
          </p>
        ) : null}
      </div>
    </section>
  );
}
