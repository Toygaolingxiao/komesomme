import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { PairView } from "@/components/pair/PairView";
import { Breadcrumbs } from "@/components/nav/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_COLUMN } from "@/components/siteChrome";
import { PAIRING_PAGES } from "@/data/editorial/pairings";
import { resolvePairingBySlug } from "@/lib/editorial/pairings";
import {
  articleLd,
  breadcrumbListLd,
  faqPageLd,
  itemListLd,
  type SeoLink,
} from "@/lib/seo/jsonLd";

type PageProps = {
  params: Promise<{ dish: string }>;
};

function crumbs(dishLabel: string, slug: string): SeoLink[] {
  return [
    { name: "トップ", path: "/" },
    { name: "料理で選ぶ", path: "/pair" },
    { name: `${dishLabel}に合う米`, path: `/pair/${slug}` },
  ];
}

export function generateStaticParams() {
  return PAIRING_PAGES.map((page) => ({ dish: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { dish } = await params;
  const resolved = resolvePairingBySlug(dish);
  if (!resolved) return { title: "ページが見つかりません" };

  const { page } = resolved;
  return {
    title: page.title,
    description: page.dek,
    alternates: { canonical: `/pair/${page.slug}` },
    openGraph: {
      url: `/pair/${page.slug}?card=v2`,
      title: `${page.dishLabel}に合う米`,
      description: page.dek,
      type: "article",
      locale: "ja_JP",
      images: [{ url: `/brand-art/pairings/og-cards-v2/${page.slug}.jpg`, width: 1200, height: 630, alt: "KomeSomme 料理で選ぶ", type: "image/jpeg" as const }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.dishLabel}に合う米`,
      description: page.dek,
      images: [{ url: `/brand-art/pairings/og-cards-v2/${page.slug}.jpg`, width: 1200, height: 630, alt: "KomeSomme 料理で選ぶ", type: "image/jpeg" as const }],
    },
  };
}

export default async function PairDishPage({ params }: PageProps) {
  const { dish } = await params;
  const resolved = resolvePairingBySlug(dish);
  if (!resolved) notFound();

  const { page, top } = resolved;
  const trail = crumbs(page.dishLabel, page.slug);
  const published = "2026-09-09T00:00:00.000Z";

  return (
    <main className="min-h-[100dvh] w-full min-w-0 text-[var(--km-ink)]">
      <JsonLd
        data={[
          articleLd({
            headline: page.title,
            description: page.dek,
            path: `/pair/${page.slug}`,
            imagePath: `/brand-art/pairings/og-cards-v2/${page.slug}.jpg`,
            datePublished: published,
          }),
          breadcrumbListLd(trail),
          faqPageLd(page.faq),
          itemListLd({
            name: `${page.dishLabel}向きの銘柄`,
            items: top.map((rice) => ({
              name: rice.name,
              path: `/library/${rice.id}`,
            })),
          }),
        ]}
      />
      <SiteHeader active="pair" />
      <div className={`${SITE_COLUMN} pt-5`}>
        <Breadcrumbs crumbs={trail} />
      </div>
      <PairView resolved={resolved} />
      <SiteFooter />
    </main>
  );
}
