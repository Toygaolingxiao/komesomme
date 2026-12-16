import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionsChrome } from "@/components/editorial/CollectionsChrome";
import { CollectionView } from "@/components/editorial/CollectionView";
import { Breadcrumbs } from "@/components/nav/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_COLUMN } from "@/components/siteChrome";
import { EDITORIAL_COLLECTIONS } from "@/data/editorial/collections";
import { encyclopediaManifest } from "@/data/rice/encyclopedia/load";
import { collectionBySlug, collectionPublishedIso } from "@/lib/editorial/collections";
import { articleLd, breadcrumbListLd, type SeoLink } from "@/lib/seo/jsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function crumbs(title: string, slug: string): SeoLink[] {
  return [
    { name: "トップ", path: "/" },
    { name: "ピックアップ", path: "/discover" },
    { name: title, path: `/collections/${slug}` },
  ];
}

export function generateStaticParams() {
  return EDITORIAL_COLLECTIONS.map((row) => ({ slug: row.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const knownIds = new Set(encyclopediaManifest().map((entry) => entry.id));
  const collection = collectionBySlug(slug, knownIds);
  if (!collection) return { title: "特集が見つかりません" };

  return {
    title: `${collection.title}｜特集`,
    description: collection.dek,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: {
      url: `/collections/${collection.slug}?card=v2`,
      title: `${collection.title}｜特集`,
      description: collection.dek,
      type: "article",
      locale: "ja_JP",
      images: [{ url: `/brand-art/collections/og-cards-v2/${collection.slug}.jpg`, width: 1200, height: 630, alt: "KomeSomme 特集", type: "image/jpeg" as const }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${collection.title}｜特集`,
      description: collection.dek,
      images: [{ url: `/brand-art/collections/og-cards-v2/${collection.slug}.jpg`, width: 1200, height: 630, alt: "KomeSomme 特集", type: "image/jpeg" as const }],
    },
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const entries = encyclopediaManifest();
  const knownIds = new Set(entries.map((entry) => entry.id));
  const collection = collectionBySlug(slug, knownIds);
  if (!collection) notFound();

  const trail = crumbs(collection.title, collection.slug);

  return (
    <main className="min-h-[100dvh] w-full min-w-0 text-[var(--km-ink)]">
      <JsonLd
        data={[
          articleLd({
            headline: `${collection.title}｜特集`,
            description: collection.dek,
            path: `/collections/${collection.slug}`,
            imagePath: `/brand-art/collections/og-cards-v2/${collection.slug}.jpg`,
            datePublished: collectionPublishedIso(collection.dateLabel),
            dateModified: collection.updatedLabel
              ? collectionPublishedIso(collection.updatedLabel)
              : undefined,
          }),
          breadcrumbListLd(trail),
        ]}
      />
      <CollectionsChrome />
      <div className={`${SITE_COLUMN} pt-5`}>
        <Breadcrumbs crumbs={trail} />
      </div>
      <CollectionView collection={collection} entries={entries} />
      <SiteFooter />
    </main>
  );
}
