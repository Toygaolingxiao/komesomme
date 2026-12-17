import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { DoguAmazonLink } from "@/components/editorial/DoguAmazonLink";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "兵庫の新しい星――コ・ノ・ホ・シ、出道から広がる期待";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "兵庫県とJAグループ兵庫が9年で育てた高温に強い新品種コ・ノ・ホ・シ。2025年に約146haで出道し、2026年は約1,500haへ。主力の座を継いで広がる米の来歴と味の見立てです。",
  alternates: { canonical: "/articles/konohoshi" },
  openGraph: {
    url: "/articles/konohoshi?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "兵庫県とJAグループ兵庫が9年で育てた高温に強い新品種コ・ノ・ホ・シ。主力の座を継いで広がる米の来歴と味の見立てです。",
    images: [{ url: "/brand-art/articles/og-cards-v2/konohoshi.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [{ url: "/brand-art/articles/og-cards-v2/konohoshi.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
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
    <div className="grid grid-cols-[6.25rem_1fr_4.75rem] items-center gap-2 text-[13px]">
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

export default function KonohoshiArticlePage() {
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="shin-hinshu" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月14日</p>

      <figure>
        <EditorialArt
          src="/brand-art/articles/konohoshi.webp"
          alt="棚田と白飯の茶碗"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p>
        兵庫の新しい星、コ・ノ・ホ・シが2025年にデビューしました。
        県とJAグループ兵庫が9年かけて育てた、暑さに強い新品種。主力キヌヒカリの座を継いで、作付は一気に広がっています。
      </p>

      <ChartCard
        title="作付面積の広がり"
        note="2026年は約10倍。将来的には約4,500haまで広げる計画と報じられています。1haは100メートル四方の広さです。"
      >
        <Bar label="2025年 出道" value={3} display="約146ha" />
        <Bar label="2026年" value={33} display="約1,500ha" accent />
        <Bar label="目標" value={100} display="約4,500ha" />
      </ChartCard>

      <h2 className={H2}>暑さに強い米を、兵庫が作った</h2>
      <p>
        登熟期の暑さは、粒を白く濁らせます。兵庫はこの課題に、新しい品種で答えました。暑い年でも品質が安定すれば、農家も流通も安心して作れます。
      </p>

      <ChartCard
        title="一等米比率（2014–2023年）"
        note="県の資料を引いた報道による。これが新品種開発の出発点でした。"
      >
        <Bar label="全国平均" value={78.4} display="78.4%" />
        <Bar label="兵庫県" value={57.2} display="57.2%" />
        <Bar label="キヌヒカリ" value={36.6} display="36.6%" accent />
      </ChartCard>

      <h2 className={H2}>14年かかる育成を、9年で</h2>

      <figure>
        <EditorialArt
          src="/brand-art/articles/konohoshi-greenhouse.webp"
          alt="温室で育つ稲の苗"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
        />
      </figure>

      <p>
        2016年に共同研究を開始。温室で年に2回栽培し、約1万系統から1系統に絞り込んだと報じられています。
        親は福井の「越南243号」と、鹿児島の高温耐性系統「西南151号」。
        名前の「コノ」は兵庫を自分事ととらえる共感、「ホシ」は地域や土地そのものだと県は説明しています。
      </p>

      <ChartCard
        title="高温条件での整粒率"
        note="県資料を引いた報道による。高温耐性はコ・ノ・ホ・シが「強」、キヌヒカリは「やや弱」。2025年産の一等米比率は89.3%でした。"
      >
        <Bar label="コ・ノ・ホ・シ" value={76.1} display="76.1%" accent />
        <Bar label="キヌヒカリ" value={56.6} display="56.6%" />
      </ChartCard>

      <p>
        2026年は正式普及の年。県内の量販店やJA直売所に並び、学校給食への供給も始まっていると県は発表しています。地元の子どもたちが地元の新しい米を食べる。いい広がり方です。
      </p>

      <h2 className={H2}>味の見立て</h2>

      <figure>
        <EditorialArt
          src="/brand-art/articles/konohoshi-onigiri.webp"
          alt="おにぎりと弁当箱の白飯"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
        />
      </figure>

      <p>
        正直に書きます。侍米師はまだ炊いて食べていません。公式の説明は「ほど良い甘みともちもち、おかずとの相性が良く、冷めてもおいしい」。食味はキヌヒカリより優ると位置づけられています。
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <section className={CARD}>
          <p className="text-[12px] font-semibold tracking-wide text-[var(--km-accent)]">
            向く人・場面
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-[1.85]">
            <li>毎日の献立に寄り添う日常米がほしい</li>
            <li>おにぎり・弁当など、冷めても食べる場面</li>
            <li>甘み中上・粘りやや強めが好み（推定）</li>
          </ul>
        </section>
        <section className={CARD}>
          <p className="text-[12px] font-semibold tracking-wide text-[var(--km-muted)]">
            物足りないかもしれない人
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-[1.85]">
            <li>粒立ちの際立つ、すっきりした米が好き</li>
            <li>強い甘みとコクを求める</li>
          </ul>
        </section>
      </div>

      <p>実際に炊いて確かめたら、この記事を更新します。</p>

      <h2 className={H2}>どこで買えるか</h2>
      <p>
        まず兵庫県内が中心です。県内量販店、JA直売所、ふるさと納税の返礼品。作付が広がるにつれて、県外でも手に取りやすくなる見込みです。
      </p>
      <p>
        <DoguAmazonLink item="konohoshi" query="コ・ノ・ホ・シ 米 兵庫県産 白米" />
      </p>
      <p>
        銘柄の詳細と味わいの位置は
        <Link href="/library/konohoshi" className={LINK}>
          コ・ノ・ホ・シの銘柄ページ
        </Link>
        へ。兵庫の米の顔ぶれは
        <Link href="/discover" className={LINK}>
          ピックアップ
        </Link>
        から、好みに合う米は
        <Link href="/shindan" className={LINK}>
          侍米師の米診断
        </Link>
        で探せます。
      </p>

      <h2 className={H2}>出典</h2>
      <ul className="list-disc space-y-1 pl-5 text-[13px] leading-[1.85]">
        <li>
          <a href="https://web.pref.hyogo.lg.jp/nk12/originalrice.html" className={LINK}>
            兵庫県「兵庫の水稲新品種『コ・ノ・ホ・シ』」
          </a>
          （2026年12月14日確認）
        </li>
        <li>
          <a href="https://hyogo-original-rice.jp/" className={LINK}>
            ひょうご相思相米プロジェクト特設サイト
          </a>
          （2026年12月14日確認）
        </li>
        <li>
          <a href="https://agri.mynavi.jp/2026_05_06_494184/" className={LINK}>
            マイナビ農業「兵庫県20年ぶりの独自品種」
          </a>
          （2026年5月6日）
        </li>
        <li>
          <a href="https://www.kobe-np.co.jp/news/economy/202610/0020935541.shtml" className={LINK}>
            神戸新聞 コ・ノ・ホ・シ正式販売の報道
          </a>
          （2026年10月）
        </li>
      </ul>
    </LegalShell>
  );
}
