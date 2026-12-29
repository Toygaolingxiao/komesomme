import { SteamMark } from "@/components/brand/EditorialMarks";
import { StoryArt, StoryLink, StoryMeta } from "@/components/editorial/StoryLink";
import { FOCUS } from "@/components/matrix/shared";
import { PAGE_TITLE, SITE_COLUMN } from "@/components/siteChrome";
import { READING_CATEGORIES, readingCategoryLabel } from "@/data/editorial/readings";
import { pickStories, seasonalFirst, type Story } from "@/lib/editorial/stories";

const TITLE =
  "block font-serif font-semibold leading-snug tracking-tight text-[var(--km-ink)] group-hover:text-[var(--km-brown)]";

/** The single 読みもの index on /discover: collections and articles together. */
export function ReadingIndex({ stories }: { stories: Story[] }) {
  const [lead] = pickStories(stories, 1);
  if (!lead) return null;
  const shelves = READING_CATEGORIES.map((category) => ({
    ...category,
    rows: seasonalFirst(
      stories.filter((s) => s.category === category.id && s.href !== lead.href)
    ),
  })).filter((shelf) => shelf.rows.length > 0);

  return (
    <section id="reading" aria-labelledby="reading-heading" className={`${SITE_COLUMN} scroll-mt-6`}>
      {/* Older links point at the former collections anchor. */}
      <span id="collections" className="block scroll-mt-6" />
      <header className="max-w-2xl">
        <SteamMark className="h-8 w-8" />
        <h2 id="reading-heading" className={`mt-3 ${PAGE_TITLE}`}>
          読みもの
        </h2>
        <p className="mt-3 text-[14px] leading-[1.85] text-[var(--km-ink-soft)]">
          旬の食べ方から新しい品種、米の買い方まで。気になるところから読んでみてください。
        </p>
      </header>

      <StoryLink
        story={lead}
        className={`group mt-8 grid gap-5 md:grid-cols-2 md:items-center md:gap-12 ${FOCUS}`}
      >
        <StoryArt
          story={lead}
          className="aspect-[3/2] w-full rounded-[3px]"
          sizes="(min-width: 768px) 42rem, 100vw"
          priority
        />
        <span className="block max-w-xl">
          <StoryMeta story={lead} label={readingCategoryLabel(lead.category)} />
          <span className={`mt-2 text-[1.6rem] sm:text-[2rem] ${TITLE}`}>{lead.title}</span>
          <span className="mt-3 block text-[15px] leading-[1.9] text-[var(--km-ink-soft)]">
            {lead.dek}
          </span>
        </span>
      </StoryLink>

      {shelves.map((shelf) => (
        <section key={shelf.id} className="mt-14" aria-labelledby={`reading-${shelf.id}`}>
          <h3
            id={`reading-${shelf.id}`}
            className="font-serif text-[1.35rem] font-semibold tracking-tight text-[var(--km-ink)]"
          >
            {shelf.label}
          </h3>
          <p className="mt-1 text-[13px] leading-relaxed text-[var(--km-ink-soft)]">{shelf.note}</p>
          <ul className="mt-4 grid gap-x-14 border-t border-[var(--km-border)] lg:grid-cols-2">
            {shelf.rows.map((story) => (
              <li key={story.href} className="border-b border-[var(--km-border)]">
                <StoryLink
                  story={story}
                  className={`group grid grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-4 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-5 ${FOCUS}`}
                >
                  <StoryArt story={story} className="aspect-[3/2] w-full rounded-[3px]" sizes="9rem" />
                  <span className="min-w-0">
                    <StoryMeta story={story} />
                    <span className={`mt-0.5 text-[1.15rem] sm:text-[1.25rem] ${TITLE}`}>
                      {story.title}
                    </span>
                    <span className="mt-1.5 block text-[13px] leading-relaxed text-[var(--km-ink-soft)]">
                      {story.dek}
                    </span>
                  </span>
                </StoryLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
