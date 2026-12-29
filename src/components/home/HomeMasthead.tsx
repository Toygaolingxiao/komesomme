import type { ReactNode } from "react";
import Link from "next/link";
import { BrandThumb } from "@/components/editorial/BrandThumb";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { EditorialBowlLink } from "@/components/editorial/EditorialTrackLinks";
import { StoryArt, StoryLink, StoryMeta } from "@/components/editorial/StoryLink";
import { TransitionLink } from "@/components/editorial/TransitionLink";
import { FOCUS } from "@/components/matrix/shared";
import { SITE_COLUMN } from "@/components/siteChrome";
import { HOME_MASTHEAD_ART } from "@/data/editorial/artManifest";
import { HOME_DISHES } from "@/data/editorial/homeDishes";
import { PAIRING_PAGES } from "@/data/editorial/pairings";
import { readingCategoryLabel } from "@/data/editorial/readings";
import { pairingArtSrc } from "@/lib/editorial/art";
import { artViewTransitionName } from "@/lib/editorial/artTransition";
import type { Story } from "@/lib/editorial/stories";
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
  stories,
}: {
  brandCount: number;
  bowl: RiceEncyclopediaManifestEntry[];
  stories: Story[];
}) {
  const [lead, ...moreStories] = stories;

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
        <EditorialArt
          src={HOME_MASTHEAD_ART}
          alt="炊きたての白飯を描いた手描き"
          className="km-home-art aspect-[3/2] w-full"
          sizes="(min-width: 1024px) 42vw, 100vw"
          priority
        />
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
                    sizes="240px"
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

      <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-14">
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

        {lead ? (
          <section aria-labelledby="home-readings">
            <SectionHead
              id="home-readings"
              title="読みもの"
              href="/discover#reading"
              more="すべて見る"
            />
            <ul className="mt-3 grid border-t border-[var(--km-border)] md:grid-cols-2 md:gap-x-8">
              <li className="border-b border-[var(--km-border)] py-4 md:row-span-4 md:border-b-0">
                <StoryLink story={lead} className={`group block ${FOCUS}`}>
                  <StoryArt story={lead} className={THUMB} sizes="(min-width: 768px) 28rem, 100vw" />
                  <span className="mt-4 block">
                    <StoryMeta story={lead} label={readingCategoryLabel(lead.category)} />
                    <span className="mt-1 block font-serif text-[1.4rem] font-semibold leading-snug tracking-tight text-[var(--km-ink)] group-hover:text-[var(--km-brown)]">
                      {lead.title}
                    </span>
                    <span className="mt-2 block text-[14px] leading-relaxed text-[var(--km-ink-soft)]">
                      {lead.dek}
                    </span>
                  </span>
                </StoryLink>
              </li>
              {moreStories.map((story) => (
                <li
                  key={story.href}
                  className="border-b border-[var(--km-border)] last:border-b-0 md:col-start-2"
                >
                  <StoryLink story={story} className={ROW}>
                    <StoryArt story={story} className={THUMB} sizes="6rem" />
                    <span className="min-w-0">
                      <StoryMeta story={story} />
                      <span className="mt-0.5 block font-serif text-[1.05rem] font-semibold leading-snug text-[var(--km-ink)] group-hover:text-[var(--km-brown)]">
                        {story.title}
                      </span>
                      <span className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--km-ink-soft)]">
                        {story.dek}
                      </span>
                    </span>
                  </StoryLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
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
      <span className="block text-[12px] tracking-wide text-[var(--km-muted)]">{meta}</span>
      <span className="mt-0.5 block font-serif text-[1.05rem] font-semibold leading-snug text-[var(--km-ink)] group-hover:text-[var(--km-brown)]">
        {title}
      </span>
      <span className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--km-ink-soft)]">
        {note}
      </span>
    </span>
  );
}
