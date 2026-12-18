import { createAdminClient } from "@/lib/supabase/admin";
import {
  mergeYahooAffiliateSheet,
  parseYahooShoppingShortLink,
  type YahooAffiliateDbRow,
  type YahooAffiliateSheetRow,
} from "@/lib/affiliate/yahooShortLinks";
import { riceProfiles } from "@/data/rice/catalog";
import type { RiceProfileV2 } from "@/types/rice";
import type { YahooShoppingAffiliateLinkRow } from "@/types/database";

const CACHE_MS = 45_000;

type PromoCache = {
  expires: number;
  byBrand: Map<string, string>;
};

let cache: PromoCache | null = null;

const TABLE = "yahoo_shopping_affiliate_links";

type SavedPromo = Pick<YahooShoppingAffiliateLinkRow, "promo_url" | "recorded_at" | "no_products">;

function yahooLinks() {
  return createAdminClient().from(TABLE);
}

export function invalidateYahooPromoCache() {
  cache = null;
}

/** True only when the table itself is missing — not when a column is missing. */
function isMissingTable(message: string): boolean {
  const table = TABLE;
  if (new RegExp(`column\\s+.*${table}`, "i").test(message)) return false;
  return (
    new RegExp(`could not find the table [^]*${table}`, "i").test(message) ||
    new RegExp(`relation ["']?public\\.${table}["']? does not exist`, "i").test(message) ||
    new RegExp(`relation ["']?${table}["']? does not exist`, "i").test(message)
  );
}

function toSheetRow(
  rice: RiceProfileV2,
  saved: SavedPromo | null,
): YahooAffiliateSheetRow {
  const promoUrl = saved?.promo_url ? parseYahooShoppingShortLink(saved.promo_url) ?? null : null;
  return {
    brandId: rice.id,
    name: rice.name,
    prefecture: rice.prefecture,
    region: rice.region,
    searchKeyword: rice.name.trim(),
    promoUrl,
    noProducts: Boolean(saved?.no_products) && !promoUrl,
    recordedAt: promoUrl ? saved?.recorded_at ?? null : null,
  };
}

function sortedCatalog() {
  return riceProfiles
    .map((rice) => ({
      id: rice.id,
      name: rice.name,
      prefecture: rice.prefecture,
      region: rice.region,
      searchKeyword: rice.name.trim(),
    }))
    .sort(
      (a, b) => a.region.localeCompare(b.region, "ja") || a.name.localeCompare(b.name, "ja"),
    );
}

async function lookupPromoUrl(brandId: string): Promise<string | undefined> {
  const map = await loadPromoMap();
  const cached = map.get(brandId);
  if (cached) return cached;

  // Map cache can miss a row filled seconds ago. One-row read so the shop CTA
  // prefers the new short link without waiting for CACHE_MS.
  try {
    const { data, error } = await yahooLinks()
      .select("promo_url")
      .eq("brand_id", brandId)
      .maybeSingle();
    if (error) {
      if (!isMissingTable(error.message)) {
        console.error(`yahoo shopping promo lookup:`, error.message);
      }
      return undefined;
    }
    const url = parseYahooShoppingShortLink(
      ((data as { promo_url?: string | null } | null)?.promo_url ?? ""),
    );
    if (url) {
      map.set(brandId, url);
      return url;
    }
  } catch (cause) {
    console.error(`yahoo shopping promo lookup:`, cause);
  }
  return undefined;
}

async function loadPromoMap(): Promise<Map<string, string>> {
  const hit = cache;
  if (hit && hit.expires > Date.now()) return hit.byBrand;

  const byBrand = new Map<string, string>();
  try {
    const { data, error } = await yahooLinks()
      .select("brand_id, promo_url")
      .not("promo_url", "is", null);

    if (error) {
      if (!isMissingTable(error.message)) {
        console.error(`yahoo shopping promo lookup:`, error.message);
      }
    } else {
      const rows = (data ?? []) as Array<Pick<YahooShoppingAffiliateLinkRow, "brand_id" | "promo_url">>;
      for (const row of rows) {
        const url = parseYahooShoppingShortLink(row.promo_url ?? "");
        if (url) byBrand.set(row.brand_id, url);
      }
    }
  } catch (cause) {
    console.error(`yahoo shopping promo lookup:`, cause);
  }

  cache = { expires: Date.now() + CACHE_MS, byBrand };
  return byBrand;
}

async function probeTable(): Promise<boolean> {
  try {
    const { error } = await yahooLinks().select("brand_id").limit(1);
    if (error) return !isMissingTable(error.message);
    return true;
  } catch {
    return false;
  }
}

async function fetchAffiliateRows(): Promise<YahooAffiliateDbRow[]> {
  const attempts = [
    "brand_id, name, prefecture, region, search_keyword, promo_url, no_products, recorded_at",
    "brand_id, name, prefecture, region, promo_url, no_products, recorded_at",
    "brand_id, name, prefecture, region, promo_url, recorded_at",
  ];
  try {
    let lastMessage = "";
    for (const columns of attempts) {
      const { data, error } = await yahooLinks().select(columns);
      if (!error) return (data ?? []) as YahooAffiliateDbRow[];
      lastMessage = error.message;
      if (isMissingTable(error.message)) return [];
    }
    throw new Error(lastMessage || `yahoo shopping affiliate select failed`);
  } catch (cause) {
    if (cause instanceof Error && isMissingTable(cause.message)) return [];
    throw cause;
  }
}

async function loadAffiliateSheet(): Promise<{
  rows: YahooAffiliateSheetRow[];
  tableReady: boolean;
}> {
  const tableReady = await probeTable();
  const dbRows = tableReady ? await fetchAffiliateRows() : [];
  return { rows: mergeYahooAffiliateSheet(sortedCatalog(), dbRows), tableReady };
}

export type YahooAffiliateSavePatch = {
  promoUrl?: string;
  noProducts?: boolean;
};

async function saveAffiliateRow(
  brandId: string,
  patch: YahooAffiliateSavePatch,
): Promise<YahooAffiliateSheetRow> {
  const rice = riceProfiles.find((item) => item.id === brandId);
  if (!rice) {
    throw new Error("unknown brand");
  }

  let promoUrl: string | null | undefined;
  if (patch.promoUrl !== undefined) {
    const trimmed = patch.promoUrl.trim();
    promoUrl = trimmed ? parseYahooShoppingShortLink(trimmed) : null;
    if (trimmed && !promoUrl) {
      throw new Error("invalid promo url");
    }
  }

  const existing = await yahooLinks()
    .select("promo_url, no_products, recorded_at")
    .eq("brand_id", brandId)
    .maybeSingle();
  const current = (existing.data ?? null) as SavedPromo | null;

  const nextPromo =
    promoUrl !== undefined
      ? promoUrl
      : current?.promo_url
        ? parseYahooShoppingShortLink(current.promo_url) ?? null
        : null;

  let nextNoProducts =
    patch.noProducts !== undefined ? patch.noProducts : Boolean(current?.no_products);

  // A real short link wins over the "no products" flag.
  if (nextPromo) nextNoProducts = false;
  // Marking no-products clears any leftover short link.
  if (nextNoProducts) promoUrl = null;

  const payload: Record<string, unknown> = {
    brand_id: rice.id,
    name: rice.name,
    prefecture: rice.prefecture,
    region: rice.region,
    search_keyword: rice.name.trim(),
    promo_url: nextNoProducts ? null : nextPromo,
    no_products: nextNoProducts,
  };

  // defaultToNull must stay false — otherwise omitted columns (e.g. sync) wipe promo_url.
  const upsertOpts = { onConflict: "brand_id", defaultToNull: false } as const;
  const links = yahooLinks();

  let { data, error } = await links
    .upsert(payload as never, upsertOpts)
    .select("promo_url, recorded_at, no_products")
    .single();

  if (error && /no_products/i.test(error.message)) {
    if (patch.noProducts !== undefined) {
      throw new Error("column missing");
    }
    const withoutFlag = { ...payload };
    delete withoutFlag.no_products;
    ({ data, error } = await links
      .upsert(withoutFlag as never, upsertOpts)
      .select("promo_url, recorded_at")
      .single());
  }

  if (error && /search_keyword/i.test(error.message)) {
    const slim = {
      brand_id: rice.id,
      name: rice.name,
      prefecture: rice.prefecture,
      region: rice.region,
      promo_url: nextNoProducts ? null : nextPromo,
      no_products: nextNoProducts,
    };
    ({ data, error } = await links
      .upsert(slim as never, upsertOpts)
      .select("promo_url, recorded_at, no_products")
      .single());
  }

  if (error) {
    throw new Error(isMissingTable(error.message) ? "table missing" : error.message);
  }

  invalidateYahooPromoCache();
  return toSheetRow(rice, data as SavedPromo | null);
}

async function syncAffiliateBrandRows(): Promise<{
  upserted: number;
  filled: number;
  noProducts: number;
}> {
  const rows = riceProfiles.map((rice) => ({
    brand_id: rice.id,
    name: rice.name,
    prefecture: rice.prefecture,
    region: rice.region,
    search_keyword: rice.name.trim(),
  }));

  const supabaseLinks = yahooLinks();
  const chunk = 80;
  let payload: unknown[] = rows;
  for (let i = 0; i < payload.length; i += chunk) {
    const { error } = await supabaseLinks.upsert(payload.slice(i, i + chunk) as never, {
      onConflict: "brand_id",
      defaultToNull: false,
    });
    if (error) {
      const missingKeyword = /search_keyword/i.test(error.message);
      if (missingKeyword && payload === rows) {
        payload = rows.map(({ search_keyword: _ignored, ...rest }) => rest);
        i = -chunk;
        continue;
      }
      throw new Error(isMissingTable(error.message) ? "table missing" : error.message);
    }
  }

  const filled = await yahooLinks()
    .select("brand_id", { count: "exact", head: true })
    .not("promo_url", "is", null);
  if (filled.error) throw new Error(filled.error.message);

  let noProductsCount = 0;
  const noProducts = await yahooLinks()
    .select("brand_id", { count: "exact", head: true })
    .eq("no_products", true);
  if (!noProducts.error) noProductsCount = noProducts.count ?? 0;

  invalidateYahooPromoCache();
  return {
    upserted: rows.length,
    filled: filled.count ?? 0,
    noProducts: noProductsCount,
  };
}

export async function lookupYahooPromoUrl(brandId: string): Promise<string | undefined> {
  return lookupPromoUrl(brandId);
}

export async function loadYahooPromoMap(): Promise<Map<string, string>> {
  return loadPromoMap();
}

export async function probeYahooAffiliateTable(): Promise<boolean> {
  return probeTable();
}

export async function loadYahooAffiliateSheet(): Promise<{
  rows: YahooAffiliateSheetRow[];
  tableReady: boolean;
}> {
  return loadAffiliateSheet();
}

export async function saveYahooAffiliateRow(
  brandId: string,
  patch: YahooAffiliateSavePatch,
): Promise<YahooAffiliateSheetRow> {
  return saveAffiliateRow(brandId, patch);
}

/** @deprecated Prefer saveYahooAffiliateRow. */
export async function saveYahooPromoUrl(
  brandId: string,
  rawUrl: string,
): Promise<YahooAffiliateSheetRow> {
  return saveYahooAffiliateRow(brandId, { promoUrl: rawUrl });
}

export async function syncYahooAffiliateBrandRows(): Promise<{
  upserted: number;
  filled: number;
  noProducts: number;
}> {
  return syncAffiliateBrandRows();
}
