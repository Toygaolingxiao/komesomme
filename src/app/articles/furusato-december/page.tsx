import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { BrandThumb } from "@/components/editorial/BrandThumb";
import { ShopLinksStrip } from "@/components/ShopLinksStrip";
import { findRiceProfile } from "@/data/rice/catalog";
import { FOCUS } from "@/components/matrix/shared";
import { furusatoDeadline } from "@/lib/editorial/jst";

/** Deadline countdown follows the Tokyo calendar. */
export const revalidate = 600;

const TITLE = "12月、ふるさと納税の米ランキング――侍米師が選ぶ産地の顔8銘柄";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "ふるさと納税の返礼品で米を選ぶなら、寄附先は産地の自治体。粘り系から粒立ち系まで、産地の顔8銘柄を味わいの違いで並べました。今年の枠で選ぶ一袋の目安にどうぞ。",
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
    note: "名前の由来は小野小町。1984年に秋田が世に出してから40年、朝の納豆にも夜の煮魚にも顔を出す、食卓の常連です。甘みも粘りも真ん中で、出汁と味噌と漬物の味をきれいに受け止めます。令和7年産は秋田県南が特A。自治体の数が多いので、同じあきたこまちでも寄附先で比べる楽しみがあります。迷ったら、まずここから。",
  },
  {
    id: "yumepirika",
    note: "「ピリカ」はアイヌ語で美しい。低アミロースの粘りと甘みで、炊きたてはもちもち、冷めても硬くなりにくい。塩おにぎりにすると本領が出ます。令和7年産も特A。もちっとしたごはんが好きな家には、文句なしの本命です。",
  },
  {
    id: "tsuyahime",
    note: "山形が認定生産者と特別栽培に絞って守る旗艦。特Aは令和7年産で16年連続。炊き上がりの白さとつや、噛むほど厚くなる旨み。出汁の献立と合わせると、米とおかずの旨みが重なって一段上がります。弁当に回しても味が落ちにくい。贈り物にしても格好がつく一袋です。",
  },
  {
    id: "shinnosuke",
    note: "新潟が約20万株から選び、コシヒカリの隣に並べた大粒。粒はほどけるのに粘りも強い、という新潟米の新しい組み合わせです。おにぎりでも粒の輪郭が残ります。ごはんそのものを噛んで楽しみたい人へ。",
  },
  {
    id: "seiten-no-hekireki",
    note: "青森県初の特A。津軽の限られた田んぼで作られる、県の新しい顔です。すっきりした後味が短く切れて、焼き魚や刺身の甘みと競いません。主菜を引き立てる役回りが上手い米です。",
  },
  {
    id: "ginga-no-shizuku",
    note: "岩手のオリジナル品種で初めて特Aを取り、県中地区では8年連続。白くそろった粒とつやが名前の由来です。味は軽やか、甘みは穏やか、後味は残らない。日常にも贈答にも回せる安定感が、この米の値打ちです。",
  },
  {
    id: "ichihomare",
    note: "コシヒカリが生まれた福井が、20万の候補から選び抜いた後継。名前は10万件超の公募から。白さとつや、もっちりした粘りの中に粒立ちも感じる不思議な食感で、甘みはコシヒカリよりやさしい。特Aは通算6回、令和7年産まで4年連続です。",
  },
  {
    id: "mori-no-kumasan",
    note: "ヒノヒカリとコシヒカリの子。熊本県が単独で育てた最初の品種です。両親譲りの粘りと甘み、炊き上がりの香り。平成24年産には食味ランキング総合で全国トップに立った年もあります。九州の粘りと甘みを、冬の食卓にどうぞ。",
  },
];

export default function FurusatoDecemberArticlePage() {
  const deadline = furusatoDeadline();
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="kaikata" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月11日（1月1日更新）</p>

      <figure>
        <EditorialArt
          src="/brand-art/articles/furusato-december.webp"
          alt="冬の棚田と米袋"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      {deadline.season === "december" ? (
        <p>
          年末の台所は忙しい。買い出し、掃除、帰省の支度。その合間に、ふるさと納税の枠が残っていたら——米に使うのが一番うまい使い道だと、侍米師は思います。寄附先はそのまま産地の自治体。応援したい土地と、食べたい味が、同じ一袋で決まります。{deadline.sentence}。
        </p>
      ) : (
        <p>
          ふるさと納税の今年の枠、使い道を考えるなら米が一番うまいと、侍米師は思います。寄附先はそのまま産地の自治体。応援したい土地と、食べたい味が、同じ一袋で決まります。{deadline.sentence}。年の早いうちに味型で決めておくと、定期便で一年の食卓に配る手も使えます。
        </p>
      )}
      <p>
        選び方は味型で三つ。もちもちと甘みで押す粘り系、粒が立って後味すっきりの粒立ち系、その真ん中で献立を選ばない釣り合い系。産地の顔8銘柄をこの順に並べました。物差しは大手ポータルの返礼品ランキングでの登場頻度と、味の分かりやすさ。寄附額は1万円前後からが多く、量は自治体で変わります。食べきれる量を選んでください。
      </p>
      <div className="grid gap-2 sm:grid-cols-3">
        {[
          { t: "粘り系", d: "ゆめぴりか・森のくまさん", s: "もちもち、甘み厚め。おにぎりと弁当の味方" },
          { t: "釣り合い系", d: "あきたこまち・つや姫・いちほまれ", s: "献立を選ばない。迷ったらここ" },
          { t: "粒立ち系", d: "新之助・青天の霹靂・銀河のしずく", s: "粒の輪郭とすっきりした後味。魚の日に" },
        ].map((r) => (
          <div key={r.t} className="rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface-warm)] p-3">
            <p className="text-[13px] font-semibold text-[var(--km-brown)]">{r.t}</p>
            <p className="mt-1 text-[13px] font-medium">{r.d}</p>
            <p className="mt-1 text-[12px] text-[var(--km-muted)]">{r.s}</p>
          </div>
        ))}
      </div>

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
            <ShopLinksStrip rice={rice} variant="compact" />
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
        （2026年12月11日確認）。順位はポータルでの登場頻度と味の見立てによる侍米師の選定です。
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
        をどうぞ。買い方の型から決めるなら、<Link href="/articles/furusato-erabikata" className={LINK}>枠の残りで決める、米の返礼品の選び方</Link>もどうぞ。{deadline.season === "december"
          ? "締切は12月31日。今夜のうちに一袋、決めてしまいましょう。"
          : "味型で一袋、今年の食卓の顔を決めましょう。"}
      </p>
    </LegalShell>
  );
}
