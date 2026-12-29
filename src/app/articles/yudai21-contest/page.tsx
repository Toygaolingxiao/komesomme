import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { FOCUS } from "@/components/matrix/shared";

const TITLE =
  "品評会の王者は、大学の試験田から来た――ゆうだい21が今年も圧勝した話";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "国内最大級のコメ品評会で、宇都宮大学発のゆうだい21が金賞18点中13点を占めました。昨年の12点に続く圧勝の数字と、侍米師の見方をまとめます。",
  alternates: { canonical: "/articles/yudai21-contest" },
  openGraph: {
    url: "/articles/yudai21-contest?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "国内最大級のコメ品評会で、宇都宮大学発のゆうだい21が金賞18点中13点を占めました。昨年の12点に続く圧勝の数字と、侍米師の見方をまとめます。",
    images: [{ url: "/brand-art/articles/og-cards-v2/yudai21-contest.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [{ url: "/brand-art/articles/og-cards-v2/yudai21-contest.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";

const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;

const SOURCES = [
  {
    label: "米・食味鑑定士協会「第28回 米・食味分析鑑定コンクール：国際大会 受賞者一覧」（2026年12月5・6日開催）",
    href: "https://www.syokumikanteisi.gr.jp/kon-28/download/result28.pdf",
  },
  {
    label: "日本農業新聞「『ゆうだい21』圧勝 米・食味分析鑑定コン 国際総合金賞18点」（2026年12月6日）",
    href: "https://www.agrinews.co.jp/news/index/423725",
  },
  {
    label: "福島民友新聞「須賀川で米・食味分析鑑定コンクール 国際総合部門で福島県3人が金賞に輝く」（2026年12月6日）",
    href: "https://www.minyu-net.com/news/detail/2026120609160758094",
  },
  {
    label: "朝日新聞「品評会で他品種を圧倒する『奇跡のコメ』 味のカギは南アジアにあり」（2025年12月13日）",
    href: "https://www.asahi.com/articles/ASTDC218STDCUUHB008M.html",
  },
  {
    label: "下野新聞「宇都宮大開発の『ゆうだい21』が最多金賞 国内最大級のコメ品評会で3年連続」（2025年12月19日）",
    href: "https://www.shimotsuke.co.jp/articles/-/1251967",
  },
  {
    label: "JAcom 農業協同組合新聞「第27回『米・食味鑑定コンクール』国際大会 金賞は18生産者」（2025年12月9日）",
    href: "https://www.jacom.or.jp/articles/251209-86208",
  },
  {
    label:
      "宇都宮大学「宇都宮大学発の水稲品種『ゆうだい21』のゲノムを解読」（2025年12月3日発表、2026年1月22日修正）",
    href: "https://udai21.utsunomiya-u.ac.jp/pdf/udai21_20260122.pdf",
  },
  {
    label:
      "マイナビ農業「中山間米産地の救世主！？ 国立大学発の水稲品種『ゆうだい21』は個性で勝負する」（2026年3月26日）",
    href: "https://agri.mynavi.jp/2026_03_26_475726/",
  },
  {
    label:
      "つくばみらい市「第27回 米・食味分析鑑定コンクール：国際大会 in つくばみらい」（2025年大会案内・審査方法）",
    href: "https://www.city.tsukubamirai.lg.jp/jyumin/shigoto-sangyou-nougyou/nougyou/page005778.html",
  },
  {
    label: "宇都宮大学農学部附属農場「農学部附属農場」（品種名の由来）",
    href: "https://agri.mine.utsunomiya-u.ac.jp/hpj/deptj/farm/keiei.html",
  },
];

export default function Yudai21ContestArticlePage() {
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="shin-hinshu" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月8日（12月9日更新）</p>

      <figure>
        <EditorialArt
          src="/brand-art/brands/yudai21.webp"
          alt="ゆうだい21"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p>
        国内最大級のコメ品評会「米・食味分析鑑定コンクール国際大会」。今年の第28回は12月5日と6日、福島県須賀川市で開かれ、海外からの出品も含めて5,288点が集まりました。最高賞にあたる国際総合部門の金賞18点のうち、ゆうだい21が13点を占めました。コシヒカリは4点、新之助が1点。日本農業新聞が「圧勝」と見出しを打ったのも、無理のない数字です。ゆうだい21の受賞数トップは、これで4年連続になりました。
      </p>

      <section className="space-y-2">
        <h2 className={H2}>昨年は、金賞18点のうち12点</h2>
        <p>
          驚くのは、これが今年だけの話ではないことです。昨年の第27回大会（2025年12月、茨城県つくばみらい市）では、出品5,070点の中から選ばれた金賞18点のうち、ゆうだい21が12点を占めました。長らく品評会の主役だったコシヒカリは2点にとどまり、ゆうだい21の受賞数トップは3年連続でした。
        </p>
        <p>
          品評会の王座は、もう入れ替わったと言っていいでしょう。昨年12点、今年13点。金賞の7割前後を一つの品種が占める状態が続いています。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className={H2}>ゆうだい21とは何者か</h2>
        <p>
          ゆうだい21は、宇都宮大学農学部で育成された品種です。国立大学が単独で開発して品種登録した初めての水稲とされます。きっかけは1990年、附属農場の試験水田で姿の違う株が見つかったことでした。選抜を重ねて2010年に品種登録されています。名前は、雄大な稲の姿と、宇都宮大学の愛称「うだい」に由来します。
        </p>
        <p>
          長くコシヒカリの突然変異と考えられてきましたが、2025年に公表されたゲノム解析では、南アジアのアウス型イネを母系、コシヒカリを父系とする交配に由来する可能性が高いと報告されています。大学の試験田の片隅にあった一株が、遠い土地の血を引いていた可能性が見えてきました。
        </p>
        <figure>
          <EditorialArt
            src="/brand-art/prefectures/tochigi.webp"
            alt="栃木県の風景"
            className="aspect-[16/9] w-full"
            sizes="(min-width: 640px) 40rem, 100vw"
          />
        </figure>
        <p>
          KomeSommeの味わい指標では、旨み・余韻・コクがいずれも最高の5。噛むほどに旨みが広がる、厚みのある大粒の米です（甘み・粘り・粒の大きさ・冷めてからの持ちは4）。種子は2025年12月時点までに、47都道府県の約1,300の農家などへ販売されていました。高温にも強いとされる品種です。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className={H2}>侍米師の見方</h2>
        <p>
          品評会の金賞は、その審査の土俵で一番だった、という意味です。審査は食味分析計や味度計による数値の審査を経て、最終的には炊いた米を食べ比べる官能審査で決まります。白飯そのものの粘り・甘み・旨みの厚さが伝わりやすい土俵で、ゆうだい21はその物差しで最も強い米です。
        </p>
        <p>
          でも、おいしさの方向は一つではありません。旨みとコクのある米が好きな人や、すき焼き・肉料理など味のしっかりしたおかずの食卓には合います。一方、すっきりした後味や粒立ちを好む人にとっては、王者の米が自分の米とは限りません。カレーには粒立ちのいい
          <Link href="/library/seiten-no-hekireki" className={LINK}>
            青天の霹靂
          </Link>
          、刺身には主張しすぎない
          <Link href="/library/sasanishiki" className={LINK}>
            ササニシキ
          </Link>
          のように、料理と好みで選ぶのが、侍米師の考え方です。
        </p>
        <p>
          ゆうだい21の味わいと炊き方は、
          <Link href="/library/yudai21" className={LINK}>
            銘柄ページ
          </Link>
          にまとめています。自分の好みに合う米を探したい方は、
          <Link href="/shindan" className={LINK}>
            侍米師の診断
          </Link>
          をどうぞ。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className={H2}>出典</h2>
        <ul className="space-y-1.5 text-[12px] leading-relaxed text-[var(--km-muted)]">
          {SOURCES.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`underline-offset-4 hover:underline ${FOCUS}`}
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </LegalShell>
  );
}
