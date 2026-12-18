/**
 * Sprout（sprout.sommeatlas.com）の集計を somme 矩陣パネル用に取得する。
 * サーバー専用: OBSERVATORY_TOKEN はブラウザに渡さない。
 * 未設定・失敗時は理由付きで返し、呼び出し側は「未接入/取数失败」を表示する（数字は作らない）。
 */

export type SproutStats = {
  project: string;
  range: string;
  generatedAt: string;
  kpis: {
    pageViews: number;
    sessions: number;
    affiliateClicks: number;
  };
  topPages: Array<{ path: string; views: number }>;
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

/** 応答 JSON を検証して SproutStats にする。形が合わなければ null。 */
export function parseSproutStats(raw: unknown): SproutStats | null {
  if (!isRecord(raw) || !isRecord(raw.kpis)) return null;
  const pageViews = asCount(raw.kpis.pageViews);
  const sessions = asCount(raw.kpis.sessions);
  const affiliateClicks = asCount(raw.kpis.affiliateClicks);
  const feedbackCount = asCount(raw.feedbackCount);
  if (pageViews === null || sessions === null || affiliateClicks === null) return null;
  if (feedbackCount === null) return null;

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

  return {
    project: asText(raw.project),
    range: asText(raw.range),
    generatedAt: asText(raw.generatedAt),
    kpis: { pageViews, sessions, affiliateClicks },
    topPages,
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
