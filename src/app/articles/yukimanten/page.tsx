import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { DoguAmazonLink } from "@/components/editorial/DoguAmazonLink";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "雪若丸の子、ゆきまんてん――山形の日常米が新しくなる";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "山形県が育てた新品種ゆきまんてん。雪若丸を母に持ち、白く大きな粒としっかりした食感が持ち味です。2026年10月のプレデビューでは限定販売が約15分で売り切れ、2027年秋の正式デビューに向けて作付が広がります。",
  alternates: { canonical: "/articles/yukimanten" },
  openGraph: {
    url: "/articles/yukimanten?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "山形県の新品種ゆきまんてん。白く大きな粒で、毎日の食卓へ。2027年秋の正式デビューに向けて広がる米の来歴と味の見立てです。",
    images: [{ url: "/brand-art/articles/og-cards-v2/yukimanten.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [{ url: "/brand-art/articles/og-cards-v2/yukimanten.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;
const CARD =
  "rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface)] p-4 sm:p-5";

function Bar({
  label,
  value,
  display,
  accent = false,
}: {
  label: string;
  value: number;
  display: string;
  accent?: boolean;
}) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr_4.75rem] items-center gap-2 text-[13px]">
      <span className="whitespace-nowrap text-[var(--km-muted)]">{label}</span>
      <span className="h-2.5 overflow-hidden rounded-full bg-[var(--km-surface-warm)]">
        <span
          className={`block h-full rounded-full ${accent ? "bg-[var(--km-accent)]" : "bg-[var(--km-gold)]"}`}
          style={{ width: `${value}%` }}
        />
      </span>
      <span className="whitespace-nowrap text-right font-semibold text-[var(--km-ink)]">
        {display}
      </span>
    </div>
  );
}

function ChartCard({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className={CARD} aria-label={title}>
      <p className="font-serif text-[15px] font-semibold text-[var(--km-ink)]">
        {title}
      </p>
      <div className="mt-3 space-y-2.5">{children}</div>
      <p className="mt-3 text-[12px] leading-[1.7] text-[var(--km-muted)]">
        {note}
      </p>
    </section>
  );
}

export default function YukimantenArticlePage() {
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="shin-hinshu" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月18日</p>

      <figure>
        <EditorialArt
          src="/brand-art/articles/yukimanten.webp"
          alt="雪の山並みと最上川の平野、湯気の立つ白飯の茶碗"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p>
        山形の新しい日常米、ゆきまんてんが動き出しました。2026年10月10日、山形市の霞城セントラルで開かれたプレデビュー。おにぎりの振る舞いは先着200名、2kgの限定販売200袋は約15分で売り切れたと報じられています。正式デビューは2027年秋。その前に、もう行列ができている米です。
      </p>

      <ChartCard
        title="作付面積の広がり"
        note="2025年は試験栽培、2026年は県内73か所で約130トンの収穫。2027年は約700haで約4,600トンの計画です。棒の長さは面積に比例しています。"
      >
        <Bar label="2025年 試験" value={1.3} display="約9ha" />
        <Bar label="2026年" value={2.9} display="約20ha" />
        <Bar label="2027年 計画" value={100} display="約700ha" accent />
      </ChartCard>

      <h2 className={H2}>名前は、小学生の案から</h2>

      <figure>
        <EditorialArt
          src="/brand-art/articles/yukimanten-seedlings.webp"
          alt="雪の山を背に、水田に並ぶ若い稲の苗"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
        />
      </figure>

      <p>
        「ゆきまんてん」の名前は2025年4月25日に発表されました。県内の中小学生から3,000件を超える案が集まり、選ばれたのは村山市の小学生の案。雪のような白さ、美味しさ満点、笑顔が満天に広がるように。そんな願いが込められているそうです。県の合言葉は「まいにち、まんてん。ゆきまんてん」。
      </p>

      <h2 className={H2}>雪若丸を母に、14年かけて</h2>
      <p>
        育てたのは山形県農業総合研究センター水田農業研究所。2012年に雪若丸（山形112号）を母、山形122号を父として交配し、2025年に認定品種となりました。はえぬきの血を引く曾孫にあたります。寒さにも暑さにも強く、収量ははえぬきより約1割多いと報じられています。
      </p>

      <ChartCard
        title="収量の目安（はえぬきを100として）"
        note="報道による目安。千粒重ははえぬきより約2g重く、玄米の見た目の品質も上回ると県は説明しています。"
      >
        <Bar label="はえぬき" value={91} display="100" />
        <Bar label="ゆきまんてん" value={100} display="約110" accent />
      </ChartCard>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["2012年", "交配"],
          ["2025年", "名前の発表・認定品種"],
          ["2026年10月", "プレデビュー"],
          ["2027年秋", "正式デビュー"],
        ].map(([when, what]) => (
          <section key={when} className={CARD}>
            <p className="text-[12px] font-semibold tracking-wide text-[var(--km-accent)]">
              {when}
            </p>
            <p className="mt-1 text-[13px] leading-[1.7]">{what}</p>
          </section>
        ))}
      </div>

      <h2 className={H2}>味の見立て</h2>

      <figure>
        <EditorialArt
          src="/brand-art/articles/yukimanten-table.webp"
          alt="雪景色の窓辺に並ぶ、白飯と焼き魚の食卓"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
        />
      </figure>

      <p>
        正直に書きます。侍米師はまだ炊いて食べていません。県の説明では、炊き上がりの光沢と白さ、味わいが優れ、食味は「はえぬき並〜優る」。白く大きな粒で、しっかりした食感だと伝えられています。
      </p>
      <p>
        甘みや粘り、冷めてからの持ちについては、公式のはっきりした説明をまだ確認できていません。銘柄ページの数値は、大粒・白さ・しっかりした食感を4、その他を3前後に置いた推定です。雪若丸の説明をそのまま借りてはいません。実際に炊いたら見直します。
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <section className={CARD}>
          <p className="text-[12px] font-semibold tracking-wide text-[var(--km-accent)]">
            向く人・場面
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-[1.85]">
            <li>白く大きな粒で、しっかり食べたい</li>
            <li>焼き魚や煮物など、毎日の献立の主役に</li>
            <li>つや姫・雪若丸より気軽に、日常使いしたい</li>
          </ul>
        </section>
        <section className={CARD}>
          <p className="text-[12px] font-semibold tracking-wide text-[var(--km-muted)]">
            物足りないかもしれない人
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-[1.85]">
            <li>強い甘みと粘りで食べさせる米が好き</li>
            <li>今すぐ全国で買いたい（2026年産は少量です）</li>
          </ul>
        </section>
      </div>

      <h2 className={H2}>毎日の米として、広がる準備</h2>
      <p>
        山形では、県内の作付の約6割をはえぬきが占めてきました。ゆきまんてんは、その日常の座を受け継ぐ位置づけです。価格帯はつや姫・雪若丸より下で、毎日食べられる米として育てていく計画だと報じられています。県の2026年度の導入推進事業は、当初予算案で3,049万円、補正分を含めた概要では40,494千円とされています。小学校の給食での先行提供も始まっています。
      </p>

      <h2 className={H2}>どこで買えるか</h2>
      <p>
        2026年産は約130トンと少なく、県内の一部店舗が中心です。2027年秋の正式デビューで作付が約700haまで広がれば、手に取る機会も増えるはずです。
      </p>
      <p>
        <DoguAmazonLink item="yukimanten" query="ゆきまんてん 米 山形県産 白米" />
      </p>
      <p>
        銘柄の詳細と味わいの位置は
        <Link href="/library/yukimanten" className={LINK}>
          ゆきまんてんの銘柄ページ
        </Link>
        へ。好みに合う米は
        <Link href="/shindan" className={LINK}>
          侍米師の米診断
        </Link>
        で探せます。
      </p>

      <h2 className={H2}>出典</h2>
      <ul className="list-disc space-y-1 pl-5 text-[13px] leading-[1.85]">
        <li>
          <a href="https://www.pref.yamagata.jp/documents/49541/04_yukimanten_tokusei.pdf" className={LINK}>
            山形県「ゆきまんてんの特性」（PDF）
          </a>
          （2026年12月14日確認）
        </li>
        <li>
          <a href="https://www500.pref.yamagata.jp/140036/kensanmai/20261010yukimantenpredebut.html" className={LINK}>
            山形県「ゆきまんてんプレデビュー」
          </a>
          （2026年12月14日確認）
        </li>
        <li>
          <a href="https://www.pref.yamagata.jp/020026/kensei/governor/explanation/chijisetsumei2026/sep_regular.html" className={LINK}>
            山形県 知事定例記者会見（2026年9月）
          </a>
          （2026年12月14日確認）
        </li>
        <li>
          <a href="https://newsdig.tbs.co.jp/articles/-/1878975?display=1" className={LINK}>
            TBS NEWS DIG 名称発表の報道
          </a>
          （2025年4月）
        </li>
        <li>
          <a href="https://www.asahi.com/articles/ASV344CPPV34UZHB001M.html?iref=pc_photo_gallery_breadcrumb" className={LINK}>
            朝日新聞 作付計画と予算の報道
          </a>
          （2026年）
        </li>
      </ul>
    </LegalShell>
  );
}
