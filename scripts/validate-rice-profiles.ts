import { riceProfiles } from "../src/data/rice/catalog";
import { riceRegistry } from "../src/data/rice/registry";
import { promotionBodies } from "../src/data/rice/promotionBodies";
import { buildRiceSearchText } from "../src/lib/rice/buildRiceSearchText";
import type { RiceProfileV2 } from "../src/types/rice";
import { collectPairingErrors } from "./validate-pairings";
import { collectContentIssues } from "./validate-content";

/**
 * Guards the catalogue before it reaches the embedding step.
 *
 * A malformed profile is expensive to catch later: it would be embedded, seeded and
 * only surface as a broken card in the UI, so every acceptance criterion is enforced
 * here instead.
 */

const MIN_PROFILE_COUNT = 80;

const SCORE_FIELDS: Array<keyof RiceProfileV2> = [
  "sweetness",
  "hardness",
  "stickiness",
  "aroma",
  "umami",
  "aftertaste",
  "grain_size",
  "clarity",
  "richness",
  "cold_rice_quality",
  "sauce_absorption",
  "oil_compatibility",
];

const REQUIRED_ARRAYS: Array<keyof RiceProfileV2> = [
  "best_match_dishes",
  "good_with",
  "avoid_pairings",
  "spring_pairings",
  "summer_pairings",
  "autumn_pairings",
  "winter_pairings",
  "sake_pairings",
  "beer_pairings",
  "wine_pairings",
  "whisky_pairings",
  "tea_pairings",
  "mood_pairings",
  "occasion_pairings",
  "lifestyle_scenes",
  "semantic_tags",
  "search_queries",
];

const REQUIRED_TEXTS: Array<keyof RiceProfileV2> = [
  "id",
  "name",
  "prefecture",
  "region",
  "quadrant",
  "texture_label",
  "sweetness_label",
  "short_",
  "description",
  "sommelier_note",
  "pairing_reason",
  "rakuten_search_keyword",
];

/** Marketing superlatives banned by the editorial guidelines (docs/08-ui-design.md). */
const BANNED_WORDS = [
  "最強",
  "圧倒的",
  "究極",
  "唯一無二",
  "爆発",
  "神",
  "無敵",
  "他の追随を許さない",
];

const TEXT_FIELDS_TO_SCAN: Array<keyof RiceProfileV2> = [
  "short_",
  "description",
  "sommelier_note",
  "pairing_reason",
];

const errors: string[] = [];
const warnings: string[] = [];

function fail(message: string) {
  errors.push(message);
}

if (riceProfiles.length < MIN_PROFILE_COUNT) {
  fail(
    `Expected at least ${MIN_PROFILE_COUNT} profiles, found ${riceProfiles.length}.`
  );
}

const seenIds = new Set<string>();
const seenNames = new Set<string>();

for (const rice of riceProfiles) {
  const label = rice.name || rice.id || "(unnamed)";

  if (seenIds.has(rice.id)) {
    fail(`Duplicate id: ${rice.id}`);
  }
  seenIds.add(rice.id);

  if (seenNames.has(rice.name)) {
    fail(`Duplicate name: ${rice.name}`);
  }
  seenNames.add(rice.name);

  if (!/^[a-z0-9-]+$/.test(rice.id)) {
    fail(`${label}: id must be lowercase kebab-case, got "${rice.id}"`);
  }

  for (const field of SCORE_FIELDS) {
    const value = rice[field];
    if (typeof value !== "number" || !Number.isFinite(value)) {
      fail(`${label}: ${String(field)} is not a number`);
      continue;
    }
    if (value < 1 || value > 5) {
      fail(`${label}: ${String(field)} out of range (${value})`);
    }
  }

  for (const field of REQUIRED_ARRAYS) {
    const value = rice[field];
    if (!Array.isArray(value) || value.length === 0) {
      fail(`${label}: ${String(field)} must contain at least one entry`);
      continue;
    }
    if (value.some((item) => typeof item !== "string" || !item.trim())) {
      fail(`${label}: ${String(field)} contains an empty entry`);
    }
  }

  for (const field of REQUIRED_TEXTS) {
    const value = rice[field];
    if (typeof value !== "string" || !value.trim()) {
      fail(`${label}: ${String(field)} must not be empty`);
    }
  }

  for (const field of TEXT_FIELDS_TO_SCAN) {
    const value = String(rice[field] ?? "");
    for (const word of BANNED_WORDS) {
      if (value.includes(word)) {
        warnings.push(`${label}: ${String(field)} contains banned wording "${word}"`);
      }
    }
  }

  const searchText = buildRiceSearchText(rice);
  if (!searchText.trim()) {
    fail(`${label}: buildRiceSearchText produced empty output`);
  } else if (searchText.length < 120) {
    warnings.push(`${label}: search_text is short (${searchText.length} chars)`);
  }
}


// Registry metadata (docs/28-data-model.md): every catalogue row must carry
// entity type, evidence level and created/updated dates, and promotion body
// references must resolve. New brands fail here until registered.
const ENTITY_TYPES = ["cultivar", "brand", "origin_branch"];
const EVIDENCE_LEVELS = [
  "tasted_home",
  "tasted_out",
  "official_estimate",
  "unverified",
];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const bodyIds = new Set(promotionBodies.map((body) => body.id));
const catalogueIds = new Set(riceProfiles.map((rice) => rice.id));

for (const rice of riceProfiles) {
  const label = rice.name || rice.id;
  if (!riceRegistry[rice.id]) {
    fail(`${label}: missing registry row in src/data/rice/registry.ts`);
    continue;
  }
  if (!ENTITY_TYPES.includes(rice.entity_type ?? "")) {
    fail(`${label}: entity_type missing/invalid (${rice.entity_type})`);
  }
  if (
    (rice.entity_type === "brand" || rice.entity_type === "origin_branch") &&
    !rice.parent_cultivar?.trim()
  ) {
    fail(`${label}: ${rice.entity_type} rows must name parent_cultivar`);
  }
  if (!EVIDENCE_LEVELS.includes(rice.evidence_level ?? "")) {
    fail(`${label}: evidence_level missing/invalid (${rice.evidence_level})`);
  }
  if (rice.evidence_level === "tasted_home" && !ISO_DATE.test(rice.tasted_at ?? "")) {
    fail(`${label}: tasted_home requires tasted_at (YYYY-MM-DD)`);
  }
  if (rice.tasted_at && rice.evidence_level !== "tasted_home") {
    fail(`${label}: tasted_at set but evidence_level is ${rice.evidence_level}`);
  }
  if (!["on_sale", "pre_debut"].includes(rice.market_status ?? "")) {
    fail(`${label}: market_status missing/invalid (${rice.market_status})`);
  }
  if (rice.market_status === "pre_debut" && !rice.market_note?.trim()) {
    fail(`${label}: pre_debut rows must carry market_note`);
  }
  if (rice.promotion_body_id && !bodyIds.has(rice.promotion_body_id)) {
    fail(`${label}: unknown promotion_body_id ${rice.promotion_body_id}`);
  }
  for (const field of ["created_at", "updated_at"] as const) {
    if (!ISO_DATE.test(rice[field] ?? "")) {
      fail(`${label}: ${field} must be YYYY-MM-DD, got ${rice[field]}`);
    }
  }
  if ((rice.created_at ?? "") > (rice.updated_at ?? "")) {
    fail(`${label}: created_at after updated_at`);
  }
}
for (const id of Object.keys(riceRegistry)) {
  if (!catalogueIds.has(id)) {
    fail(`registry row ${id} has no catalogue profile`);
  }
}
for (const body of promotionBodies) {
  if (!ISO_DATE.test(body.verified_on)) {
    fail(`promotion body ${body.id}: verified_on must be YYYY-MM-DD`);
  }
  if (body.source_urls.length === 0) {
    fail(`promotion body ${body.id}: source_urls must not be empty`);
  }
  for (const url of [
    body.website,
    body.x,
    body.instagram,
    body.line,
    body.contact_form,
    ...body.source_urls,
  ]) {
    if (url && !url.startsWith("https://")) {
      fail(`promotion body ${body.id}: channel URL must be https: ${url}`);
    }
  }
}

const regionCounts = new Map<string, number>();
for (const rice of riceProfiles) {
  regionCounts.set(rice.region, (regionCounts.get(rice.region) ?? 0) + 1);
}

const quadrantCounts = new Map<string, number>();
for (const rice of riceProfiles) {
  quadrantCounts.set(rice.quadrant, (quadrantCounts.get(rice.quadrant) ?? 0) + 1);
}

// An empty quadrant would leave a dead zone on the map where nothing can be recommended.
for (const [quadrant, count] of quadrantCounts) {
  if (count < 3) {
    warnings.push(`Quadrant "${quadrant}" only has ${count} brands`);
  }
}

console.log(`\nRiceProfile V2 validation`);
console.log(`  profiles: ${riceProfiles.length}`);
console.log(`  quadrants: ${quadrantCounts.size}`);
const giRows = riceProfiles.filter((rice) =>
  ["koshihikari-uonuma", "koshihikari-sado", "nitamai", "ryu-no-hitomi"].includes(
    rice.id
  )
);
for (const rice of giRows) {
  console.log(`    GI ${rice.id}: ${rice.name} (${rice.prefecture})`);
}

const requiredGi = ["koshihikari-uonuma", "koshihikari-sado", "nitamai", "ryu-no-hitomi"];
const missingGi = requiredGi.filter((id) => !riceProfiles.some((rice) => rice.id === id));
if (missingGi.length > 0) {
  fail(`Missing GI / premium ids: ${missingGi.join(", ")}`);
}
const genericKoshi = riceProfiles.filter((rice) => rice.id === "koshihikari-bl");
if (genericKoshi.length !== 1) {
  fail(`Expected one generic コシヒカリ (koshihikari-bl), found ${genericKoshi.length}`);
}
for (const [region, count] of [...regionCounts].sort((a, b) => b[1] - a[1])) {
  console.log(`    ${region}: ${count}`);
}

if (warnings.length > 0) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const warning of warnings) {
    console.log(`  - ${warning}`);
  }
}

if (errors.length > 0) {
  console.error(`\n${errors.length} error(s):`);
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

console.log(`\nAll rice profile checks passed.`);

const pairingErrors = collectPairingErrors();
if (pairingErrors.length > 0) {
  console.error(`\nPairing validation: ${pairingErrors.length} error(s):`);
  for (const error of pairingErrors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}
console.log(`Pairing pages ok.\n`);

const content = collectContentIssues();
if (content.warnings.length > 0) {
  console.log(`Content validation: ${content.warnings.length} warning(s):`);
  for (const warning of content.warnings) {
    console.log(`  - ${warning}`);
  }
}
if (content.errors.length > 0) {
  console.error(`\nContent validation: ${content.errors.length} error(s):`);
  for (const error of content.errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}
console.log(`Content checks ok.\n`);
