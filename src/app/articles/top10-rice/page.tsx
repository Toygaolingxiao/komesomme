import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { ShopLinksStrip } from "@/components/ShopLinksStrip";
import { findRiceProfile } from "@/data/rice/catalog";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "今いちばん売れている米ランキング――侍米師の10銘柄";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "日本の食卓で今いちばん選ばれている米を1位から10位まで。令和7年産の作付割合、店頭と通販の売れ行き、話題性を合わせて侍米師が順位を付けました。コシヒカリから新之助まで、各銘柄の強さと向いている献立つき。",
  alternates: { canonical: "/articles/top10-rice" },
  openGraph: {
    url: "/articles/top10-rice?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "作付・販売・話題で見る、今いちばん売れている米ランキング10銘柄。",
    images: [{ url: "/brand-art/articles/og-cards-v2/top10-rice.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [{ url: "/brand-art/articles/og-cards-v2/top10-rice.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;
const CARD =
  "rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface)] p-4 sm:p-5";

type Pick = {
  rank: number;
  id: string;
  name: string;
  origin: string;
  share: string;
  bar: number;
  hook: string;
  why: string;
  fit: string;
};

const PICKS: Pick[] = [
  {
    rank: 1,
    id: "koshihikari-bl",
    name: "コシヒカリ",
    origin: "新潟ほか全国",
    share: "31.4%",
    bar: 100,
    hook: "日本の米の3割が、この一品種です。",
    why: "令和7年産の作付割合は31.4%で断トツの1位。2位のひとめぼれ（8.5%）の約4倍の田んぼで育ち、スーパーの棚でも外食の厨房でも主役を張り続けています。甘みと粘りの厚さが「米のおいしさ」の物差しそのものになっていて、新品種はまずコシヒカリと比べて語られます。魚沼産はその頂点として別格の人気です。",
    fit: "塩おにぎり、焼き魚、白いごはんを主役にしたい日。",
  },
  {
    rank: 2,
    id: "hitomebore",
    name: "ひとめぼれ",
    origin: "宮城・岩手",
    share: "8.5%",
    bar: 27,
    hook: "東北の日常を支える、作付2位の実力派。",
    why: "作付割合8.5%で全国2位。コシヒカリの子で、甘みはやわらかく、冷めても味が落ちにくいのが持ち味です。弁当とおにぎりの現場で選ばれ続け、家庭でも「毎日炊いて飽きない」位置を守っています。",
    fit: "弁当、おにぎり、毎日の食卓。",
  },
  {
    rank: 3,
    id: "akitakomachi",
    name: "あきたこまち",
    origin: "秋田",
    share: "6.5%",
    bar: 21,
    hook: "小野小町の名を背負う、秋田の顔。",
    why: "作付割合6.5%で4位、人気調査でも常に上位に入る知名度が武器です。粒の張りとほどよい粘りで和食全般に合わせやすく、ふるさと納税の返礼品でも指名買いが多い銘柄。秋田の米といえばまずこの名前が挙がります。",
    fit: "和食全般、きりたんぽ鍋の日にも。",
  },
  {
    rank: 4,
    id: "yumepirika",
    name: "ゆめぴりか",
    origin: "北海道",
    share: "1.7%",
    bar: 6,
    hook: "作付は9位、話題と売れ行きは最上位級。",
    why: "作付割合1.7%と小さいのに、通販のレビュー評価と指名検索では常にトップ争い。北海道が「コシヒカリを超える甘さ」を狙って育てた品種で、強い甘みと粘りがはっきりした個性になっています。贈答と自分へのご褒美、両方で選ばれる米です。",
    fit: "甘いごはんが好きな人、贈り物。",
  },
  {
    rank: 5,
    id: "tsuyahime",
    name: "つや姫",
    origin: "山形",
    share: "1.5%",
    bar: 5,
    hook: "食味ランキング特Aを16年連続で取る、山形の看板。",
    why: "作付割合1.5%から前年より順位を上げて10位に入り、勢いがあります。粒の白さとつや、しっかりした食感が名前の通りで、山形県のブランド戦略の中心。弟分の雪若丸、孫のゆきまんてんへ続く系譜の起点でもあります。",
    fit: "粒の食感を楽しみたい日、すき焼きや肉料理。",
  },
  {
    rank: 6,
    id: "nanatsuboshi",
    name: "ななつぼし",
    origin: "北海道",
    share: "3.5%",
    bar: 11,
    hook: "北海道の食卓の定番、作付5位。",
    why: "作付割合3.5%で全国5位、北海道ではゆめぴりかと並ぶ二枚看板です。甘みと粘りの釣り合いが良く、冷めてもおいしいので弁当需要が厚い。価格と味のバランスで選ぶ家庭の指名が多い米です。",
    fit: "弁当、毎日のごはん、冷めてもおいしく。",
  },
  {
    rank: 7,
    id: "hinohikari",
    name: "ヒノヒカリ",
    origin: "九州・西日本",
    share: "6.7%",
    bar: 21,
    hook: "西日本の田んぼを制する、作付3位。",
    why: "作付割合6.7%で全国3位。九州を中心に西日本の主食用米の柱で、コシヒカリの子らしい甘みと、暑さへの強さを両立しています。東では知名度が低めでも、量と安定感は本物です。",
    fit: "甘辛い味付け、九州の郷土料理。",
  },
  {
    rank: 8,
    id: "shinnosuke",
    name: "新之助",
    origin: "新潟",
    share: "作付20位圏外",
    bar: 3,
    hook: "新潟がコシヒカリの次に送り出した、大粒の新星。",
    why: "作付はまだ小さいのに、新潟県の推しとして話題性は抜群です。大粒でしっかりした食感、冷めても味が立つので、飲食店と通販の両方で指名が増えています。20万株から選ばれた来歴も、語りたくなる米です。",
    fit: "丼もの、カレー、粒立ちを楽しみたい日。",
  },
  {
    rank: 9,
    id: "seiten-no-hekireki",
    name: "青天の霹靂",
    origin: "青森",
    share: "作付20位圏外",
    bar: 3,
    hook: "青森県初の特A銘柄、名前のインパクトも込みで売れています。",
    why: "青森が長年目指した特Aを初めて取った品種で、県の顔として売り場でも返礼品でも目立ちます。すっきりした後味で魚料理と相性が良く、津軽の食卓から全国へ広がっている最中です。",
    fit: "刺身、焼き魚、淡い味付けの献立。",
  },
  {
    rank: 10,
    id: "ichihomare",
    name: "いちほまれ",
    origin: "福井",
    share: "作付20位圏外",
    bar: 3,
    hook: "10万件の公募で名付けられた、福井の自信作。",
    why: "コシヒカリの故郷・福井が育てた品種で、白さと粘り、冷めてからの持ちが強みです。名前の公募が話題になり、県内では定番化が進んでいます。作付はこれから、伸びしろで10位に入れました。",
    fit: "おにぎり、弁当、白さと粘りを楽しみたい日。",
  },
];

function Bar({ label, value, display }: { label: string; value: number; display: string }) {
  return (
    <div className="grid grid-cols-[6.25rem_1fr_4.75rem] items-center gap-2 text-[13px]">
      <span className="whitespace-nowrap text-[var(--km-muted)]">{label}</span>
      <span className="h-2.5 overflow-hidden rounded-full bg-[var(--km-surface-warm)]">
        <span
          className="block h-full rounded-full bg-[var(--km-gold)]"
          style={{ width: `${Math.max(value, 2)}%` }}
        />
      </span>
      <span className="whitespace-nowrap text-right font-semibold text-[var(--km-ink)]">
        {display}
      </span>
    </div>
  );
}

export default function Top10RiceArticlePage() {
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="kisetsu" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月26日</p>

      <figure>
        <EditorialArt
          src="/brand-art/articles/top10-rice.webp"
          alt="米屋の棚に並ぶ十の米袋と炊きたてのごはん"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p>
        米売り場の前で迷ったら、まず売れている順に見るのが早い。日本の田んぼの67%は上位10品種で占められていて、食卓の主役は意外と絞られています。令和7年産の作付割合を軸に、店頭と通販の売れ行き、話題性を合わせて、侍米師の順位を1位から10位まで付けました。
      </p>

      <section className={CARD} aria-label="作付割合チャート">
        <p className="font-serif text-[15px] font-semibold text-[var(--km-ink)]">
          作付割合で見る、量の勢力図（令和7年産）
        </p>
        <div className="mt-3 space-y-2.5">
          <Bar label="コシヒカリ" value={100} display="31.4%" />
          <Bar label="ひとめぼれ" value={27} display="8.5%" />
          <Bar label="ヒノヒカリ" value={21} display="6.7%" />
          <Bar label="あきたこまち" value={21} display="6.5%" />
          <Bar label="ななつぼし" value={11} display="3.5%" />
          <Bar label="ゆめぴりか" value={6} display="1.7%" />
          <Bar label="つや姫" value={5} display="1.5%" />
        </div>
        <p className="mt-3 text-[12px] leading-[1.7] text-[var(--km-muted)]">
          米穀安定供給確保支援機構「令和7年産 水稲の品種別作付動向」（2026年12月26日確認）。上位10品種で全体の67.0%。量だけでは決まらないのが米の面白さで、ゆめぴりかとつや姫は量の順位より上に置きました。
        </p>
      </section>

      {PICKS.map((pick) => {
        const rice = findRiceProfile(pick.id);
        return (
          <section key={pick.rank} aria-label={`${pick.rank}位 ${pick.name}`}>
            <h2 className={H2}>
              {pick.rank}位　{pick.name}
              <span className="ml-2 text-[13px] font-normal text-[var(--km-muted)]">
                {pick.origin}・作付割合 {pick.share}
              </span>
            </h2>
            <p className="font-semibold text-[var(--km-brown)]">{pick.hook}</p>
            <p>{pick.why}</p>
            <p className="text-[13px] leading-[1.9]">
              向いている献立：{pick.fit}
              <Link href={`/library/${pick.id}`} className={`${LINK} ml-2`}>
                銘柄ページへ
              </Link>
            </p>
            {rice ? (
              <ShopLinksStrip rice={rice} variant="compact" disclosure="pr" />
            ) : null}
          </section>
        );
      })}

      <h2 className={H2}>次点は、量の実力派たち</h2>
      <p>
        はえぬき（山形・2.7%）、まっしぐら（青森・2.6%）、きぬむすめ（島根ほか・1.9%）は作付の上位常連で、地元の食卓では主役です。話題性で上の10銘柄に譲りましたが、日常の米としての実力は互角。産地で見かけたら、迷わず手に取ってください。
      </p>
      <p>
        味の向き不向きで比べるなら
        <Link href="/library" className={LINK}>銘柄ライブラリ</Link>
        、料理から選ぶなら
        <Link href="/pair" className={LINK}>料理で選ぶ</Link>
        へ。売れている米には、売れている理由があります。今夜のごはんは、まず1位からどうぞ。
      </p>
      <p className="text-[12px] leading-[1.8] text-[var(--km-muted)]">
        参考：
        <a href="https://www.komenet.jp/pdf/R07sakutuke.pdf" target="_blank" rel="noopener noreferrer" className={LINK}>
          米穀安定供給確保支援機構「令和7年産 水稲の品種別作付動向」
        </a>
        、
        <a href="https://nlab.itmedia.co.jp/research/articles/3614578/2/" target="_blank" rel="noopener noreferrer" className={LINK}>
          ねとらぼリサーチ「最高にウマいと思う米の品種 人気ランキング」（2025年10月調査）
        </a>
        （いずれも2026年12月26日確認）。順位は作付割合・売れ行き・話題性を合わせた侍米師の見立てです。
      </p>
    </LegalShell>
  );
}
