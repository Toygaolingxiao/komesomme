import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "味わい評価の考え方",
  description:
    "KomeSomme の12指標が何を測り、どう付けているか。食味ランキングとの違いも説明します。",
  alternates: { canonical: "/ratings" },
  openGraph: {
    url: "/ratings?card=v2",
    type: "website",
    locale: "ja_JP",
    title: "味わい評価の考え方",
    description: "KomeSomme の12指標が何を測り、どう付けているか。食味ランキングとの違いも説明します。",
    images: [{ url: "/brand-art/pages/og-cards-v2/ratings.jpg", width: 1200, height: 630, alt: "KomeSomme 味わい評価", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: "味わい評価の考え方",
    description: "KomeSomme の12指標が何を測り、どう付けているか。食味ランキングとの違いも説明します。",
    images: [{ url: "/brand-art/pages/og-cards-v2/ratings.jpg", width: 1200, height: 630, alt: "KomeSomme 味わい評価", type: "image/jpeg" as const }],
  },
};

const H2 = "font-serif text-lg font-semibold text-[var(--km-ink)]";

export default function RatingsPage() {
  return (
    <LegalShell title="味わい評価の考え方">
      <p>
        このサイトの銘柄ページに出てくる「甘み5」「粒立ち3」のような数字は、KomeSomme
        の編集評価です。全110銘柄で同じ物差しにそろえてあります。銘柄同士を比べるための、サイト内専用の物差しだと思ってください。
      </p>

      <section className="space-y-2">
        <h2 className={H2}>12の指標</h2>
        <p>
          測っているのは次の12項目で、すべて1から5の5段階です。甘み／粘り／粒立ち（かたさ）／コク／香り／旨み／冷めてからの持ち／油との相性／余韻／タレの絡み／粒の大きさ／すっきり感。
        </p>
        <p>
          たとえば甘みの5は「甘さの絶対量」ではなく、このサイトに載っている110銘柄の中で甘みが強い側にいる、という相対的な位置です。だから数字は、単独で眺めるより銘柄同士で比べたときに意味を持ちます。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className={H2}>どうやって付けているか</h2>
        <p>
          材料は公開情報です。品種登録に記録された特性、産地の自治体やJAが公表している品種説明、炊飯器メーカーが公開している銘柄別の炊き方解説などを突き合わせ、12の物差しに落とし込んでいます。産地品種ごとの食味ランキングの結果も、その年の事実として参照します。
        </p>
        <p>
          新しい公表資料で前提が変われば、文章と数字の両方を見直します。品種の系譜や登録年で誤りが見つかったときは、正した内容を更新情報に残しています。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className={H2}>味わいマップの読み方</h2>
        <p>
          トップページの味わいマップは、横軸が甘み、縦軸が粒立ち（かたさ）です。各銘柄の点は、その2つの指標から置いています。近くにある銘柄同士は、食べたときの性格が似ています。遠い銘柄は、性格がはっきり違います。「いつもの米と正反対のもの」「似ているけれど少しだけ違うもの」を探す道具として使ってください。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className={H2}>食味ランキングとの関係</h2>
        <p>
          日本穀物検定協会の食味ランキング（特A・Aなど）は、このサイトの評価とは別の、外部の結果です。当サイトでは、特Aは「どの産地品種が・何年産で」受けたかを事実として記録するだけにとどめ、自分の指標に混ぜることはしません。特Aだから甘み5、という付け方はしていません。
        </p>
        <p>
          また、12の指標を合計した総合順位や、価格の安い順の並びは作りません。特集ページの顔ぶれは「この料理のときに」「この季節に」という場面からの編集上の選定で、順位ではありません。
        </p>
        <p>
          読みものでは、売れ行きや話題性をもとに順位を付けることがあります。物差しは記事ごとに書いていて、味わいの優劣を決めるものではありません。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className={H2}>最後に</h2>
        <p>
          同じ銘柄でも、産地の地区、収穫年、精米からの日数、炊き方で味は動きます。数字で候補を絞り、最後は2kgの袋で試してみるのが、いちばん確実な選び方です。炊き方の目安は各銘柄ページに置いてあります。
        </p>
      </section>
    </LegalShell>
  );
}
