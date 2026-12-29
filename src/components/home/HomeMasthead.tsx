import type { ReactNode } from "react";
import Link from "next/link";
import { BrandThumb } from "@/components/editorial/BrandThumb";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import {
  EditorialBowlLink,
  EditorialCollectionLink,
} from "@/components/editorial/EditorialTrackLinks";
import { TransitionLink } from "@/components/editorial/TransitionLink";
import { FOCUS } from "@/components/matrix/shared";
import { SITE_COLUMN } from "@/components/siteChrome";
import { collectionDateDisplay, type EditorialCollection } from "@/data/editorial/collections";
import { HOME_DISHES } from "@/data/editorial/homeDishes";
import { PAIRING_PAGES } from "@/data/editorial/pairings";
import { collectionArtSrc, mastheadArtSrc, pairingArtSrc } from "@/lib/editorial/art";
import { artViewTransitionName } from "@/lib/editorial/artTransition";
import { collectionLatestLabel } from "@/lib/editorial/collections";
import type { Reading } from "@/lib/editorial/readings";
import type { RiceEncyclopediaManifestEntry } from "@/types/riceEncyclopedia";

const SECTION_TITLE =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const MORE = `shrink-0 py-1 text-[13px] text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;
const ROW = `group grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-4 py-4 ${FOCUS}`;
const THUMB = "aspect-[3/2] w-full rounded-[3px]";

/**
 * Home, first screen: what to cook tonight comes before the map tool.
 * Server-rendered; the interactive map follows in #matrix.
 */
export function HomeMasthead({
  brandCount,
  bowl,
  readings,
  collections,
}: {
  brandCount: number;
  bowl: RiceEncyclopediaManifestEntry[];
  readings: Reading[];
  collections: EditorialCollection[];
}) {
  const art = mastheadArtSrc();

  return (
    <div data-home-masthead className={`${SITE_COLUMN} pb-14 lg:pb-20`}>
      <div className="flex flex-col-reverse lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <div className="pt-3 lg:py-10">
          {/* 6 + 6 characters: the measure breaks the line, so the name stays one phrase. */}
          <h1 className="max-w-[6.6em] font-serif text-[2rem] font-semibold leading-[1.35] tracking-tight text-[var(--km-ink)] sm:text-[2.5rem] lg:text-[3rem]">
            ブランド米の味わいの地図
          </h1>
          <p className="mt-5 max-w-[34rem] text-[15px] leading-[2] text-[var(--km-ink-soft)] lg:mt-6 lg:text-[16px]">
            今夜のおかずが決まったら、お米も味で選んでみませんか。日本のブランド米{brandCount}
            銘柄を、甘みと粒感で一枚の地図に並べました。料理から探しても、地図を眺めながらでも選べます。
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              href="#matrix"
              className={`inline-flex min-h-11 items-center rounded-full bg-[var(--km-brown)] px-7 text-[14px] font-medium text-[var(--km-surface)] transition-colors duration-150 hover:bg-[var(--km-ink)] ${FOCUS}`}
            >
              地図で探す
            </Link>
            <Link
              href="/library"
              className={`inline-flex min-h-11 items-center text-[14px] text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`}
            >
              銘柄ライブラリを見る
            </Link>
          </div>
        </div>
        {art ? (
          <EditorialArt
            src={art}
            alt="炊きたての白飯を描いた手描き"
            className="km-home-art aspect-[3/2] w-full"
            sizes="(min-width: 1024px) 42vw, 100vw"
            priority
          />
        ) : null}
      </div>

      <section aria-labelledby="home-dishes" className="mt-8 lg:mt-4">
        <SectionHead id="home-dishes" title="今夜のおかずから" href="/pair" more="料理の一覧" />
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
          {HOME_DISHES.map((dish) => {
            const page = PAIRING_PAGES.find((row) => row.slug === dish.slug);
            const src = pairingArtSrc(page?.artFile);
            if (!page || !src) return null;
            return (
              <li key={dish.slug}>
                <TransitionLink href={`/pair/${dish.slug}`} className={`group block ${FOCUS}`}>
                  <EditorialArt
                    src={src}
                    alt=""
                    className={THUMB}
                    sizes="(min-width: 1024px) 14rem, (min-width: 640px) 30vw, 45vw"
                    transitionName={artViewTransitionName("pair", dish.slug)}
                  />
                  <span className="mt-2.5 block font-serif text-[1.05rem] font-semibold text-[var(--km-ink)] group-hover:text-[var(--km-brown)]">
                    {page.dishLabel}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-[var(--km-muted)]">
                    {dish.note}
                  </span>
                </TransitionLink>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-12">
        <section aria-labelledby="home-bowl">
          <SectionHead id="home-bowl" title="きょうの三銘柄" href="/library" more="すべての銘柄" />
          <Rows>
            {bowl.map((entry) => (
              <li key={entry.id}>
                <EditorialBowlLink
                  href={`/library/${entry.id}`}
                  riceId={entry.id}
                  className={ROW}
                >
                  <BrandThumb
                    id={entry.id}
                    name={entry.name}
                    region={entry.region}
                    prefecture={entry.prefecture}
                    className={THUMB}
                    sizes="6rem"
                  />
                  <RowCopy meta={entry.prefecture} title={entry.name} note={entry.headline} />
                </EditorialBowlLink>
              </li>
            ))}
          </Rows>
        </section>

        <section aria-labelledby="home-readings">
          <SectionHead id="home-readings" title="新しい読みもの" href="/discover" more="読みもの一覧" />
          <Rows>
            {readings.map((row) => (
              <li key={row.href}>
                <TransitionLink href={row.href} className={ROW}>
                  <EditorialArt src={row.art} alt="" className={THUMB} sizes="6rem" />
                  <RowCopy meta={row.date} title={row.title} note={row.dek} />
                </TransitionLink>
              </li>
            ))}
          </Rows>
        </section>

        <section aria-labelledby="home-collections">
          <SectionHead
            id="home-collections"
            title="特集"
            href="/discover#collections"
            more="特集の一覧"
          />
          <Rows>
            {collections.map((row) => {
              const src = collectionArtSrc(row.artFile);
              return (
                <li key={row.slug}>
                  <EditorialCollectionLink
                    href={`/collections/${row.slug}`}
                    slug={row.slug}
                    className={ROW}
                  >
                    {src ? (
                      <EditorialArt
                        src={src}
                        alt=""
                        className={THUMB}
                        sizes="6rem"
                        transitionName={artViewTransitionName("collection", row.slug)}
                      />
                    ) : (
                      <span aria-hidden className={`${THUMB} block bg-[var(--km-surface-warm)]`} />
                    )}
                    <RowCopy
                      meta={collectionDateDisplay(collectionLatestLabel(row))}
                      title={row.title}
                      note={row.dek}
                    />
                  </EditorialCollectionLink>
                </li>
              );
            })}
          </Rows>
        </section>
      </div>
    </div>
  );
}

function SectionHead({
  id,
  title,
  href,
  more,
}: {
  id: string;
  title: string;
  href: string;
  more: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 id={id} className={SECTION_TITLE}>
        {title}
      </h2>
      <Link href={href} className={MORE}>
        {more}
      </Link>
    </div>
  );
}

function Rows({ children }: { children: ReactNode }) {
  return (
    <ul className="mt-3 divide-y divide-[var(--km-border)] border-t border-[var(--km-border)]">
      {children}
    </ul>
  );
}

function RowCopy({ meta, title, note }: { meta: string; title: string; note: string }) {
  return (
    <span className="min-w-0">
      <span className="block text-[11px] tracking-wide text-[var(--km-muted)]">{meta}</span>
      <span className="mt-0.5 block font-serif text-[1.05rem] font-semibold leading-snug text-[var(--km-ink)] group-hover:text-[var(--km-brown)]">
        {title}
      </span>
      <span className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--km-ink-soft)]">
        {note}
      </span>
    </span>
  );
}
