import type { Metadata } from "next";
import Link from "next/link";
import { TransitionLink } from "@/components/editorial/TransitionLink";
import { artViewTransitionName } from "@/lib/editorial/artTransition";
import { BowlMark, SteamMark } from "@/components/brand/EditorialMarks";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { PageMasthead } from "@/components/editorial/PageMasthead";
import { SiteHeader } from "@/components/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_COLUMN } from "@/components/siteChrome";
import { FOCUS } from "@/components/matrix/shared";
import { EDITORIAL_COLLECTIONS } from "@/data/editorial/collections";
import { PAIRING_PAGES } from "@/data/editorial/pairings";
import { collectionArtSrc, mastheadArtSrc, pairingArtSrc, resolveBrandArt } from "@/lib/editorial/art";
import { allResolvedPairings, type ResolvedPairing } from "@/lib/editorial/pairings";
import { breadcrumbListLd, itemListLd } from "@/lib/seo/jsonLd";
import { isDiagnosisEnabled } from "@/lib/diagnosis/enabled";
import { DIAGNOSIS_COPY } from "@/lib/diagnosis/questions";

export const metadata: Metadata = {
  title: "料理で選ぶ米｜甘み・粒感の比較表",
  description:
    "カレー、刺身、弁当、鍋、寿司など、献立から米を選ぶページです。当サイトの評価と味の位置で並べています。",
  alternates: { canonical: "/pair" },
  openGraph: {
    url: "/pair?card=v2",
    type: "website",
    locale: "ja_JP",
    title: "料理で選ぶ米｜甘み・粒感の比較表",
    description: "カレー、刺身、弁当、鍋、寿司など、献立から米を選ぶページです。当サイトの評価と味の位置で並べています。",
    images: [{ url: "/brand-art/pages/og-cards-v2/pair.jpg", width: 1200, height: 630, alt: "KomeSomme 料理で選ぶ", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: "料理で選ぶ米｜甘み・粒感の比較表",
    description: "カレー、刺身、弁当、鍋、寿司など、献立から米を選ぶページです。当サイトの評価と味の位置で並べています。",
    images: [{ url: "/brand-art/pages/og-cards-v2/pair.jpg", width: 1200, height: 630, alt: "KomeSomme 料理で選ぶ", type: "image/jpeg" as const }],
  },
};

const TRAIL = [
  { name: "トップ", path: "/" },
  { name: "料理で選ぶ", path: "/pair" },
];

function artFor(resolved: ResolvedPairing): string | null {
  const { page, top } = resolved;
  const dedicated = pairingArtSrc(page.artFile);
  if (dedicated) return dedicated;
  if (page.collectionSlug) {
    const collection = EDITORIAL_COLLECTIONS.find((row) => row.slug === page.collectionSlug);
    const src = collectionArtSrc(collection?.artFile ?? null);
    if (src) return src;
  }
  const lead = top[0];
  if (lead) return resolveBrandArt(lead.id, lead.region, lead.prefecture)?.src ?? null;
  return mastheadArtSrc();
}

export default function PairIndexPage() {
  const pages = allResolvedPairings();
  const [first, ...rest] = pages;
  const firstArt = first ? artFor(first) : null;

  return (
    <main className="min-h-[100dvh] w-full min-w-0 text-[var(--km-ink)]">
      <JsonLd
        data={[
          breadcrumbListLd(TRAIL),
          itemListLd({
            name: "料理で選ぶ",
            items: pages.map((row) => ({
              name: `${row.page.dishLabel}に合う米`,
              path: `/pair/${row.page.slug}`,
            })),
          }),
        ]}
      />
      <SiteHeader active="pair" />
      <PageMasthead
        crumbs={TRAIL}
        mark={<SteamMark className="h-8 w-8" />}
        title="料理で選ぶ"
        lede="今夜の献立から、甘みと粒感の近い銘柄を並べています。値段の並びではなく、味の位置で選ぶページです。"
        art={null}
      />

      {isDiagnosisEnabled() ? (
        <p className={`${SITE_COLUMN} pt-6 text-[13.5px] text-[var(--km-muted)]`}>
          {DIAGNOSIS_COPY.entryLead} — {DIAGNOSIS_COPY.entryNote}。{" "}
          <Link
            href="/shindan"
            className={`font-medium text-[var(--km-brown)] underline-offset-2 hover:underline ${FOCUS}`}
          >
            {DIAGNOSIS_COPY.startButton}
          </Link>
        </p>
      ) : null}

      <div className={`${SITE_COLUMN} pb-20`}>
        {first ? (
          <TransitionLink
            href={`/pair/${first.page.slug}`}
            className={`group mt-10 block overflow-hidden border border-[var(--km-border)] transition-colors duration-150 ease-out hover:border-[var(--km-brown)]/35 active:scale-[0.995] ${FOCUS}`}
          >
            {firstArt ? (
              <EditorialArt
                src={firstArt}
                alt={first.page.dishLabel}
                className="aspect-[16/9] w-full"
                sizes="(min-width: 768px) 1100px, 100vw"
                quality={92}
                priority
                objectPosition="50% 42%"
                transitionName={artViewTransitionName("pair", first.page.slug)}
              />
            ) : (
              <div
                aria-hidden
                className="flex aspect-[16/9] items-end bg-[var(--km-surface-warm)] px-4 pb-3"
              >
                <BowlMark className="h-10 w-10 opacity-80" />
              </div>
            )}
            <span className="block bg-[var(--km-surface-warm)]/50 px-4 py-4 sm:px-5">
              <span className="text-[12px] text-[var(--km-muted)]">いちばん上の献立</span>
              <span className="mt-1 block font-serif text-[1.45rem] font-semibold tracking-tight text-[var(--km-ink)] group-hover:text-[var(--km-brown)] sm:text-[1.6rem]">
                {first.page.dishLabel}に合う米
              </span>
              <span className="mt-2 block max-w-2xl text-[13px] leading-relaxed text-[var(--km-ink-soft)]">
                {first.page.dek}
              </span>
            </span>
          </TransitionLink>
        ) : null}

        {rest.length > 0 ? (
          <ul className="mt-10 grid gap-x-8 gap-y-0 sm:grid-cols-2">
            {rest.map((resolved) => {
              const art = artFor(resolved);
              return (
                <li key={resolved.page.slug} className="border-t border-[var(--km-border)]">
                  <TransitionLink
                    href={`/pair/${resolved.page.slug}`}
                    className={`group grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3.5 py-4 sm:grid-cols-[6.25rem_minmax(0,1fr)] sm:gap-4 ${FOCUS}`}
                  >
                    {art ? (
                      <EditorialArt
                        src={art}
                        alt={resolved.page.dishLabel}
                        className="aspect-[5/4] w-full"
                        sizes="6.25rem"
                        quality={84}
                        objectPosition="50% 42%"
                        transitionName={artViewTransitionName("pair", resolved.page.slug)}
                      />
                    ) : (
                      <div
                        aria-hidden
                        className="flex aspect-[5/4] w-full items-center justify-center bg-[var(--km-surface-warm)]"
                      >
                        <BowlMark className="h-8 w-8 opacity-70" />
                      </div>
                    )}
                    <span className="min-w-0">
                      <span className="font-serif text-[1.15rem] font-semibold text-[var(--km-ink)] group-hover:text-[var(--km-brown)]">
                        {resolved.page.dishLabel}に合う米
                      </span>
                      <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-[var(--km-ink-soft)]">
                        {resolved.page.dek}
                      </span>
                    </span>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        ) : null}

        {PAIRING_PAGES.length !== pages.length ? (
          <p className="mt-6 text-[12px] text-[var(--km-muted)]">
            一部の料理は候補が揃い次第公開します。
          </p>
        ) : null}
      </div>

      <SiteFooter />
    </main>
  );
}
