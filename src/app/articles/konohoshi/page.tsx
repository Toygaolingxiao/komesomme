import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { DoguAmazonLink } from "@/components/editorial/DoguAmazonLink";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "兵庫の新しい星――コ・ノ・ホ・シがキヌヒカリと入れ替わる話";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "兵庫県とJAグループ兵庫が9年で育てた高温に強い新品種コ・ノ・ホ・シ。2025年に約146haで出道し、2026年は約1,500haへ。キヌヒカリ全面置き換えを目指す米の来歴と味の見立てです。",
  alternates: { canonical: "/articles/konohoshi" },
  openGraph: {
    title: TITLE,
    description:
      "兵庫県とJAグループ兵庫が9年で育てた高温に強い新品種コ・ノ・ホ・シ。キヌヒカリ全面置き換えを目指す米の来歴と味の見立てです。",
    images: ["/brand-art/articles/konohoshi.webp"],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;

export default function KonohoshiArticlePage() {
  return (
    <LegalShell title={TITLE}>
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
        兵庫県の主力品種キヌヒカリが、静かに退場の準備をしています。代わりに立つのは、2025年に出道したばかりのコ・ノ・ホ・シ。県とJAグループ兵庫が共同で育てた、夏の暑さに強い新品種です。出道初年の作付は約146haでしたが、2026年には約1,500haとおよそ10倍に広がり、最終的にはキヌヒカリの約4,500haを全面置き換える計画だと報じられています。新しい米が一県の顔を替える過程を、最初から見られる機会はそう多くありません。
      </p>

      <h2 className={H2}>なぜキヌヒカリでは駄目になったのか</h2>
      <p>
        理由は暑さです。登熟期に高温が続くと、米粒が白く濁る白未熟粒が増え、一等米の比率が落ちます。県の資料を引いた報道では、2014年から2023年の10年間で一等米比率は全国平均78.4%に対し兵庫県は57.2%、キヌヒカリ単体では36.6%にとどまったとされます。主力品種の品質が年ごとにぶれるのは、農家にとっても流通にとっても重い問題でした。
      </p>
      <p>
        そこで県とJAグループ兵庫は2016年に共同研究を始めました。通常14年かかる品種育成を、温室で年に2回栽培する工夫で9年に短縮し、約1万の系統から1系統に絞り込んだと報じられています。親は、福井県の「越南243号」と、鹿児島県の高温耐性系統「西南151号」。名前の「コノ」は兵庫という地を自分事としてとらえる共感、「ホシ」は地域や環境、土地そのものを指すと県は説明しています。
      </p>

      <h2 className={H2}>数字で見る強さ</h2>
      <p>
        高温耐性は「強」と評価され、キヌヒカリの「やや弱」とは対照的です。高温条件での整粒率は76.1%対56.6%と、県資料を引いた報道にあります。出道初年の2025年産は一等米比率89.3%で、暑い年でも粒がそろうことがまず示されました。2026年は正式普及の年と位置づけられ、県内の量販店やJA直売所に加え、学校給食への供給も始まっていると県は発表しています。
      </p>

      <h2 className={H2}>味はどう見立てるか</h2>
      <p>
        正直に書きます。侍米師はまだこの米を炊いて食べていません。以下は公式の説明からの見立てです。協議会や県の説明では「ほど良い甘みともちもちとした食感、おかずとの相性が良く、冷めてもおいしい」とされ、食味はキヌヒカリより優ると位置づけられています。
      </p>
      <p>
        この説明から推定するなら、甘みは中ほどよりやや上、粘りはやや強め、冷めてからの持ちも良い側でしょう。突出した個性で押す米ではなく、毎日の献立に寄り添う日常米の設計に見えます。おにぎりや弁当、冷めても食べる場面に向くはずです。逆に、粒立ちの際立つすっきりした米が好きな人、強い甘みとコクを求める人には、物足りなく感じられる可能性があります。実際に炊いて確かめたら、この記事を更新します。
      </p>

      <h2 className={H2}>どこで買えるか</h2>
      <p>
        供給はまず兵庫県内が中心で、県内量販店、JA直売所、ふるさと納税の返礼品などが入口です。県外ではまだ見つけにくい段階ですが、作付が広がるにつれて流通も増える見込みです。通販で探す場合はこちらからどうぞ。
      </p>
      <p>
        <DoguAmazonLink item="konohoshi" query="コ・ノ・ホ・シ 米 兵庫県産 白米" />
      </p>
      <p>
        兵庫の米全体の顔ぶれは
        <Link href="/discover" className={LINK}>
          ピックアップ
        </Link>
        から、自分の好みに合う米は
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
