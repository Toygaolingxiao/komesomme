import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { BrandThumb } from "@/components/editorial/BrandThumb";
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
    url: "/articles/furusato-december?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "ふるさと納税の返礼品で米を選ぶなら、寄附先は産地の自治体。産地の顔8銘柄を味わいの違いで並べました。",
    images: [{ url: "/brand-art/articles/og-cards-v2/furusato-december.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [{ url: "/brand-art/articles/og-cards-v2/furusato-december.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;

const PICKS = [
  {
    id: "akitakomachi",
    note: "秋田が選抜を続けて1984年に出した定番で、名前は小野小町から。入口は香りで、甘み・粘り・粒感はどれも中ほど、突出した個性より釣り合いで食べさせる味です。タレの絡みも中ほどにあり、出汁や味噌、漬物の味を受け止めるので、納豆の朝ごはんから煮魚の夕ごはんまで献立を選びません。令和7年産は秋田県南地区が特A、県北・県央はAと、同じ品種でも地区と年で評価が動きます。自治体の選択肢が多いぶん、比べる楽しみもあります。",
  },
  {
    id: "yumepirika",
    note: "北海道を代表する品種の一つで、名前は「夢」とアイヌ語で美しいを意味する「ピリカ」から。低アミロースで粘りが強く、甘みとコクも前に出ます。粒を立てる米ではなく、もちもちしたまとまりで食べさせる型です。冷めても硬くなりにくいので、塩おにぎりや弁当にしても炊きたてとの差が小さく済みます。令和7年産も特A。もちっとしたごはんが好きな家庭には、本命と言える一袋です。",
  },
  {
    id: "tsuyahime",
    note: "山形県が認定生産者と特別栽培に絞って守るフラッグシップで、食味ランキングの特Aは令和7年産で16年連続16回目になりました。炊き上がりは白く粒ぞろいで、名前の通りのつやが持ち味。旨みが芯にあり、甘みも上品に乗って、噛むほどに味が厚くなります。出汁のきいた献立と合わせると、米とおかずの旨みが重なります。冷めても味が落ちにくいので、弁当にも回せます。",
  },
  {
    id: "shinnosuke",
    note: "新潟県が約20万株の中から選び、コシヒカリと並ぶトップブランドに据えた大粒品種です。粒が大きく、表面はしっかりして粒がほどけるのに粘りも強いという、それまでの新潟米にない組み合わせが持ち味。甘みとコクも厚く、粘りで押すコシヒカリとは違う方向の味です。冷めても硬くなりにくく、おにぎりでも粒の輪郭が残ります。粒そのものを楽しみたい人に向きます。",
  },
  {
    id: "seiten-no-hekireki",
    note: "青森県初の特Aを取った、津軽の限られた田んぼだけで作られる県の新しい顔です。すっきり感が強く、甘みは控えめで後味が短く切れるため、魚介の甘みと競いません。粒立ちも際立ち、ほぐしたときの香りと粒の輪郭が献立を引き立てます。焼き魚や刺身など、主菜の味を邪魔したくない食卓に向きます。もちっとした粘りを求める人には、物足りなく感じられるかもしれません。",
  },
  {
    id: "ginga-no-shizuku",
    note: "岩手のオリジナル品種として初めて特Aを取り、県中地区では8年連続の評価です。炊き上がりは白く、粒がそろい、名の「しずく」はそのつやと白さから取られました。味は軽やかで澄んだ粒立ちの側にあり、甘みが穏やかに乗って後味は残りません。日常にも贈答にも回せる、評価の安定感が魅力です。濃い味のおかずより、素材の味を活かす献立と合わせたい米です。",
  },
  {
    id: "ichihomare",
    note: "コシヒカリが生まれた福井県が、20万の候補から選び抜いたポストコシヒカリです。名前は全国から集まった10万件超の案から選ばれました。炊き上がりの白さとつやが第一の特徴で、旨みと余韻の厚みがあります。もっちりした粘りの中に粒立ちも感じられるのが変わったところで、噛み進めるとコシヒカリよりやさしい甘みが広がります。特Aは通算6回、令和7年産まで4年連続です。",
  },
  {
    id: "mori-no-kumasan",
    note: "熊本県が単独で育てた最初の品種で、ヒノヒカリとコシヒカリの子です。両親譲りの粘りと甘みで、もっちりした口当たりにまとまります。香り・余韻・旨みの均衡が取れていて、炊き上がりの香りがあり、献立を選びません。平成24年産では食味ランキングの総合評価で全国のトップに立った年もあります。九州らしい粘りと甘みの組み合わせを楽しみたい人に向きます。",
  },
];

export default function FurusatoDecemberArticlePage() {
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="kisetsu" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月11日</p>

      <figure>
        <EditorialArt
          src="/brand-art/articles/furusato-december.webp"
          alt="冬の棚田と米袋"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p>
        12月は、ふるさと納税の駆け込みの季節です。その年の控除に使う寄附は12月31日まで。返礼品で米を選ぶ良さは、寄附先がそのまま産地の自治体になることです。応援したい産地と、食べたい味が、同じ軸で選べます。
      </p>
      <p>
        産地の顔と言える8銘柄を、侍米師の選定順に並べました。物差しは、ふるさと納税ポータルの返礼品ランキングでの登場頻度と、味の分かりやすさ。上位3銘柄は大手ポータルの上位に繰り返し現れる米で、その下は味の見立てで並べています。粘りと甘みが前に出る型か、粒立ちとすっきり感の型か——好みがはっきりしている人は、順位より味型を優先してください。寄附額は1万円前後からが多く、届く量は自治体と年度で変わります。食べきれる量で選ぶのが大事です。
      </p>

      {PICKS.map((pick, index) => {
        const rice = findRiceProfile(pick.id);
        if (!rice) return null;
        const indicators = [
          { label: "甘み", value: rice.sweetness },
          { label: "粘り", value: rice.stickiness },
          { label: "すっきり", value: rice.clarity },
        ];
        return (
          <section
            key={pick.id}
            className="rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface)] p-4 sm:p-5"
          >
            <div className="flex items-start gap-4">
              <BrandThumb
                id={rice.id}
                name={rice.name}
                region={rice.region}
                prefecture={rice.prefecture}
                className="aspect-[4/3] w-24 shrink-0 rounded-xl sm:w-32"
                sizes="8rem"
              />
              <div className="min-w-0">
                <p className="text-[12px] font-semibold tracking-wide text-[var(--km-accent)]">
                  {index + 1}位
                </p>
                <h2 className={H2}>
                  {rice.name}
                  <span className="ml-2 text-[13px] font-normal text-[var(--km-muted)]">
                    {rice.prefecture}
                  </span>
                </h2>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--km-muted)]">
                  {indicators.map((ind) => (
                    <span key={ind.label} className="inline-flex items-center gap-1.5">
                      {ind.label}
                      <span aria-hidden className="tracking-[0.15em] text-[var(--km-gold)]">
                        {"●".repeat(ind.value)}
                        <span className="text-[var(--km-border)]">
                          {"●".repeat(5 - ind.value)}
                        </span>
                      </span>
                    </span>
                  ))}
                </div>
                {rice.best_match_dishes.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {rice.best_match_dishes.slice(0, 3).map((dish) => (
                      <span
                        key={dish}
                        className="rounded-full bg-[var(--km-surface-warm)] px-2 py-0.5 text-[11px] text-[var(--km-brown)]"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
            <p className="mt-3 leading-[1.9]">{pick.note}</p>
            <p className="mt-2 text-[13px]">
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
