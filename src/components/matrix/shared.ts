import {
  amazonSearchUrl,
  rakutenFurusatoSearchUrl,
  wrapSatofullSearchUrl,
  yahooFurusatoSearchUrl,
  yahooShoppingSearchUrl,
} from "@/lib/affiliate";
import { wrapRakutenAffiliateUrl, rakutenSearchUrl } from "@/lib/rakuten/affiliate";
import { riceRakutenKeyword } from "@/lib/rakuten/keyword";
import { RICE_REGIONS, regionColor as colorForRegion } from "@/lib/rice/regions";
import type { RiceProfileV2, RiceRegion } from "@/types/rice";

/** Percent inset so 1 and 5 sit near the frame without clipping the dots. */
export const INSET = 4;
export const BAND = 100 - INSET * 2;

/**
 * Pole copy. Orientation is left=淡 / right=甘, bottom=硬 / top=軟.
 * Wording is KomeSomme's own, not a copy of other tasting maps.
 */
export const AXIS_POLES = {
  sweetLow: "甘みひかえめ",
  sweetHigh: "甘みふくらむ",
  firm: "粒立ちしっかり",
  soft: "やわらか、ほどける",
  sweetLowShort: "甘みひかえめ",
  sweetHighShort: "甘み",
  firmShort: "粒立ち",
  softShort: "ほどける",
} as const;

export const TAG_TONES = [
  { bg: "var(--km-surface-warm)", border: "var(--km-gold)", text: "var(--km-brown)" },
  { bg: "#fdece8", border: "var(--km-accent)", text: "#7a2e18" },
  { bg: "#eef6e8", border: "var(--km-leaf)", text: "#3f5a1c" },
  { bg: "#f8e8ee", border: "var(--km-plum)", text: "#6b2a3a" },
  { bg: "#e8f3f5", border: "var(--km-aqua)", text: "#245a68" },
] as const;

export type MapDensity = "full" | "sparse" | "focus";

export const MATCH_LIMIT = 4;
export const NEIGHBOUR_LIMIT = 3;

export const ICON_WEIGHT = "bold" as const;
export const ACCENT = "var(--km-accent)";

export const LAYER = {
  grid: 0,
  node: 10,
  probe: 20,
  bestNode: 30,
  selected: 34,
  overlay: 40,
} as const;

export const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--km-accent)]";

export const REGION_STYLES: Array<{ region: RiceRegion; color: string }> =
  RICE_REGIONS.map(({ name, color }) => ({ region: name, color }));

export function regionColor(region: RiceRegion | string): string {
  return colorForRegion(region);
}

/** Map grain body: regional colour leads, steamed-rice ivory only softens it. */
const MAP_GRAIN_BASE = "#F3DDB4";

export function mapGrainFill(regionHex: string): string {
  return `color-mix(in srgb, ${regionHex} 72%, ${MAP_GRAIN_BASE} 28%)`;
}

/** A rail entry. Coordinate and semantic paths produce different scores but render alike. */
export type RailMatch = {
  rice: RiceProfileV2;
  score: number;
  reason: string;
};

export function shopKeyword(rice: RiceProfileV2): string {
  return riceRakutenKeyword(rice);
}

export function furusatoKeyword(rice: RiceProfileV2): string {
  return rice.furusato_keywords?.[0]?.trim() || `${rice.prefecture} ${rice.name}`;
}

export function rakutenUrl(keyword: string): string {
  return wrapRakutenAffiliateUrl(rakutenSearchUrl(keyword));
}

export function amazonUrl(keyword: string): string {
  return amazonSearchUrl(keyword);
}

export function yahooShoppingUrl(keyword: string): string {
  return yahooShoppingSearchUrl(keyword);
}

export function rakutenFurusatoUrl(keyword: string): string {
  return rakutenFurusatoSearchUrl(keyword);
}

export function yahooFurusatoUrl(keyword: string): string {
  return yahooFurusatoSearchUrl(keyword);
}

export function furusatoUrl(keyword: string): string {
  return wrapSatofullSearchUrl(keyword);
}

export function shortTasteTags(rice: RiceProfileV2): string[] {
  const tags = [rice.texture_label, rice.sweetness_label];
  if (rice.cold_rice_quality >= 5) tags.push("冷めても美味しい");
  return Array.from(new Set(tags.filter(Boolean))).slice(0, 3);
}

export function pairTasteTags(
  rice: Pick<RiceProfileV2, "texture_label" | "sweetness_label">
): string[] {
  return [rice.texture_label, rice.sweetness_label].filter(Boolean).slice(0, 2);
}

export function dishTags(rice: RiceProfileV2): string[] {
  return [...rice.best_match_dishes, ...rice.good_with].filter(Boolean).slice(0, 4);
}

export function firstSentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  const first = trimmed.split("。").filter(Boolean)[0];
  return first ? `${first}。` : trimmed;
}

/** One tasting sentence from existing editorial fields. Does not invent facts. */
export function tastingSentence(rice: RiceProfileV2, reason?: string): string {
  const fromReason = reason?.trim();
  if (fromReason) return fromReason;
  if (rice.short_?.trim()) return rice.short_.trim();
  if (rice.pairing_reason?.trim()) return rice.pairing_reason.trim();
  return rice.description.trim();
}

export function tastingSummary(rice: RiceProfileV2): string {
  if (rice.short_?.trim()) return rice.short_.trim();
  return firstSentence(rice.description) || rice.description;
}

function withPeriod(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return trimmed.endsWith("。") ? trimmed : `${trimmed}。`;
}

const COPY_STOP = new Set(["品種", "銘柄", "お米", "白米", "こと", "ため"]);

function copyTokens(text: string): Set<string> {
  const tokens = new Set<string>();
  for (const match of text.matchAll(/[ァ-ヴー]{2,}|[一-龯]{2,}/g)) {
    if (!COPY_STOP.has(match[0])) tokens.add(match[0]);
  }
  for (const match of text.matchAll(
    /もっちり|ふっくら|あっさり|やわらか|さっぱり|すっきり|もちもち|ほどよい/g
  )) {
    tokens.add(match[0]);
  }
  return tokens;
}

function compactCopy(text: string) {
  return text.replace(/[\s、。！？]/g, "").replace(/(です|ます)$/u, "");
}

/** True when two lines restated the same facts with different wording. */
export function copyEchoes(left: string, right: string): boolean {
  const a = left.trim();
  const b = right.trim();
  if (!a || !b) return false;
  if (a === b) return true;

  const compactA = compactCopy(a);
  const compactB = compactCopy(b);
  if (compactA.length >= 8 && compactB.includes(compactA)) return true;
  if (compactB.length >= 8 && compactA.includes(compactB)) return true;

  const tokensA = copyTokens(a);
  const tokensB = copyTokens(b);
  if (tokensA.size === 0 || tokensB.size === 0) return false;
  const smaller = tokensA.size <= tokensB.size ? tokensA : tokensB;
  const larger = tokensA.size <= tokensB.size ? tokensB : tokensA;
  let hits = 0;
  for (const token of smaller) {
    if (larger.has(token)) hits += 1;
  }
  return hits >= 2 && hits / smaller.size >= 0.55;
}

function descriptionSentences(text: string): string[] {
  return text
    .split("。")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => `${part}。`);
}

/**
 * Recommendation blurb for a brand. Always the brand's own editorial line —
 * never a grain/sweetness bucket template (those repeated across the catalogue).
 */
export function appetiteLine(rice: RiceProfileV2): string {
  const short = withPeriod(rice.short_ ?? "");
  if (short) return short;

  const note = firstSentence(rice.sommelier_note);
  if (note) return note;

  const pairing = withPeriod(rice.pairing_reason ?? "");
  if (pairing) return pairing;

  const description = firstSentence(rice.description);
  if (description) return description;

  return withPeriod(`${rice.prefecture}の${rice.name}`);
}

/** Follow-up from description that does not restate the recommendation line. */
export function technicalLine(rice: RiceProfileV2): string {
  const lead = appetiteLine(rice);
  for (const sentence of descriptionSentences(rice.description)) {
    if (!copyEchoes(lead, sentence)) return sentence;
  }
  return "";
}

export function todayServeLine(rice: RiceProfileV2): string {
  const dishes = rice.best_match_dishes.filter(Boolean).slice(0, 2);
  if (dishes.length >= 2) return `今日なら、${dishes[0]}や${dishes[1]}と。`;
  if (dishes.length === 1) return `今日なら、${dishes[0]}と。`;
  return "";
}

/** Three character lines from existing scores and dishes. Does not invent facts. */
export function riceCharacter(rice: RiceProfileV2): string[] {
  const traits: string[] = [];
  if (rice.sauce_absorption >= 4) traits.push("タレをよく受け止める");
  if (rice.cold_rice_quality >= 4) traits.push("冷めても食べやすい");
  if (rice.oil_compatibility >= 4) traits.push("揚げ物や油ものに合わせやすい");
  if (rice.hardness >= 4) traits.push("粒立ちがあり、丼ものに向く");
  if (rice.hardness <= 2) traits.push("やわらかく、口当たりがやさしい");
  if (rice.sweetness >= 4) traits.push("甘みがふくよか");
  if (rice.sweetness <= 2) traits.push("さっぱりとして料理を引き立てる");
  if (rice.clarity >= 4) traits.push("淡麗で、和食の輪郭を立てやすい");
  if (rice.stickiness >= 4) traits.push("粘りがあり、握りや弁当に向く");
  if (traits.length < 3 && rice.best_match_dishes[0]) {
    traits.push(`${rice.best_match_dishes[0]}に向く`);
  }
  return Array.from(new Set(traits)).slice(0, 3);
}

const DRINK_HINT = /ワイン|ビール|焼酎|日本酒|ハイボール|ウイスキー|茶|ラガー|エール|ピルスナー|IPA|純米|吟醸|本醸造|熱燗|冷酒|ぬる燗|玉露|番茶/;
const FOODISH =
  /唐揚|餃子|おにぎり|ハンバーグ|カルパッチョ|枝豆|天ぷら|寿司|丼|炒|焼肉|鍋|串揚|焼き鳥|和惣菜/;

export function parseDrinkItem(item: string): { style: string; dish?: string } {
  const match = item.match(/^(.+?)と(.+)$/);
  if (match && DRINK_HINT.test(match[1]) && match[2].trim().length >= 2) {
    return { style: match[1].trim(), dish: match[2].trim() };
  }
  return { style: item };
}

export function isDrinkStyle(item: string): boolean {
  return DRINK_HINT.test(item) && !FOODISH.test(item);
}

/** Drink names only. Food leftovers in beer/tea fields are dropped. */
export function drinkStyleLabels(items: string[]): string[] {
  return Array.from(
    new Set(
      items
        .map((item) => parseDrinkItem(item).style.trim())
        .filter((style) => style.length >= 2 && isDrinkStyle(style))
    )
  );
}

export { TASTE_DISCLAIMER as DISCLAIMER } from "@/lib/affiliate";

export function coreTasteMetrics(rice: RiceProfileV2): Array<[string, number]> {
  return [
    ["粒感", rice.hardness],
    ["甘み", rice.sweetness],
    ["旨み", rice.umami],
    ["粘り", rice.stickiness],
    ["冷めても", rice.cold_rice_quality],
  ];
}

export function extraTasteMetrics(rice: RiceProfileV2): Array<[string, number]> {
  return [
    ["香り", rice.aroma],
    ["余韻", rice.aftertaste],
    ["コク", rice.richness],
    ["タレの絡み", rice.sauce_absorption],
    ["油もの", rice.oil_compatibility],
    ["淡麗さ", rice.clarity],
    ["粒の大きさ", rice.grain_size],
  ];
}

export function forYouLines(rice: RiceProfileV2): string[] {
  const lines: string[] = [];
  if (rice.sauce_absorption >= 4) lines.push("煮物やタレ料理に合う米を探している");
  if (rice.hardness >= 4) lines.push("粒立ちのある食べごたえがほしい");
  else if (rice.hardness <= 2) lines.push("やわらかく、口当たりのやさしい米が好き");
  if (rice.sweetness >= 4) lines.push("ふくよかな甘みの米が好き");
  else if (rice.sweetness >= 3 && rice.hardness >= 2.5 && rice.hardness <= 3.5) {
    lines.push("ほどよい甘みと粒感が好き");
  }
  if (rice.cold_rice_quality >= 4) lines.push("弁当やおにぎりにも使いやすい米がほしい");
  if (rice.clarity >= 4 && lines.length < 3) lines.push("和食の輪郭を立てたい");
  if (lines.length < 3) lines.push("毎日の食卓にも使いやすい米がほしい");
  return Array.from(new Set(lines)).slice(0, 3);
}

/** Short “who / which day” line for comparing nearby brands. */
export function suitabilityLine(rice: RiceProfileV2): string {
  const short = firstSentence(rice.short_).replace(/。$/, "");
  if (short) return short;
  const dish = rice.best_match_dishes.find(Boolean)?.trim();
  if (dish) return `${rice.prefecture}の${dish}`;
  return `${rice.prefecture}の${rice.name}`;
}

export type ContourAxis = { label: string; value: number };

export function contourAxes(rice: RiceProfileV2): ContourAxis[] {
  const fallback = (value: number | undefined, alt: number) =>
    typeof value === "number" && Number.isFinite(value) && value > 0 ? value : alt;

  return [
    { label: "甘み", value: fallback(rice.sweetness, 3) },
    { label: "粒感", value: fallback(rice.hardness, 3) },
    { label: "粘り", value: fallback(rice.stickiness, 3) },
    { label: "旨み", value: fallback(rice.umami, 3) },
    { label: "香り", value: fallback(rice.aroma, rice.aftertaste) },
    { label: "冷めても", value: fallback(rice.cold_rice_quality, rice.stickiness) },
  ];
}

const CONTOUR_NOUN: Record<string, string> = {
  甘み: "甘み",
  粒感: "粒感",
  粘り: "粘り",
  旨み: "旨み",
  香り: "香り",
  冷めても: "冷めたときの味わい",
};

export function contourSummary(rice: RiceProfileV2): string {
  const ranked = [...contourAxes(rice)].sort((a, b) => b.value - a.value);
  const top = ranked[0];
  if (!top) return "味わいの輪郭は、編集の目安です。";
  // Only axes at 4 or above may be called out as standing out. A flat
  // profile (every axis at 3 or below) must not claim a highlight, and a
  // single standout is named alone instead of dragging an average axis
  // in as runner-up.
  const standouts = ranked.filter((axis) => axis.value >= 4);
  // Rotate the opening pattern by brand so neighbouring pages do not
  // read identically; the axis name 冷めても is never used as a noun.
  const variant =
    [...rice.id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 3;
  let opening: string;
  if (standouts.length === 0) {
    opening = "どの軸も穏やかで、均整の取れた輪郭です。";
  } else if (standouts.length === 1) {
    const a = CONTOUR_NOUN[standouts[0].label] ?? standouts[0].label;
    opening =
      variant === 1 ? `${a}が中心です。` : `${a}が前に出ます。`;
  } else {
    const a = CONTOUR_NOUN[standouts[0].label] ?? standouts[0].label;
    const b = CONTOUR_NOUN[standouts[1].label] ?? standouts[1].label;
    opening =
      variant === 0
        ? `${a}と${b}が前に出ます。`
        : variant === 1
          ? `${a}が中心で、${b}が続きます。`
          : `${a}と${b}の組み合わせが持ち味です。`;
  }
  const use =
    rice.cold_rice_quality >= 5
      ? "弁当やおにぎりにも向きます。"
      : rice.sauce_absorption >= 4
        ? "煮物やタレの料理に寄せやすいです。"
        : rice.stickiness >= 4.5
          ? "握りや丼でも形が保てます。"
          : rice.hardness >= 4.5
            ? "丼ものやカレーでも粒が残ります。"
            : rice.sweetness >= 4.5
              ? "白ごはんそのものを楽しむ向きです。"
              : "毎日の食卓に合わせやすいです。";
  return `${opening}${use}`;
}

/**
 * One contrast line vs the current recommendation, from existing scores only.
 */
export function contrastLine(base: RiceProfileV2, other: RiceProfileV2): string {
  const options: Array<{ abs: number; text: string }> = [];

  const add = (delta: number, high: string, low: string) => {
    if (Math.abs(delta) < 1) return;
    options.push({ abs: Math.abs(delta), text: delta > 0 ? high : low });
  };

  add(other.grain_size - base.grain_size, "より大粒で、食べごたえ寄り", "粒は控えめ、口当たり寄り");
  add(other.sweetness - base.sweetness, "甘みが少し強く、白ごはん向き", "甘みは控えめで、料理を引き立てやすい");
  add(other.hardness - base.hardness, "粒立ちが強く、丼ものに向く", "やわらかめで、口当たりがやさしい");
  add(other.cold_rice_quality - base.cold_rice_quality, "冷めても食べやすく、弁当にも向く", "");
  add(other.sauce_absorption - base.sauce_absorption, "タレ料理に寄せやすい", "");
  add(other.stickiness - base.stickiness, "粘りが強く、握り向き", "粘り控えめ、寿司向き");

  const best = options
    .filter((option) => option.text.length > 0)
    .sort((a, b) => b.abs - a.abs)[0];

  return best?.text ?? `${other.texture_label}・${other.sweetness_label}`;
}
