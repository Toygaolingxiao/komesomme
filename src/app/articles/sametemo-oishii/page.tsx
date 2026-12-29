import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { BrandThumb } from "@/components/editorial/BrandThumb";
import { findRiceProfile } from "@/data/rice/catalog";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "年末年始、冷めてもおいしい米――作り置きとおせちのご飯に";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "大晦日から三が日まで、ご飯は炊きたてより冷めてから食べる場面が増えます。当サイトの指標「冷めてからの持ち」が5の19銘柄を、お弁当向き、粘りと甘み、香りの三つに分けて並べました。",
  alternates: { canonical: "/articles/sametemo-oishii" },
  openGraph: {
    url: "/articles/sametemo-oishii?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "「冷めてからの持ち」が5の19銘柄を、お弁当向き、粘りと甘み、香りの三つに分けて並べました。",
    images: [{ url: "/brand-art/collections/og-cards-v2/bento-cold.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [{ url: "/brand-art/collections/og-cards-v2/bento-cold.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;

type Pick = { id: string; note: string };

const GROUPS: { title: string; lead: string; picks: Pick[] }[] = [
  {
    title: "お弁当とおにぎりに回しやすい米",
    lead: "粒が立ち、時間がたっても輪郭が残る銘柄です。重箱の隅や、翌日の朝ごはんにも向きます。",
    picks: [
      { id: "nanatsuboshi", note: "北海道の作付の中心に立つバランス型。冷めても粒が残り、お弁当と酢飯に回しやすい道産の定番です。" },
      { id: "haenuki", note: "山形の作付の約6割を占める主力。粒が立ち、冷めても落ちにくいので、お弁当と業務用に回る米です。" },
      { id: "fusakogane", note: "大粒で粒感が残る千葉米。冷めても持ち味が続き、おにぎりとお弁当に強い銘柄です。" },
      { id: "natsuhonoka", note: "鹿児島生まれで、長崎が迎えた暑さに強い米。澄んだ味と粒ぞろいで、冷めたお茶漬けにも合います。" },
      { id: "hanaechizen", note: "コシヒカリより先に花を咲かせる福井の極早生。粒感がしっかりし、冷めても粘りが出すぎないので、お弁当や酢飯で仕上がりが整います。" },
      { id: "tsugaru-roman", note: "津軽の日常を30年近く支える、あきたこまちの子。焼き魚やじゃっぱ汁の朝に、冷めたご飯を合わせやすい米です。" },
      { id: "moeminori", note: "種まき栽培から生まれた宮城の大粒米。粘りは控えめで、冷めても粒が保たれます。" },
      { id: "koi-no-yokan", note: "粒が立ち、冷めても形が残る山口の米。暑さに強く、丼ものやお弁当のご飯に向きます。" },
      { id: "ichibanboshi", note: "茨城の極早生。冷めても粒が残るので、カレーや炒飯の受け皿になります。" },
      { id: "sai-no-kizuna", note: "爽やかな甘みと弾力のある埼玉の米。県西地区では特Aが5年続きました。" },
      { id: "nijinokirameki", note: "農研機構が2018年に育てた、大粒で暑さに強い品種。カレーや丼ものにも回しやすい米です。" },
      { id: "hoshizoramai", note: "鳥取の新品種。つゆを受け止める粒立ちで、冷めた丼ものにも合います。" },
    ],
  },
  {
    title: "冷めても粘りと甘みが残る米",
    lead: "もちっとした口当たりが持ち味の銘柄です。冷めても硬くなりにくいので、おにぎりにすると違いがわかります。",
    picks: [
      { id: "milky-queen", note: "コシヒカリの突然変異から生まれた低アミロース米。もち米に近い粘りがあり、冷めてもやわらかさが残ります。" },
      { id: "milky-princess", note: "ミルキークイーンの姉妹系統。粘りはそのままに、倒れにくく作りやすくした米です。" },
      { id: "yumegokochi", note: "コシヒカリから生まれた滋賀の低アミロース米。強い甘みとやわらかさが持ち味です。" },
      { id: "pikamaru", note: "にこまるの血を引く福岡の低アミロース米。もっちりした甘みがあります。" },
      { id: "oborozuki", note: "北海道の低アミロース米の先行者で、ゆめぴりかに粘りの性質を渡した品種です。" },
    ],
  },
  {
    title: "香りと澄んだ後味で選ぶ米",
    lead: "冷めたときに、米そのものの香りと後味の軽さが出る銘柄です。薄味のおかずと合わせやすくなります。",
    picks: [
      { id: "mizukagami", note: "琵琶湖の水で育つ滋賀の米。澄んだ口当たりで、出汁や薄味のおかずを引き立てます。" },
      { id: "yumeobako", note: "あきたこまち並みの食味で、冷めても味が残る秋田の中生です。" },
    ],
  },
];

export default function SametemoOishiiArticlePage() {
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="shokutaku" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月29日</p>

      <figure>
        <EditorialArt
          src="/brand-art/collections/bento-cold.webp"
          alt="弁当箱に詰めたご飯とおかず"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p>
        大晦日の夜から三が日にかけて、ご飯は炊きたてより、少し時間がたってから食べる場面が増えます。おせちの重箱に詰めるご飯、夜のうちに握っておくおにぎり、休みの朝に残ったご飯。どれも、冷めたときの味で印象が決まります。
      </p>
      <p>
        当サイトの12の指標には「冷めてからの持ち」があります。炊いてから時間がたったときの食感を、110銘柄の中で相対的に表したものです。ここでは、その値が最も高い5の銘柄を19集めました。順位は付けず、食べ方で三つに分けています。
      </p>

      {GROUPS.map((group) => (
        <section key={group.title} className="space-y-4">
          <h2 className={H2}>{group.title}</h2>
          <p>{group.lead}</p>
          {group.picks.map((pick) => {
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
                </div>
              </div>
            );
          })}
        </section>
      ))}

      <section className="space-y-2">
        <h2 className={H2}>保存と温め直し</h2>
        <p>
          炊いたご飯は、温かいうちに一食分ずつラップで包み、粗熱が取れたら冷凍するのが手軽です。食べるときは凍ったまま電子レンジで温めます。冷蔵に長く置くとご飯の水分が抜けて硬くなるので、翌日以降に食べる分は冷凍に回してください。
        </p>
        <p>
          お弁当に詰めるときは、炊きたてを少し冷ましてから詰めると、余分な水蒸気でご飯がべたつきにくくなります。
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
      <p className="text-[12px] leading-[1.8] text-[var(--km-muted)]">
        「冷めてからの持ち」は、当サイトの編集評価です。同じ銘柄でも、産地や年産、保存の仕方で食感は変わります。
      </p>
    </LegalShell>
  );
}
