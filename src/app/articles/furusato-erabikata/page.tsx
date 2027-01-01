import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { ShopLinksStrip } from "@/components/ShopLinksStrip";
import { findRiceProfile } from "@/data/rice/catalog";
import { FOCUS } from "@/components/matrix/shared";
import { furusatoDeadline } from "@/lib/editorial/jst";

/** Deadline countdown follows the Tokyo calendar. */
export const revalidate = 600;

const TITLE = "枠の残りで決める、米の返礼品の選び方――大袋・定期便・産地応援の三つ";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "ふるさと納税の枠が残ったら、米の返礼品は買い方の型で決まります。一括の大袋、毎月の定期便、新品種の産地を応援する寄附。消費量の逆算、保存の目安、期限の数え方まで、暮らしに合う型の選び方です。",
  alternates: { canonical: "/articles/furusato-erabikata" },
  openGraph: {
    url: "/articles/furusato-erabikata?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "枠の残りで決める、米の返礼品の選び方。大袋・定期便・産地応援、三つの型と期限の目安。",
    images: [{ url: "/brand-art/articles/og-cards-v2/furusato-erabikata.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [{ url: "/brand-art/articles/og-cards-v2/furusato-erabikata.jpg", width: 1200, height: 630, alt: "KomeSomme 読み物", type: "image/jpeg" as const }],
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

function FitPair({ fit, unfit }: { fit: string; unfit: string }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <p className="rounded-xl bg-[var(--km-surface-warm)] p-3 text-[13px] leading-[1.8]">
        <span className="font-semibold text-[var(--km-brown)]">向いている家</span>
        <br />
        {fit}
      </p>
      <p className="rounded-xl border border-[var(--km-border)] p-3 text-[13px] leading-[1.8] text-[var(--km-muted)]">
        <span className="font-semibold">向かない家</span>
        <br />
        {unfit}
      </p>
    </div>
  );
}

const WAYS = [
  { t: "大袋", how: "一括でどんと届く", who: "毎日炊く・保管場所がある" },
  { t: "定期便", how: "毎月・隔月で届く", who: "消費が安定・鮮度重視" },
  { t: "産地応援", how: "新品種の自治体へ寄附", who: "新しい味と応援を楽しむ" },
];

export default function FurusatoErabikataArticlePage() {
  const deadline = furusatoDeadline();
  const konohoshi = findRiceProfile("konohoshi");
  const yukimanten = findRiceProfile("yukimanten");
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="kaikata" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月26日（1月1日更新）</p>

      <figure>
        <EditorialArt
          src="/brand-art/articles/furusato-erabikata.webp"
          alt="冬の夕方の台所と雪の棚田"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p>
        {deadline.month}月{deadline.day}日。ふるさと納税の{deadline.sentence}。{deadline.season === "december"
          ? "枠が残っているなら、米の返礼品は買い方の型で決めるのが早い。"
          : "米の返礼品は、買い方の型で決めるのが早い。年の早いうちに型を決めると、定期便で一年の食卓に配れます。"}大袋で一度に、定期便で毎月に、新品種の産地へ直接。型を一つ選べば、あとは銘柄を選ぶだけです。
      </p>

      <section className={CARD} aria-label="三つの型の早見表">
        <p className="font-serif text-[15px] font-semibold text-[var(--km-ink)]">
          三つの型、まず早見表
        </p>
        <div className="mt-3 divide-y divide-[var(--km-border)]">
          {WAYS.map((w) => (
            <div
              key={w.t}
              className="grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-0.5 py-2.5 text-[13px] sm:grid-cols-[5rem_1fr_1fr]"
            >
              <span className="font-semibold text-[var(--km-brown)]">{w.t}</span>
              <span>{w.how}</span>
              <span className="col-start-2 text-[var(--km-muted)] sm:col-start-3">
                {w.who}
              </span>
            </div>
          ))}
        </div>
      </section>

      <h2 className={H2}>先に、家の消費量を数える</h2>
      <p>
        型選びの物差しは、家でひと月に何kg炊くかです。米5kgは約33合。1人1日1合のペースなら、5kgでほぼ1か月持ちます。日本の1人あたりの米消費量は年約50kg、月に直すと約4kgが平均の姿です。
      </p>

      <ChartCard
        title="5kgの袋、何日持つか"
        note="1人1日1合（約150g）で炊く場合の目安。家族の人数で割ってください。精米した米をおいしく食べきる目安は約1か月（農林水産省）なので、1か月で使い切れる量が鮮度の上限です。"
      >
        <Bar label="1人暮らし" value={100} display="約33日" accent />
        <Bar label="2人家族" value={50} display="約17日" />
        <Bar label="4人家族" value={25} display="約8日" />
      </ChartCard>

      <p>
        ここから逆算します。2人家族なら月10kg前後、4人家族なら月20kg前後が目安。この量を一度に置けるか、毎月届けてもらうかで、型が決まります。
      </p>

      <h2 className={H2}>型1　一括で届く大袋</h2>
      <p>
        寄附を一回で済ませて、大きな袋がどんと届く型です。手続きは一度きり、三つの型で一番手がかかりません。毎日炊く家、米の消費が安定している家にはこれが素直です。
      </p>
      <p>
        決める前に見るのは二つ、置き場所と鮮度です。米は生鮮品で、精米してから時間がたつほど味が落ちます。農林水産省の目安は、10〜15℃の涼しい場所で約1か月。冷蔵庫の野菜室に密閉容器で移せば、もっと長く持ちます。10kgを2人で2か月かけて食べるなら、半分は野菜室行きが正解です。
      </p>
      <FitPair
        fit="毎日炊く家庭。涼しい保管場所か、冷蔵庫に空きがある家。"
        unfit="消費が読めない一人暮らし。置き場所が狭い家。"
      />

      <h2 className={H2}>型2　定期便で毎月届く</h2>
      <p>
        毎月・隔月で決まった量が届く型です。買い忘れと品切れが消えて、精米したてが届く自治体も多く、鮮度は三つの型で一番安定します。返礼品の説明に「注文後精米」「発送直前に精米」とあるかを見てください。袋の精米時期が新しいほど、届いてからの持ちが違います。
      </p>
      <p>
        定期便は一度の寄附で全回分が届く形です。翌年に届く回も、決済した年の寄附として数えます。申し込んだ年の枠で、翌年まで食卓に配る、という使い方ができます。届く月や間隔を変更できるかは返礼品ごとに違うので、引っ越しや長期不在の予定がある年は、申込み前に条件を確かめてください。
      </p>
      <FitPair
        fit="消費が安定した家。鮮度を大事にする家。買い物の手間を減らしたい家。"
        unfit="転居や長期不在の予定がある年。月の消費が大きくぶれる家。"
      />

      <h2 className={H2}>型3　産地の自治体へ直接、新品種を応援する</h2>
      <p>
        ふるさと納税の寄附先は、米が生まれた土地そのものです。新品種は出道の数年が勝負で、作付が広がるかどうかは買う人の数で決まります。産地の自治体へ寄附して返礼品を受け取ることは、その土地の次の作付を支える買い方です。
      </p>

      <ChartCard
        title="新品種の作付は、数年でここまで広がる"
        note="コ・ノ・ホ・シは兵庫、ゆきまんてんは山形。ゆきまんてんは2027年秋の正式デビューに向けた計画値です。各記事の出典によります。"
      >
        <Bar label="コ・ノ・ホ・シ" value={100} display="146→約1,500ha" accent />
        <Bar label="ゆきまんてん" value={47} display="約20→約700ha" />
      </ChartCard>

      <p>
        申込先は、自治体の公式ページで案内されている窓口を確かめるのが近道です。自治体ごとに受け付けているサイトが違い、同じ返礼品でも窓口で条件が変わることがあります。2025年10月からはポータルサイト独自のポイント付与が禁止されたので、選ぶ軸は返礼品の中身と手続きのしやすさです。
      </p>
      <FitPair
        fit="新しい味を試したい人。産地を応援する買い方を楽しみたい人。"
        unfit="いつもの味を確実に確保したい年。"
      />

      <p className="text-[13px] leading-[1.9]">
        新品種の読み物：
        <Link href="/articles/konohoshi" className={LINK}>兵庫の新しい星――コ・ノ・ホ・シ</Link>
        、
        <Link href="/articles/yukimanten" className={LINK}>雪若丸の子、ゆきまんてん</Link>
        。銘柄ページは
        <Link href="/library/konohoshi?shop=furusato" className={LINK}>コ・ノ・ホ・シ</Link>
        と
        <Link href="/library/yukimanten" className={LINK}>ゆきまんてん</Link>
        へ。
      </p>
      {konohoshi ? (
        <div>
          <p className="text-[12px] font-semibold text-[var(--km-brown)]">コ・ノ・ホ・シ（兵庫）</p>
          <ShopLinksStrip rice={konohoshi} variant="compact" />
        </div>
      ) : null}
      {yukimanten ? (
        <div>
          <p className="text-[12px] font-semibold text-[var(--km-brown)]">ゆきまんてん（山形）</p>
          <ShopLinksStrip rice={yukimanten} variant="compact" />
        </div>
      ) : null}

      <h2 className={H2}>精米・無洗米・玄米、どれで届くか</h2>
      <p>
        同じ銘柄でも、届く形で暮らしへの合い方が変わります。返礼品名と説明で確かめてください。
      </p>
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-2xl bg-[var(--km-surface-warm)] p-4">
          <p className="text-[13px] font-semibold text-[var(--km-brown)]">精米</p>
          <p className="mt-1 text-[13px] leading-[1.8]">
            いつもの白米。軽く研いで炊きます。「注文後精米」の品は鮮度が長持ちします。
          </p>
        </div>
        <div className="rounded-2xl bg-[var(--km-surface-warm)] p-4">
          <p className="text-[13px] font-semibold text-[var(--km-brown)]">無洗米</p>
          <p className="mt-1 text-[13px] leading-[1.8]">
            肌ぬかを先に除いた米。研がずに炊けて、朝の支度が速くなります。水は少し多めに。
          </p>
        </div>
        <div className="rounded-2xl bg-[var(--km-surface-warm)] p-4">
          <p className="text-[13px] font-semibold text-[var(--km-brown)]">玄米</p>
          <p className="mt-1 text-[13px] leading-[1.8]">
            ぬか層が守るので保存が利きます。精米すると重さが1割ほど減る点だけ計算に入れて。
          </p>
        </div>
      </div>

      <h2 className={H2}>よくある失敗は、三つ</h2>
      <div className="divide-y divide-[var(--km-border)]">
        {[
          {
            t: "食べきれず、味が落ちる",
            b: "量の見積もり違いです。家の月消費量を先に数えて、1か月で使い切れる量を上限にしてください。余りそうなら定期便か、小分けの袋を選ぶ手があります。",
          },
          {
            t: "精米が古い袋が届く",
            b: "袋の表示は精米時期が鮮度の起点です。申込み前に「注文後精米」「発送直前精米」の記載を探すと、届いてからの持ちが変わります。",
          },
          {
            t: "期限を過ぎて、今年の枠にならない",
            b: "寄附の日は申込日ではなく、決済が完了した日です。コンビニ払いは入金日が寄附日になるので、12月31日が近づいたらカードか電子決済で、夜早いうちに済ませてください。",
          },
        ].map((f) => (
          <div key={f.t} className="py-3">
            <p className="text-[14px] font-semibold text-[var(--km-ink)]">{f.t}</p>
            <p className="mt-1 text-[13px] leading-[1.9]">{f.b}</p>
          </div>
        ))}
      </div>

      <h2 className={H2}>期限は二つ、12月31日と1月10日</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface-warm)] p-4">
          <p className="font-serif text-[15px] font-semibold text-[var(--km-ink)]">
            12月31日　寄附の締切
          </p>
          <p className="mt-1 text-[13px] leading-[1.9]">
            今年の枠は12月31日まで。自治体によって受付を早めに締め切る場合があるので、寄附先のページで受付期間を確かめてから申し込んでください。
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface-warm)] p-4">
          <p className="font-serif text-[15px] font-semibold text-[var(--km-ink)]">
            1月10日必着　ワンストップ特例
          </p>
          <p className="mt-1 text-[13px] leading-[1.9]">
            確定申告が要らない給与所得者で、寄附先が5自治体以内なら、申請書を自治体へ届けるだけで控除が済みます。期限は寄附した年の翌年1月10日必着。申請書の準備は年明け早々にどうぞ。
          </p>
        </div>
      </div>

      <p className="text-[12px] leading-[1.8] text-[var(--km-muted)]">
        参考：
        <a href="https://www.maff.go.jp/j/heya/kodomo_sodan/0006/01.html" target="_blank" rel="noopener noreferrer" className={LINK}>
          農林水産省「お米はどのくらい保存できるのか」
        </a>
        、
        <a href="https://www.city.sendai.jp/zaiseikikaku-somu/shise/zaise/zaimu/zaise/sendaishi/oenkifu/kuwashiku/4.html" target="_blank" rel="noopener noreferrer" className={LINK}>
          仙台市「ワンストップ特例制度」
        </a>
        （いずれも2026年12月26日確認）。消費量の平均は農林水産省「食料需給表」の1人1年あたり約50kgから。コ・ノ・ホ・シとゆきまんてんの作付面積は各記事の出典によります。
      </p>
      <p>
        銘柄そのものを味で比べるなら、
        <Link href="/articles/furusato-december" className={LINK}>12月、ふるさと納税の米ランキング</Link>
        に産地の顔8銘柄を並べています。型を決めて、銘柄を決める。{deadline.season === "december"
          ? "今夜で終わらせましょう。"
          : "今年の食卓に合う一袋を、味型から選びましょう。"}
      </p>
    </LegalShell>
  );
}
