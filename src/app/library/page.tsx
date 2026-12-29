import type { Metadata } from "next";
import { BowlMark } from "@/components/brand/EditorialMarks";
import { LibraryBrowser } from "@/components/library/LibraryBrowser";
import { LibraryChrome } from "@/components/library/LibraryChrome";
import { EditorialArtPreloads } from "@/components/editorial/EditorialArtPreloads";
import { PageMasthead } from "@/components/editorial/PageMasthead";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { PAGE_TITLE, SITE_COLUMN } from "@/components/siteChrome";
import { encyclopediaManifest } from "@/data/rice/encyclopedia/load";
import { mastheadArtSrc } from "@/lib/editorial/art";
import { artThumbSrc } from "@/lib/editorial/artThumb";
import { breadcrumbListLd, itemListLd } from "@/lib/seo/jsonLd";

const TRAIL = [
  { name: "トップ", path: "/" },
  { name: "ライブラリ", path: "/library" },
];

export function generateMetadata(): Metadata {
  const count = encyclopediaManifest().length;
  const description =
    count > 0
      ? `日本のブランド米、約${count}銘柄。甘みや粒の立ち方、合いそうな料理、産地と炊き方をご案内します。`
      : "日本のブランド米の味わい、合いそうな料理、産地と炊き方をご案内します。";

  return {
    title: "銘柄ライブラリ",
    description,
    alternates: { canonical: "/library" },
    openGraph: {
      url: "/library?card=v2",
      type: "website",
      locale: "ja_JP",
      title: "銘柄ライブラリ",
      description,
      images: [{ url: "/brand-art/pages/og-cards-v2/home.jpg", width: 1200, height: 630, alt: "KomeSomme 侍米師", type: "image/jpeg" as const }],
    },
    twitter: {
      card: "summary_large_image",
      title: "銘柄ライブラリ",
      description,
      images: [{ url: "/brand-art/pages/og-cards-v2/home.jpg", width: 1200, height: 630, alt: "KomeSomme 侍米師", type: "image/jpeg" as const }],
    },
  };
}

export default function LibraryPage() {
  const entries = encyclopediaManifest();
  const masthead = mastheadArtSrc();

  return (
    <main className="min-h-[100dvh] w-full min-w-0 text-[var(--km-ink)]">
      <JsonLd data={breadcrumbListLd(TRAIL)} />
      {entries.length > 0 ? (
        <JsonLd
          data={itemListLd({
            name: "銘柄ライブラリ",
            items: entries.map((entry) => ({
              name: entry.name,
              path: `/library/${entry.id}`,
            })),
          })}
        />
      ) : null}
      {masthead ? <EditorialArtPreloads hrefs={[artThumbSrc(masthead)]} /> : null}
      <LibraryChrome />

      {entries.length === 0 ? (
        <div className={`${SITE_COLUMN} py-20 text-center`}>
          <h1 className={PAGE_TITLE}>銘柄ライブラリ準備中</h1>
          <p className="mt-3 text-sm text-[var(--km-muted)]">
            記事がまだ生成されていません。ローカルで{" "}
            <code className="rounded bg-[var(--km-surface)] px-1.5 py-0.5">
              npm run encyclopedia:generate
            </code>{" "}
            を実行してください。
          </p>
        </div>
      ) : (
        <>
          <PageMasthead
            crumbs={TRAIL}
            mark={<BowlMark className="h-8 w-8" title="椀" />}
            title="銘柄ライブラリ"
            lede={`${entries.length}銘柄の味わいと由来を並べています。`}
            art={
              masthead
                ? { src: masthead, alt: "炊きたての白飯を描いた手描き" }
                : null
            }
          />
          <LibraryBrowser entries={entries} showPageTitle={false} />
        </>
      )}

      <SiteFooter />
    </main>
  );
}
