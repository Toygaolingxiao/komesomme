import { BowlMark } from "@/components/brand/EditorialMarks";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { TransitionLink } from "@/components/editorial/TransitionLink";
import { FOCUS } from "@/components/matrix/shared";
import { PAGE_TITLE, SITE_COLUMN } from "@/components/siteChrome";

const READINGS = [
  {
    href: "/articles/konohoshi",
    art: "/brand-art/articles/konohoshi.webp",
    date: "2026年12月14日",
    title: "兵庫の新しい星――コ・ノ・ホ・シ",
    dek: "キヌヒカリと入れ替わる、高温に強い兵庫の新品種を見ます。",
  },
  {
    href: "/articles/furusato-december",
    art: "/brand-art/articles/furusato-december.webp",
    date: "2026年12月11日",
    title: "12月、ふるさと納税の米ランキング",
    dek: "返礼品の米を、産地の顔ぶれと味の見立てで八銘柄並べました。",
  },
  {
    href: "/articles/yudai21-contest",
    art: "/brand-art/brands/yudai21.webp",
    date: "2026年12月8日（12月9日更新）",
    title: "品評会の王者は、大学の試験田から来た",
    dek: "ゆうだい21が金賞の大半を取った品評会と、その米の来歴を見ます。",
  },
  {
    href: "/dogu",
    art: "/brand-art/articles/dogu.webp",
    date: "2026年12月11日",
    title: "米まわりの道具",
    dek: "炊飯器から米びつまで、米の味を落とさない道具を八点選びました。",
  },
] as const;

export function ReadingIndex() {
  return (
    <div id="reading" className={`${SITE_COLUMN} scroll-mt-16 pb-4 pt-2`}>
      <header className="max-w-2xl">
        <BowlMark className="h-8 w-8" title="読み物" />
        <h2 className={`mt-3 ${PAGE_TITLE}`}>読み物</h2>
        <p className="mt-3 text-[14px] leading-[1.85] text-[var(--km-ink-soft)]">
          米にまつわる記事と、道具の選び方です。数字の根拠は記事の中で示しています。
        </p>
      </header>
      <ul className="mt-10 divide-y divide-[var(--km-border)] border-y border-[var(--km-border)]">
        {READINGS.map((row, index) => (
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
                <span className="text-[11px] tracking-wide text-[var(--km-muted)]">{row.date}</span>
                <span className="mt-0.5 block font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)] group-hover:text-[var(--km-brown)] sm:text-[1.35rem]">
                  {row.title}
                </span>
                <span className="mt-1.5 block text-[13px] leading-relaxed text-[var(--km-ink-soft)]">
                  {row.dek}
                </span>
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
