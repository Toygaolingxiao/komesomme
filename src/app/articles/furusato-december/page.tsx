import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { ShopLinksStrip } from "@/components/ShopLinksStrip";
import { findRiceProfile } from "@/data/rice/catalog";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "12月、ふるさと納税の米ランキング――侍米師が選ぶ産地の顔8銘柄";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "ふるさと納税の返礼品で米を選ぶなら、寄附先は産地の自治体。粘り系から粒立ち系まで、産地の顔8銘柄を味わいの違いで並べました。締切は12月31日。",
  alternates: { canonical: "/articles/furusato-december" },
  openGraph: {
    title: TITLE,
    description:
      "ふるさと納税の返礼品で米を選ぶなら、寄附先は産地の自治体。産地の顔8銘柄を味わいの違いで並べました。",
    images: ["/brand-art/collections/furusato-nozei.webp"],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;

const PICKS = [
  {
    id: "akitakomachi",
    note: "秋田の定番。粘りと甘みのバランス型で、毎日の常備に向きます。迷ったら外れにくい一本。",
  },
  {
    id: "yumepirika",
    note: "北海道の顔。粘りと甘みがいちばん前に出る一本で、返礼品でも定番の位置にいます。もちっとしたごはんが好きな家庭の本命です。",
  },
  {
    id: "tsuyahime",
    note: "山形の艶と甘み。冷めても味が落ちにくく、弁当やおにぎりにも回せます。",
  },
  {
    id: "shinnosuke",
    note: "新潟の大粒系。粒そのものを楽しむ食べ方に向きます。",
  },
  {
    id: "seiten-no-hekireki",
    note: "青森の粒立ち系。甘さ控えめで、焼き魚や和食の邪魔をしません。すっきりした後味が好みならこちら。",
  },
  {
    id: "ginga-no-shizuku",
    note: "岩手の新顔。粒の張りと、すっきりした甘みの組み合わせです。",
  },
  {
    id: "ichihomare",
    note: "福井の粘り系。甘みが前に出る、もちっとした食感です。",
  },
  {
    id: "mori-no-kumasan",
    note: "熊本の顔。粘りと甘みの九州らしい組み合わせです。",
  },
];

export default function FurusatoDecemberArticlePage() {
  return (
    <LegalShell title={TITLE}>
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月11日</p>

      <figure>
        <EditorialArt
          src="/brand-art/collections/furusato-nozei.webp"
          alt="ふるさと納税の米"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
        <figcaption className="mt-2 text-[12px] text-[var(--km-muted)]">
          ふるさと納税で、産地の米を選ぶ（挿絵）
        </figcaption>
      </figure>

      <p>
        12月は、ふるさと納税の駆け込みの季節です。その年の控除に使う寄附は12月31日までに完了させる必要があり、年末は申込みが集中します。返礼品で米を選ぶ良さは、寄附先がそのまま産地の自治体になること。応援したい産地と、食べたい味が、同じ軸で選べます。
      </p>
      <p>
        ここでは産地の顔と言える8銘柄を、侍米師の選定順に並べました。順位の物差しは、ふるさと納税ポータルの返礼品ランキングでの登場頻度と、味の分かりやすさです。あきたこまち・ゆめぴりか・つや姫は大手ポータルの上位に繰り返し現れる銘柄で、その下は侍米師の味の見立てで並べました。粘りと甘みが前に出る型か、粒立ちとすっきり感の型か——好みがはっきりしている人は、順位より味型を優先してください。寄附額は1万円前後からが多く、届く量は自治体と年度で変わります。食べきれる量で選ぶのが大事です。
      </p>

      {PICKS.map((pick, index) => {
        const rice = findRiceProfile(pick.id);
        if (!rice) return null;
        return (
          <section key={pick.id} className="space-y-2">
            <h2 className={H2}>
              {index + 1}位　{rice.name}（{rice.prefecture}）
            </h2>
            <p>{pick.note}</p>
            <p className="text-[13px]">
              <Link href={`/library/${pick.id}?shop=furusato`} className={LINK}>
                {rice.name}の銘柄ページで詳しく見る
              </Link>
            </p>
            <ShopLinksStrip rice={rice} variant="compact" disclosure="pr" />
          </section>
        );
      })}

      <p className="text-[12px] text-[var(--km-muted)]">
        参考：
        <a
          href="http://furusato.jreast.co.jp/furusato/ranking/cate20/?price_max=0&price_min=10001"
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          JRE MALLふるさと納税「米・パンのふるさと納税返礼品ランキング」
        </a>
        （2026年12月11日確認）。順位はポータルでの登場頻度と味の見立てによる侍米師の選定で、販売数の順位ではありません。
      </p>
      <p>
        8銘柄の並びと選び方の目安は、
        <Link href="/collections/furusato-nozei" className={LINK}>
          ふるさと納税の特集ページ
        </Link>
        にもまとめています。味の好みから逆に探すなら、
        <Link href="/shindan" className={LINK}>
          侍米師の米診断
        </Link>
        をどうぞ。締切は12月31日、手続きは早めに。
      </p>
    </LegalShell>
  );
}
