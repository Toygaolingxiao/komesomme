"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { CaretDown } from "@phosphor-icons/react";
import type { AnalyticsEvent } from "@/lib/analytics";
import { track } from "@/lib/analytics";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import {
  AFFILIATE_LINK_REL,
  AFFILIATE_PR_LABEL,
  AFFILIATE_PR_NOTICE,
  amazonFurusatoCategoryUrl,
  amazonSearchUrl,
  furusatoHonpoSearchUrl,
  furusatoLaboSearchUrl,
  furusatoQuery,
  isValueCommerceReferralHref,
  mercariSearchUrl,
  rakutenFurusatoSearchUrl,
  shopQuery,
  yahooShoppingSearchUrl,
} from "@/lib/affiliate";
import { wrapRakutenAffiliateUrl, rakutenSearchUrl } from "@/lib/rakuten/affiliate";
import { riceRakutenKeyword } from "@/lib/rakuten/keyword";
import type { RiceProfileV2 } from "@/types/rice";
import { FOCUS } from "@/components/matrix/shared";
import { isShopLinksEnabled } from "@/lib/affiliate/shopLinksEnabled";
import "@/components/home/sommelier-motion.css";

export type ShopLinks = {
  amazon: string;
  rakuten: string;
  yahoo: string;
  mercari: string;
  satofull: string;
  amazonFurusato: string;
  rakutenFurusato: string;
  furusatoHonpo: string;
  furusatoLabo: string;
  /** VC impression pixel, present only when the Yahoo href is VC-wrapped. */
  yahooImpression?: string;
};

type ShopMode = "retail" | "furusato";

const linkCache = new Map<string, ShopLinks>();

function shopKeyword(rice: RiceProfileV2): string {
  return (
    riceRakutenKeyword(rice) ||
    shopQuery({ prefecture: rice.prefecture, brand: rice.name })
  );
}

function furusatoKeyword(rice: RiceProfileV2): string {
  return (
    rice.furusato_keywords?.[0]?.trim() ||
    furusatoQuery({ prefecture: rice.prefecture, brand: rice.name })
  );
}

function fallbackLinks(rice: RiceProfileV2): ShopLinks {
  const shop = shopKeyword(rice);
  const furusato = furusatoKeyword(rice);
  return {
    amazon: amazonSearchUrl(shop),
    rakuten: wrapRakutenAffiliateUrl(rakutenSearchUrl(shop)),
    yahoo: yahooShoppingSearchUrl(shop),
    mercari: mercariSearchUrl(shop),
    satofull: `https://www.satofull.jp/products/list.php?q=${encodeURIComponent(furusato)}`,
    amazonFurusato: amazonFurusatoCategoryUrl(),
    rakutenFurusato: wrapRakutenAffiliateUrl(rakutenFurusatoSearchUrl(furusato)),
    furusatoHonpo: furusatoHonpoSearchUrl(furusato),
    furusatoLabo: furusatoLaboSearchUrl(furusato),
  };
}

function httpsUrl(value: unknown, fallback: string): string {
  return typeof value === "string" && /^https?:\/\//.test(value) ? value : fallback;
}

/** Shared fetch so rail + detail panel do not hammer `/api/rice/shop-links`. */
export function useShopLinks(rice: RiceProfileV2): ShopLinks {
  const cached = linkCache.get(rice.id);
  const [links, setLinks] = useState<ShopLinks>(() => cached ?? fallbackLinks(rice));

  useEffect(() => {
    const hit = linkCache.get(rice.id);
    // Search fallbacks stay stale if we cache them forever. Refetch until a
    // settled VC referral Yahoo href is in hand.
    if (hit && isValueCommerceReferralHref(hit.yahoo)) {
      setLinks(hit);
      return;
    }
    if (hit) setLinks(hit);

    const next = fallbackLinks(rice);
    if (!hit) setLinks(next);

    const controller = new AbortController();
    fetch(`/api/rice/shop-links?id=${encodeURIComponent(rice.id)}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Partial<ShopLinks> | null) => {
        if (!data) {
          linkCache.set(rice.id, next);
          return;
        }
        const resolved: ShopLinks = {
          amazon: httpsUrl(data.amazon, next.amazon),
          rakuten: httpsUrl(data.rakuten, next.rakuten),
          yahoo: httpsUrl(data.yahoo, next.yahoo),
          mercari: httpsUrl(data.mercari, next.mercari),
          satofull: httpsUrl(data.satofull, next.satofull),
          amazonFurusato: httpsUrl(data.amazonFurusato, next.amazonFurusato),
          rakutenFurusato: httpsUrl(data.rakutenFurusato, next.rakutenFurusato),
          furusatoHonpo: httpsUrl(data.furusatoHonpo, next.furusatoHonpo),
          furusatoLabo: httpsUrl(data.furusatoLabo, next.furusatoLabo),
          yahooImpression:
            typeof data.yahooImpression === "string"
              ? data.yahooImpression
              : undefined,
        };
        linkCache.set(rice.id, resolved);
        setLinks(resolved);
      })
      .catch(() => {
        linkCache.set(rice.id, next);
      });

    return () => controller.abort();
  // Catalog rows are keyed by id; parent may pass a new object each render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rice.id]);

  return links;
}

function PlatformButton({
  href,
  label,
  event,
  tone,
  compact,
}: {
  href: string;
  label: string;
  event: AnalyticsEvent;
  tone: MallTone;
  compact?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel={AFFILIATE_LINK_REL}
      className={`block w-full no-underline ${FOCUS}`}
      onClick={() => track(event, { label })}
    >
      {/* Fill lives on a span: :visited on <a> strips background-color (history privacy). */}
      <span
        className={`relative inline-flex w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--km-border)] bg-[var(--km-surface)] text-center font-medium text-[var(--km-ink)] transition hover:bg-[var(--km-surface-warm)] ${
          compact ? "min-h-10 px-2 py-2 text-[12px]" : "min-h-11 px-3 py-2.5 text-[13px]"
        }`}
      >
        <span aria-hidden className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: tone.bar }} />
        {label}
      </span>
    </a>
  );
}

/** Browser-style tags: selected tab shares the panel face below. */
function ModeTabs({
  mode,
  onChange,
}: {
  mode: ShopMode;
  onChange: (next: ShopMode) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="購入の種類"
      className="grid grid-cols-2 gap-1 text-[12px]"
    >
      {(
        [
          ["retail", "通販"],
          ["furusato", "ふるさと納税"],
        ] as const
      ).map(([id, label]) => {
        const selected = mode === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={`relative py-2.5 text-center font-medium tracking-wide transition ${FOCUS} ${
              selected
                ? "z-10 -mb-px rounded-t-lg border border-b-0 border-[var(--km-border)] bg-[var(--km-surface-warm)] text-[var(--km-ink)]"
                : "rounded-t-lg border border-transparent bg-[var(--km-bg-soft)]/55 text-[var(--km-muted)] hover:bg-[var(--km-bg-soft)] hover:text-[var(--km-ink)]"
            }`}
            onClick={() => {
              onChange(id);
              track("shop_mode_toggle", { mode: id });
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

function ShopModePanel({
  mode,
  tabs,
  mallGrid,
  className = "",
}: {
  mode: ShopMode;
  tabs: ReactNode;
  mallGrid: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {tabs}
      <div
        className={`border border-[var(--km-border)] bg-[var(--km-surface-warm)] px-3 pb-3 pt-3 ${
          mode === "retail" ? "rounded-b-xl rounded-tr-xl" : "rounded-b-xl rounded-tl-xl"
        }`}
      >
        {mallGrid}
      </div>
    </div>
  );
}

type ShopLinksStripProps = {
  rice: RiceProfileV2;
  /** Compact rail / lead; full uses larger tap targets. */
  variant?: "compact" | "full";
  /**
   * `always` — show mall links immediately.
   * `disclosure` — Sommelier-first: one quiet CTA, expand on demand (home).
   */
  expandMode?: "always" | "disclosure";
  /** Heading above the buttons (always-open surfaces). */
  title?: string;
  /**
   * `pr` (default) — near-CTA PR notice above the link block
   * (ステマ規制 review 2026-12-24; see docs/15).
   * `full` — PR notice plus the footer disclosure block under the strip.
   * `none` — only when the same view already shows the PR notice
   * immediately above this strip.
   */
  disclosure?: "none" | "pr" | "full";
  className?: string;
};

/**
 * Soft versions of each mall's official hue (not invented colors).
 * Inline colors — Tailwind arbitrary / custom class fills have missed JIT on this strip.
 */
type MallTone = { bar: string };

const MALL_TONES = {
  amazon: { bar: "#e8c84a" },
  rakuten: { bar: "#bf0000" },
  yahoo: { bar: "#ff0033" },
  /** Mercari red family — thin bar on cream buttons. */
  mercari: { bar: "#e04552" },
  satofull: { bar: "#3a6b56" },
  honpo: { bar: "#a2482f" },
  labo: { bar: "#2f6db3" },
} as const satisfies Record<string, MallTone>;

/** Near-CTA PR notice: readable size/contrast, above the links (docs/15). */
function PrNotice({ className = "" }: { className?: string }) {
  return (
    <p
      data-affiliate-pr-notice
      className={`text-[12px] leading-snug text-[var(--km-brown)] ${className}`}
    >
      <span className="font-semibold">{AFFILIATE_PR_LABEL}</span>
      <span aria-hidden>｜</span>
      {AFFILIATE_PR_NOTICE}
    </p>
  );
}

/**
 * Mall CTAs + optional affiliate disclosure.
 * Retail is Amazon → 楽天 → Yahoo → メルカリ (2026-11-06: Amazon leads —
 * food carries the top mall commission rate; same links, same weight).
 * Furusato is Amazon / 楽天 / ふるさと本舗 / ふるラボ (2026-11-10: Yahoo!ふるさと
 * removed — donations are outside Yahoo's affiliate scope, so the slot went to
 * ValueCommerce portals that pay. 2026-11-13: さとふる removed — its
 * ValueCommerce partnership was declined, so the entry earned nothing; the
 * shelf only carries channels that pay. The satofull link plumbing stays in
 * lib/affiliate.ts in case a re-application is approved. Same day: Amazon
 * added — ふるさと納税 donations earn the Associates standard rate, and the
 * entry links to the storefront's rice category page because the in-store
 * keyword-search URL format is unverified).
 * Compact retail is 2×2 so the home rail does not clip the fourth mall.
 */
export function ShopLinksStrip({
  rice,
  variant = "full",
  expandMode = "always",
  title = "お店で探す",
  disclosure,
  className = "",
}: ShopLinksStripProps) {
  const enabled = isShopLinksEnabled();
  const links = useShopLinks(rice);
  const compact = variant === "compact";
  const mode = disclosure ?? "pr";
  const panelId = useId();
  const [open, setOpen] = useState(expandMode === "always");
  const [shopMode, setShopMode] = useState<ShopMode>("retail");

  useEffect(() => {
    setOpen(expandMode === "always");
    // Furusato features link to brand pages with ?shop=furusato — a reader
    // arriving from that context should land on the donation tab, not retail.
    const wantsFurusato =
      expandMode === "always" &&
      variant === "full" &&
      new URLSearchParams(window.location.search).get("shop") === "furusato";
    setShopMode(wantsFurusato ? "furusato" : "retail");
  }, [rice.id, expandMode, variant]);

  if (!enabled) return null;

  // Pre-debut rice is not in general circulation: no shop links, show
  // the debut note instead (registry market_status, 2026-12-26).
  if (rice.market_status === "pre_debut") {
    return (
      <div className={`mt-2 ${className}`}>
        <p className="text-[13px] leading-[1.9] text-[var(--km-muted)]">
          {rice.market_note ??
            "正式デビュー前の銘柄です。一般販売はこれからです。"}
        </p>
      </div>
    );
  }

  const short = compact || expandMode === "disclosure";

  // Home rail is tight: a 4-high stack clips メルカリ. Compact retail uses 2×2.
  const retailGrid = compact
    ? "mt-1 grid grid-cols-2 gap-1.5"
    : "mt-2 flex flex-col gap-2";
  const furusatoGrid = `flex flex-col gap-2 ${compact ? "mt-1" : "mt-2"}`;

  const mallGrid = (
    <>
    <div className={shopMode === "retail" ? retailGrid : furusatoGrid}>
      {shopMode === "retail" ? (
        <>
          <PlatformButton
            href={links.amazon}
            label={short ? "Amazon" : "Amazonで探す"}
            event="amazon_click"
            tone={MALL_TONES.amazon}
            compact={compact}
          />
          <PlatformButton
            href={links.rakuten}
            label={short ? "楽天市場" : "楽天市場で探す"}
            event="rakuten_click"
            tone={MALL_TONES.rakuten}
            compact={compact}
          />
          <PlatformButton
            href={links.yahoo}
            label={short ? "Yahoo!" : "Yahoo!で探す"}
            event="yahoo_click"
            tone={MALL_TONES.yahoo}
            compact={compact}
          />
          <PlatformButton
            href={links.mercari}
            label={short ? "メルカリ" : "メルカリで探す"}
            event="mercari_click"
            tone={MALL_TONES.mercari}
            compact={compact}
          />
        </>
      ) : (
        <>
          <PlatformButton
            href={links.amazonFurusato}
            label={short ? "Amazon" : "Amazonでふるさと納税"}
            event="amazon_furusato_click"
            tone={MALL_TONES.amazon}
            compact={compact}
          />
          <PlatformButton
            href={links.rakutenFurusato}
            label={short ? "楽天ふるさと" : "楽天でふるさと納税"}
            event="rakuten_furusato_click"
            tone={MALL_TONES.rakuten}
            compact={compact}
          />
          <PlatformButton
            href={links.furusatoHonpo}
            label={short ? "ふるさと本舗" : "ふるさと本舗で探す"}
            event="furusato_honpo_click"
            tone={MALL_TONES.honpo}
            compact={compact}
          />
          <PlatformButton
            href={links.furusatoLabo}
            label={short ? "ふるラボ" : "ふるラボで探す"}
            event="furusato_labo_click"
            tone={MALL_TONES.labo}
            compact={compact}
          />
        </>
      )}
    </div>
    {shopMode === "retail" && links.yahooImpression ? (
      // VC MyLink guideline: the 1×1 impression pixel must accompany the link.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={links.yahooImpression}
        width={1}
        height={1}
        alt=""
        aria-hidden="true"
        className="h-px w-px opacity-0"
      />
    ) : null}
    </>
  );

  const tabs = (
    <ModeTabs mode={shopMode} onChange={setShopMode} />
  );

  if (expandMode === "disclosure") {
    return (
      <div
        className={className}
        data-shop-strip="disclosure"
        data-shop-expanded={open ? "true" : "false"}
        data-shop-mode={shopMode}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            setOpen((prev) => {
              const next = !prev;
              track("shop_disclosure_toggle", { id: rice.id, open: next });
              return next;
            });
          }}
          className={`flex w-full items-center justify-between gap-3 rounded-2xl px-1 py-2 text-left transition hover:bg-[var(--km-surface-warm)]/40 ${FOCUS}`}
        >
          <span className="min-w-0">
            <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-serif text-[15px] font-semibold tracking-tight text-[var(--km-ink)]">
                お店で探す
              </span>
            </span>
            <span className="mt-0.5 block text-[12px] leading-snug text-[var(--km-muted)]">
              {open ? "とじる" : `${rice.name}を探す`}
            </span>
            {mode !== "none" ? <PrNotice className="mt-1" /> : null}
          </span>
          <CaretDown
            size={16}
            weight="bold"
            className={`shrink-0 text-[var(--km-brown)] transition duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open ? (
          <div id={panelId} className="km-shop-panel mt-2">
            <ShopModePanel mode={shopMode} tabs={tabs} mallGrid={mallGrid} />
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className={className} data-shop-strip="brand" data-shop-mode={shopMode}>
      {title ? (
        <div>
          <p
            className={
              compact
                ? "text-[12px] tracking-[0.06em] text-[var(--km-muted)]"
                : "font-serif text-[13px] font-semibold text-[var(--km-ink)]"
            }
          >
            {title}
          </p>
        </div>
      ) : null}

      {mode !== "none" ? (
        <PrNotice className={title ? "mt-1" : ""} />
      ) : null}

      <ShopModePanel
        mode={shopMode}
        tabs={tabs}
        mallGrid={mallGrid}
        className={compact ? "mt-2" : "mt-3"}
      />

      {mode === "full" ? <AffiliateDisclosure className="mt-4" /> : null}
    </div>
  );
}
