import { riceSources } from "@/data/rice";
import { riceRegistry } from "@/data/rice/registry";
import { deriveRiceProfiles } from "@/lib/rice/deriveProfile";
import { dedupeRiceCatalogue } from "@/lib/rice/cultivarDedup";
import type { RiceProfileV2 } from "@/types/rice";

/**
 * Running V2 catalogue.
 *
 * Regional RiceSource files are the scoring and copy source of truth.
 * `dedupeRiceCatalogue` only normalises canonical names/ids for the few
 * cultivar/brand/origin-branch rows (魚沼・佐渡・龍の瞳 …); the input is
 * already clean — the old overlay drafts that dedup used to swallow were
 * deleted 2026-12-24. Registry metadata (entity type, evidence level,
 * promotion body, created/updated dates) is merged from
 * `src/data/rice/registry.ts`; validate:rice fails if a row has none.
 */

const derived = deriveRiceProfiles(riceSources);
const deduped = dedupeRiceCatalogue(derived);

export const riceProfiles: RiceProfileV2[] = deduped.map((rice) => {
  const meta = riceRegistry[rice.id];
  if (!meta) return rice;
  return {
    ...rice,
    entity_type: meta.entity_type,
    parent_cultivar: meta.parent_cultivar,
    evidence_level: meta.evidence_level,
    tasted_at: meta.tasted_at,
    promotion_body_id: meta.promotion_body_id,
    market_status: meta.market_status,
    market_note: meta.market_note,
    created_at: meta.created_at,
    updated_at: meta.updated_at,
  };
});

export function findRiceProfile(id: string): RiceProfileV2 | undefined {
  return riceProfiles.find((rice) => rice.id === id);
}
export {
  chugokuShikoku,
  hokkaidoTohoku,
  kansai,
  kantoKoshinetsu,
  kyushuOkinawa,
  national,
  riceSources,
  tokaiHokuriku,
} from "./sources";
