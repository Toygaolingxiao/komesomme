import { BowlMark } from "@/components/brand/EditorialMarks";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { TransitionLink } from "@/components/editorial/TransitionLink";
import { FOCUS } from "@/components/matrix/shared";
import { PAGE_TITLE, SITE_COLUMN } from "@/components/siteChrome";
import { READINGS, READING_CATEGORIES } from "@/data/editorial/readings";

export function ReadingIndex() {
  let artIndex = 0;
  return (
    <div id="reading" className={`${SITE_COLUMN} scroll-mt-16 pb-4 pt-2`}>
      <header className="max-w-2xl">
        <BowlMark className="h-8 w-8" title="読み物" />
        <h2 className={`mt-3 ${PAGE_TITLE}`}>読み物</h2>
        <p className="mt-3 text-[14px] leading-[1.85] text-[var(--km-ink-soft)]">
          特集がテーマで銘柄を並べるリストなら、読み物は一つの米や道具を掘り下げる記事です。三つの棚に分けています。数字の根拠は記事の中で示しています。
        </p>
      </header>
      {READING_CATEGORIES.map((category) => {
        const rows = READINGS.filter((row) => row.category === category.id);
        if (rows.length === 0) return null;
        return (
          <section key={category.id} className="mt-12" aria-label={category.label}>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]">
                {category.label}
              </h3>
              <span className="text-[11px] tracking-wide text-[var(--km-muted)]">
                {rows.length}本
              </span>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--km-ink-soft)]">
              {category.note}
            </p>
            <ul className="mt-5 divide-y divide-[var(--km-border)] border-y border-[var(--km-border)]">
              {rows.map((row) => {
                const index = artIndex++;
                return (
                  <li key={row.href}>
                    <TransitionLink
                      href={row.href}
                      className={`group grid grid-cols-[6.25rem_minmax(0,1fr)] items-center gap-3.5 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-5 ${FOCUS}`}
                    >
                      <EditorialArt
                        src={row.art}
                        alt={row.title}
                        className={`w-full ${index % 2 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}`}
                        sizes="(min-width: 640px) 7.5rem, 6.25rem"
                        objectPosition={index % 2 === 0 ? "50% 40%" : "50% 55%"}
                      />
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[var(--km-border)] bg-[var(--km-surface-warm)] px-2 py-0.5 text-[11px] font-medium text-[var(--km-brown)]">
                            {category.label}
                          </span>
                          <span className="text-[11px] tracking-wide text-[var(--km-muted)]">
                            {row.date}
                          </span>
                        </span>
                        <span className="mt-1 block font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)] group-hover:text-[var(--km-brown)] sm:text-[1.35rem]">
                          {row.title}
                        </span>
                        <span className="mt-1.5 block text-[13px] leading-relaxed text-[var(--km-ink-soft)]">
                          {row.dek}
                        </span>
                      </span>
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
