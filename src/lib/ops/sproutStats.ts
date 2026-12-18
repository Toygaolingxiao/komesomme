/**
 * Sprout（sprout.sommeatlas.com）の集計を somme 矩陣パネル用に取得する。
 * サーバー専用: OBSERVATORY_TOKEN はブラウザに渡さない。
 * 未設定・失敗時は理由付きで返し、呼び出し側は「未接入/取数失败」を表示する（数字は作らない）。
 */

export type SproutKpis = {
  sessions: number;
  pageViews: number;
  affiliateClicks: number;
  toggles: number;
  checks: number;
  searches: number;
  shares: number;
  dangerViews: number;
};

export type IdCount = { id: string; count: number };

export type SproutStats = {
  project: string;
  range: string;
  generatedAt: string;
  kpis: SproutKpis;
  /** Same KPIs for the immediately preceding window (period comparison). */
  previous: SproutKpis;
  rates: {
    affiliatePerView: number;
    togglePerView: number;
    searchPerView: number;
    sharePerView: number;
    returningRate: number;
  };
  funnel: Array<{ id: string; label: string; count: number }>;
  byDay: Array<{
    day: string;
    pageViews: number;
    toggles: number;
    affiliateClicks: number;
    searches: number;
  }>;
  pageTypes: IdCount[];
  stages: IdCount[];
  months: IdCount[];
  topics: IdCount[];
  languages: IdCount[];
  returning: IdCount[];
  sources: Array<{ id: string; sessions: number; views: number }>;
  landingPages: Array<{ path: string; sessions: number }>;
  topPages: Array<{ path: string; views: number }>;
  topItems: Array<{ id: string; toggles: number; checks: number }>;
  searchTerms: IdCount[];
  affiliateByMerchant: IdCount[];
  affiliateBySlug: IdCount[];
  sharesByMethod: IdCount[];
  referrers: Array<{ host: string; count: number }>;
  feedbackCount: number;
  source: string;
  note?: string;
};

export type SproutStatsResult =
  | { ok: true; data: SproutStats }
  | { ok: false; reason: string };

const DEFAULT_SPROUT_STATS_URL = "https://sprout.sommeatlas.com/api/stats/summary";
const FETCH_TIMEOUT_MS = 8_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asCount(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

function asText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asRate(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0;
}

function parseKpis(raw: unknown): SproutKpis | null {
  if (!isRecord(raw)) return null;
  const pageViews = asCount(raw.pageViews);
  const sessions = asCount(raw.sessions);
  const affiliateClicks = asCount(raw.affiliateClicks);
  if (pageViews === null || sessions === null || affiliateClicks === null) return null;
  return {
    sessions,
    pageViews,
    affiliateClicks,
    toggles: asCount(raw.toggles) ?? 0,
    checks: asCount(raw.checks) ?? 0,
    searches: asCount(raw.searches) ?? 0,
    shares: asCount(raw.shares) ?? 0,
    dangerViews: asCount(raw.dangerViews) ?? 0,
  };
}

const ZERO_KPIS: SproutKpis = {
  sessions: 0, pageViews: 0, affiliateClicks: 0, toggles: 0,
  checks: 0, searches: 0, shares: 0, dangerViews: 0,
};

function parseIdCounts(raw: unknown): IdCount[] {
  if (!Array.isArray(raw)) return [];
  const out: IdCount[] = [];
  for (const row of raw) {
    if (!isRecord(row)) continue;
    const count = asCount(row.count);
    if (typeof row.id === "string" && row.id && count !== null) {
      out.push({ id: row.id, count });
    }
  }
  return out;
}

/** 応答 JSON を検証して SproutStats にする。形が合わなければ null。
 *  旧API（粒度拡張前）の応答も受理し、新フィールドはゼロ/空で埋める。 */
export function parseSproutStats(raw: unknown): SproutStats | null {
  if (!isRecord(raw)) return null;
  const kpis = parseKpis(raw.kpis);
  const feedbackCount = asCount(raw.feedbackCount);
  if (!kpis || feedbackCount === null) return null;

  const topPages: SproutStats["topPages"] = [];
  if (Array.isArray(raw.topPages)) {
    for (const row of raw.topPages) {
      if (!isRecord(row)) continue;
      const views = asCount(row.views);
      if (typeof row.path === "string" && views !== null) {
        topPages.push({ path: row.path, views });
      }
    }
  }
  const referrers: SproutStats["referrers"] = [];
  if (Array.isArray(raw.referrers)) {
    for (const row of raw.referrers) {
      if (!isRecord(row)) continue;
      const count = asCount(row.count);
      if (typeof row.host === "string" && count !== null) {
        referrers.push({ host: row.host, count });
      }
    }
  }
  const funnel: SproutStats["funnel"] = [];
  if (Array.isArray(raw.funnel)) {
    for (const row of raw.funnel) {
      if (!isRecord(row)) continue;
      const count = asCount(row.count);
      if (typeof row.id === "string" && count !== null) {
        funnel.push({ id: row.id, label: asText(row.label) || row.id, count });
      }
    }
  }
  const byDay: SproutStats["byDay"] = [];
  if (Array.isArray(raw.byDay)) {
    for (const row of raw.byDay) {
      if (!isRecord(row) || typeof row.day !== "string") continue;
      byDay.push({
        day: row.day,
        pageViews: asCount(row.pageViews) ?? 0,
        toggles: asCount(row.toggles) ?? 0,
        affiliateClicks: asCount(row.affiliateClicks) ?? 0,
        searches: asCount(row.searches) ?? 0,
      });
    }
  }
  const sources: SproutStats["sources"] = [];
  if (Array.isArray(raw.sources)) {
    for (const row of raw.sources) {
      if (!isRecord(row) || typeof row.id !== "string") continue;
      sources.push({
        id: row.id,
        sessions: asCount(row.sessions) ?? 0,
        views: asCount(row.views) ?? 0,
      });
    }
  }
  const landingPages: SproutStats["landingPages"] = [];
  if (Array.isArray(raw.landingPages)) {
    for (const row of raw.landingPages) {
      if (!isRecord(row) || typeof row.path !== "string") continue;
      landingPages.push({ path: row.path, sessions: asCount(row.sessions) ?? 0 });
    }
  }
  const topItems: SproutStats["topItems"] = [];
  if (Array.isArray(raw.topItems)) {
    for (const row of raw.topItems) {
      if (!isRecord(row) || typeof row.id !== "string") continue;
      topItems.push({
        id: row.id,
        toggles: asCount(row.toggles) ?? 0,
        checks: asCount(row.checks) ?? 0,
      });
    }
  }
  const rates = isRecord(raw.rates) ? raw.rates : {};

  return {
    project: asText(raw.project),
    range: asText(raw.range),
    generatedAt: asText(raw.generatedAt),
    kpis,
    previous: parseKpis(raw.previous) ?? ZERO_KPIS,
    rates: {
      affiliatePerView: asRate(rates.affiliatePerView),
      togglePerView: asRate(rates.togglePerView),
      searchPerView: asRate(rates.searchPerView),
      sharePerView: asRate(rates.sharePerView),
      returningRate: asRate(rates.returningRate),
    },
    funnel,
    byDay,
    pageTypes: parseIdCounts(raw.pageTypes),
    stages: parseIdCounts(raw.stages),
    months: parseIdCounts(raw.months),
    topics: parseIdCounts(raw.topics),
    languages: parseIdCounts(raw.languages),
    returning: parseIdCounts(raw.returning),
    sources,
    landingPages,
    topPages,
    topItems,
    searchTerms: parseIdCounts(raw.searchTerms),
    affiliateByMerchant: parseIdCounts(raw.affiliateByMerchant),
    affiliateBySlug: parseIdCounts(raw.affiliateBySlug),
    sharesByMethod: parseIdCounts(raw.sharesByMethod),
    referrers,
    feedbackCount,
    source: asText(raw.source),
    note: typeof raw.note === "string" && raw.note ? raw.note : undefined,
  };
}

export async function loadSproutStats(range: "1d" | "7d" | "30d" = "7d"): Promise<SproutStatsResult> {
  const token = process.env.OBSERVATORY_TOKEN?.trim();
  if (!token) {
    return { ok: false, reason: "未接入：OBSERVATORY_TOKEN 未设置" };
  }
  const base = process.env.SPROUT_STATS_URL?.trim() || DEFAULT_SPROUT_STATS_URL;
  let url: URL;
  try {
    url = new URL(base);
  } catch {
    return { ok: false, reason: "未接入：SPROUT_STATS_URL 不是合法 URL" };
  }
  url.searchParams.set("range", range);

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { "x-observatory-token": token },
      cache: "no-store",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch (cause) {
    const timedOut = cause instanceof Error && cause.name === "TimeoutError";
    return {
      ok: false,
      reason: timedOut ? "取数失败：Sprout 接口超时（8 秒）" : "取数失败：无法连接 Sprout 接口",
    };
  }
  if (!response.ok) {
    return { ok: false, reason: `取数失败：Sprout 接口返回 HTTP ${response.status}` };
  }
  let raw: unknown;
  try {
    raw = await response.json();
  } catch {
    return { ok: false, reason: "取数失败：Sprout 接口返回的不是 JSON" };
  }
  const data = parseSproutStats(raw);
  if (!data) {
    return { ok: false, reason: "取数失败：Sprout 接口返回格式不符合约定" };
  }
  return { ok: true, data };
}
