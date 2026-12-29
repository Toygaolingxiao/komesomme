import type { Metadata } from "next";
import { DiscoverChrome } from "@/components/editorial/DiscoverChrome";
import { ReadingIndex } from "@/components/editorial/ReadingIndex";
import { EditorialArtPreloads } from "@/components/editorial/EditorialArtPreloads";
import { PageMasthead } from "@/components/editorial/PageMasthead";
import { CalendarMark } from "@/components/brand/EditorialMarks";
import { TodaysBowl } from "@/components/editorial/TodaysBowl";
import { DiscoverPairTeaser } from "@/components/pair/DiscoverPairTeaser";
import { DiscoverPrefectureTeaser } from "@/components/editorial/DiscoverPrefectureTeaser";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { encyclopediaManifest } from "@/data/rice/encyclopedia/load";
import { PAIRING_PAGES } from "@/data/editorial/pairings";
import { allCollections } from "@/lib/editorial/collections";
import { allStories, pickStories } from "@/lib/editorial/stories";
import { pickTodaysBowl } from "@/lib/editorial/todaysBowl";
import { breadcrumbListLd, itemListLd } from "@/lib/seo/jsonLd";

const TRAIL = [
  { name: "トップ", path: "/" },
  { name: "ピックアップ", path: "/discover" },
];

/** Tokyo calendar bowl + featured months. Refresh often enough to cross midnight. */
export const revalidate = 600;

const DISCOVER_DESCRIPTION =
  "旬の食べ方、新しい品種、米の買い方を読む侍米師のピックアップ。日替わりのきょうの三銘柄も載せています。";

export const metadata: Metadata = {
  title: "ピックアップ",
  description: DISCOVER_DESCRIPTION,
  alternates: { canonical: "/discover" },
  openGraph: {
    url: "/discover?card=v2",
    locale: "ja_JP",
    title: "ピックアップ",
    description: DISCOVER_DESCRIPTION,
    type: "website",
    images: [{ url: "/brand-art/pages/og-cards-v2/discover.jpg", width: 1200, height: 630, alt: "KomeSomme ピックアップ", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ピックアップ",
    description: DISCOVER_DESCRIPTION,
    images: [{ url: "/brand-art/pages/og-cards-v2/discover.jpg", width: 1200, height: 630, alt: "KomeSomme ピックアップ", type: "image/jpeg" as const }],
  },
};

export default function DiscoverPage() {
  const entries = encyclopediaManifest();
  const knownIds = new Set(entries.map((row) => row.id));
  const bowl = pickTodaysBowl(entries);
  const stories = allStories(allCollections(knownIds));
  const preloadHrefs = pickStories(stories, 1).flatMap((s) => (s.art ? [s.art] : []));

  return (
    <main className="min-h-[100dvh] w-full min-w-0 text-[var(--km-ink)]">
      <JsonLd data={breadcrumbListLd(TRAIL)} />
      <JsonLd
        data={itemListLd({
          name: "読みもの",
          items: stories.map((row) => ({ name: row.title, path: row.href })),
        })}
      />
      {PAIRING_PAGES.length > 0 ? (
        <JsonLd
          data={itemListLd({
            name: "料理で選ぶ",
            items: PAIRING_PAGES.map((row) => ({
              name: `${row.dishLabel}に合う米`,
              path: `/pair/${row.slug}`,
            })),
          })}
        />
      ) : null}
      <EditorialArtPreloads hrefs={preloadHrefs} />
      <DiscoverChrome />
      <PageMasthead
        crumbs={TRAIL}
        mark={<CalendarMark className="h-8 w-8" />}
        title="ピックアップ"
        lede="旬と食卓の読みもの、日替わりのきょうの銘柄を集めています。"
        art={null}
      />

      <div className="pb-16 sm:pb-20">
        <div className="mt-10">
          <ReadingIndex stories={stories} />
        </div>

        <div className="mt-16 border-t border-[var(--km-border)] pt-12">
          <TodaysBowl items={bowl} />
        </div>

        <DiscoverPairTeaser />

        <DiscoverPrefectureTeaser />
      </div>

      <SiteFooter />
    </main>
  );
}
