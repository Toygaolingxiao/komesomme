import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { BrandThumb } from "@/components/editorial/BrandThumb";
import { ShopLinksStrip } from "@/components/ShopLinksStrip";
import { findRiceProfile } from "@/data/rice/catalog";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "年末年始、冷めてもおいしい米――作り置きとおせちのご飯に";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "大晦日から三が日まで、ご飯は炊きたてより冷めてから食べる場面が増えます。当サイトの指標「冷めてからの持ち」が最高の5を取った19銘柄を、お弁当向き、粘りと甘み、香りの三つに分けて並べました。",
  alternates: { canonical: "/articles/sametemo-oishii" },
  openGraph: {
    url: "/articles/sametemo-oishii?card=v3",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "「冷めてからの持ち」が5の19銘柄を、お弁当向き、粘りと甘み、香りの三つに分けて並べました。",
    images: [{ url: "/brand-art/articles/og-cards-v2/sametemo-oishii.jpg", width: 1200, height: 630, alt: "おせちの重箱とご飯", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [{ url: "/brand-art/articles/og-cards-v2/sametemo-oishii.jpg", width: 1200, height: 630, alt: "おせちの重箱とご飯", type: "image/jpeg" as const }],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;
const CARD =
  "rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface)] p-4 sm:p-5";

type Pick = { id: string; note: string };

const GROUPS: { title: string; lead: string; featured: Pick[]; rest: Pick[] }[] = [
  {
    title: "お弁当とおにぎりに回しやすい米",
    lead: "粒が立ち、時間がたっても輪郭が残る銘柄です。重箱の隅や、翌日の朝ごはんにも向きます。",
    featured: [
      {
        id: "nanatsuboshi",
        note: "北海道の作付の中心に立つバランス型です。甘みも粘りも真ん中で、冷めると粒の輪郭がきれいに残ります。おせちの濃い味の合間に食べる白ご飯としてちょうどよく、酢飯に回しても仕上がりが安定します。迷ったらまずこれ、という一袋です。",
      },
      {
        id: "haenuki",
        note: "山形のうるち米の約6割を占める主力で、業務用とお弁当の現場で長く使われてきた米です。粒に張りがあり、冷めても落ちにくい。コンビニのおにぎりで知らずに食べている人も多いはずで、その実績がそのまま冷めたときの強さです。",
      },
      {
        id: "fusakogane",
        note: "大粒で粒感が残る千葉米。冷めても一粒ずつが立っているので、重箱に詰めてもべたつきません。",
      },
    ],
    rest: [
      { id: "natsuhonoka", note: "鹿児島生まれ、長崎が迎えた暑さに強い米。冷めたお茶漬けにも合います。" },
      { id: "hanaechizen", note: "コシヒカリより先に花を咲かせる福井の極早生。粘りが出すぎず、酢飯で整います。" },
      { id: "tsugaru-roman", note: "津軽の日常を支えるあきたこまちの子。焼き魚の朝に合わせやすい米です。" },
      { id: "moeminori", note: "宮城の大粒米。粘りは控えめで、冷めても粒が保たれます。" },
      { id: "koi-no-yokan", note: "粒が立ち形が残る山口の米。丼ものとお弁当に向きます。" },
      { id: "ichibanboshi", note: "茨城の極早生。カレーや炒飯の受け皿になります。" },
      { id: "sai-no-kizuna", note: "爽やかな甘みと弾力の埼玉米。県西地区で特Aが5年続きました。" },
      { id: "nijinokirameki", note: "農研機構が2018年に発表した大粒品種。丼ものにも回しやすい米です。" },
      { id: "hoshizoramai", note: "鳥取の新品種。つゆを受け止める粒立ちです。" },
    ],
  },
  {
    title: "冷めても粘りと甘みが残る米",
    lead: "もちっとした口当たりが持ち味の銘柄です。冷めても硬くなりにくいので、おにぎりにすると違いがわかります。",
    featured: [
      {
        id: "milky-queen",
        note: "コシヒカリの突然変異から生まれた低アミロース米で、この組の代表です。もち米に近い粘りがあり、夜に握って朝に食べてもやわらかさが残ります。塩むすびにすると甘みが前に出て、おせちの甘い味付けとは別の、米そのものの甘さが楽しめます。",
      },
      {
        id: "oborozuki",
        note: "北海道の低アミロース米の先行者で、ゆめぴりかに粘りの性質を渡した品種です。冷めてももちっとした食感が続き、おにぎりの具が梅でも昆布でも受け止めます。",
      },
      {
        id: "pikamaru",
        note: "にこまるの血を引く福岡の低アミロース米。もっちりした甘みで、冷めたご飯がそのままおやつになります。",
      },
    ],
    rest: [
      { id: "milky-princess", note: "ミルキークイーンの姉妹系統。粘りはそのままに作りやすくした米です。" },
      { id: "yumegokochi", note: "滋賀の低アミロース米。強い甘みとやわらかさが持ち味です。" },
    ],
  },
  {
    title: "香りと澄んだ後味で選ぶ米",
    lead: "冷めたときに、米そのものの香りと後味の軽さが出る銘柄です。薄味のおかずと合わせやすくなります。",
    featured: [
      {
        id: "mizukagami",
        note: "琵琶湖の水で育つ滋賀の米です。澄んだ口当たりで、出汁の味や薄味のおかずを引き立てます。お雑煮のあとに軽く食べるご飯や、数の子、昆布巻きのような塩気のあるおせちと合わせると、後味がきれいに切れます。",
      },
      {
        id: "yumeobako",
        note: "あきたこまち並みの食味で、冷めても味が残る秋田の中生です。",
      },
    ],
    rest: [],
  },
];

const DIST = [
  { score: "3", count: 19 },
  { score: "4", count: 72 },
  { score: "5", count: 19 },
];

export default function SametemoOishiiArticlePage() {
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="shokutaku" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月29日</p>

      <figure>
        <EditorialArt
          src="/brand-art/articles/sametemo-oishii.webp"
          alt="おせちの重箱とご飯茶碗、おにぎり"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p>
        大晦日の夜から三が日にかけて、ご飯は炊きたてより、少し時間がたってから食べる場面が増えます。おせちの重箱に詰めるご飯、夜のうちに握っておくおにぎり、休みの朝に残ったご飯。どれも、冷めたときの味で印象が決まります。
      </p>
      <p>
        当サイトの12の指標には「冷めてからの持ち」があります。炊いてから時間がたったときの食感を、110銘柄の中で相対的に表したものです。最高の5を取ったのは19銘柄。順位は付けず、食べ方で三つに分けて並べました。
      </p>

      <div className={CARD}>
        <p className="font-serif text-[1rem] font-semibold text-[var(--km-ink)]">
          「冷めてからの持ち」の分布（110銘柄）
        </p>
        <div className="mt-3 space-y-2">
          {DIST.map((d) => (
            <div key={d.score} className="flex items-center gap-3 text-[13px]">
              <span className="w-10 shrink-0 text-[var(--km-muted)]">{d.score}</span>
              <div className="h-4 flex-1 rounded bg-[var(--km-surface-warm)]">
                <div
                  className="h-4 rounded"
                  style={{
                    width: `${Math.round((d.count / 72) * 100)}%`,
                    backgroundColor: d.score === "5" ? "#D49A2A" : "#C9B79C",
                  }}
                />
              </div>
              <span className="w-14 shrink-0 text-right">{d.count}銘柄</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[13px] leading-[1.8] text-[var(--km-muted)]">
          5の19銘柄は、お弁当向き12、粘りと甘み5、香りと後味2の三組です。
        </p>
      </div>

      {GROUPS.map((group) => (
        <section key={group.title} className="space-y-4">
          <h2 className={H2}>{group.title}</h2>
          <p>{group.lead}</p>
          {group.featured.map((pick) => {
            const rice = findRiceProfile(pick.id);
            if (!rice) return null;
            return (
              <div
                key={pick.id}
                className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-4 border-t border-[var(--km-border)] pt-4 sm:grid-cols-[7rem_minmax(0,1fr)]"
              >
                <BrandThumb
                  id={rice.id}
                  name={rice.name}
                  region={rice.region}
                  prefecture={rice.prefecture}
                  className="aspect-[3/2] w-full rounded-[3px]"
                  sizes="7rem"
                />
                <div className="min-w-0">
                  <h3 className="font-serif text-[1.1rem] font-semibold text-[var(--km-ink)]">
                    <Link href={`/library/${pick.id}`} className={LINK}>
                      {rice.name}
                    </Link>
                    <span className="ml-2 text-[12px] font-normal text-[var(--km-muted)]">
                      {rice.prefecture}
                    </span>
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.85]">{pick.note}</p>
                  <div className="mt-2">
                    <ShopLinksStrip rice={rice} variant="compact" />
                  </div>
                </div>
              </div>
            );
          })}
          {group.rest.length > 0 && (
            <ul className="grid gap-2 sm:grid-cols-2">
              {group.rest.map((pick) => {
                const rice = findRiceProfile(pick.id);
                if (!rice) return null;
                return (
                  <li
                    key={pick.id}
                    className="rounded-xl border border-[var(--km-border)] bg-[var(--km-surface)] px-3 py-2.5"
                  >
                    <Link
                      href={`/library/${pick.id}`}
                      className={`font-serif text-[0.95rem] font-semibold ${LINK}`}
                    >
                      {rice.name}
                    </Link>
                    <span className="ml-2 text-[12px] text-[var(--km-muted)]">
                      {rice.prefecture}
                    </span>
                    <p className="mt-0.5 text-[13px] leading-[1.75]">{pick.note}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ))}

      <section className="space-y-2">
        <h2 className={H2}>保存と温め直し</h2>
        <p>
          炊いたご飯は、温かいうちに一食分ずつラップで包み、粗熱が取れたら冷凍するのが手軽です。食べるときは凍ったまま電子レンジで温めます。冷蔵に長く置くとご飯の水分が抜けて硬くなるので、翌日以降に食べる分は冷凍に回してください。
        </p>
        <p>
          お弁当に詰めるときは、炊きたてを少し冷ましてから詰めると、余分な水蒸気でご飯がべたつきにくくなります。おにぎりは、握るときに塩を少し効かせると、冷めてから甘みが前に出ます。
        </p>
      </section>

      <p>
        冷めたご飯の食べ方は
        <Link href="/pair/bento" className={LINK}>お弁当に合う米</Link>
        と
        <Link href="/pair/onigiri" className={LINK}>おにぎりに合う米</Link>
        にもまとめています。指標の意味は
        <Link href="/ratings" className={LINK}>味わい評価の考え方</Link>
        をどうぞ。
      </p>
      <p>
        三が日のご飯は、炊きたての勝負ではありません。冷めてからおいしい一袋を選んでおくと、休みの朝が少し楽になります。
      </p>
    </LegalShell>
  );
}
