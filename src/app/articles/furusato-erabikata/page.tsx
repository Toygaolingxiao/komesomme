import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { ShopLinksStrip } from "@/components/ShopLinksStrip";
import { findRiceProfile } from "@/data/rice/catalog";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "枠の残りで決める、米の返礼品の選び方――大袋・定期便・産地応援の三つ";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "ふるさと納税の枠が残ったら、米の返礼品は買い方の型で決まります。一括の大袋、毎月の定期便、新品種の産地を応援する寄附。暮らしに合う型の選び方と、年末の期限の押さえどころ。",
  alternates: { canonical: "/articles/furusato-erabikata" },
  openGraph: {
    url: "/articles/furusato-erabikata?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "枠の残りで決める、米の返礼品の選び方。大袋・定期便・産地応援、三つの型と年末の期限。",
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

const WAYS = [
  {
    t: "一括で届く大袋",
    lead: "枠を一度で使い切り、米びつを満たす型。",
    body: "寄附を一回で済ませて、大きな袋がどんと届く。手続きは一度きり、年末の忙しさの中で一番手がかかりません。家族で毎日炊く家、米の消費が安定している家にはこれが素直です。置き場所と、食べきるまでの鮮度だけ先に確かめてください。米は生鮮品です。最後の一合までおいしく食べるには、保存の場所と期間の見通しが要ります。",
    fit: "向いている：毎日炊く家庭、保管場所がある家",
    unfit: "向かない：消費が読めない一人暮らし、置き場所が狭い家",
  },
  {
    t: "定期便で毎月届く",
    lead: "枠を一年の食卓に配る型。",
    body: "毎月決まった量が届く定期便は、買い忘れと品切れをなくします。精米したてが届く自治体も多く、鮮度は三つの型で一番安定します。引っ越しや長期不在の予定がある年は、届く月の調整ができるか先に確認を。消費量が月でぶれる家は、量の変更や休止の条件を見てから決めるのが安全です。",
    fit: "向いている：消費が安定した家、鮮度を大事にする家",
    unfit: "向かない：転居や長期不在の予定がある年",
  },
  {
    t: "産地の自治体へ直接、新品種を応援する",
    lead: "来年の食卓を育てる型。",
    body: "ふるさと納税の寄附先は、米が生まれた土地そのものです。新品種は出道の数年が勝負で、作付が広がるかどうかは買う人の数で決まります。兵庫のコ・ノ・ホ・シは出道初年の146haから約1,500haへ、山形のゆきまんてんは2027年秋の正式デビューに向けて約20haから約700haへ。産地の自治体へ寄附して返礼品を受け取ることは、その土地の次の作付を支える買い方です。味の好みで選ぶ楽しみに、応援する楽しみが重なります。",
    fit: "向いている：新しい味を試したい人、産地を応援したい人",
    unfit: "向かない：いつもの味を確実に確保したい年",
  },
];

export default function FurusatoErabikataArticlePage() {
  const konohoshi = findRiceProfile("konohoshi");
  const yukimanten = findRiceProfile("yukimanten");
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="kisetsu" />
      <p className="text-[12px] text-[var(--km-muted)]">2026年12月26日</p>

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
        12月26日。ふるさと納税の今年の枠は、31日まであと5日です。枠が残っているなら、米の返礼品は買い方の型で決めるのが早い。大袋で一度に、定期便で毎月に、新品種の産地へ直接。今夜のうちに型を一つ選べば、あとは銘柄を選ぶだけです。
      </p>

      <div className="grid gap-2 sm:grid-cols-3">
        {WAYS.map((w) => (
          <div key={w.t} className="rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface-warm)] p-3">
            <p className="text-[13px] font-semibold text-[var(--km-brown)]">{w.t}</p>
            <p className="mt-1 text-[12px] text-[var(--km-muted)]">{w.lead}</p>
          </div>
        ))}
      </div>

      {WAYS.map((w, i) => (
        <section key={w.t} className="rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface)] p-4 sm:p-5">
          <p className="text-[12px] font-semibold tracking-wide text-[var(--km-accent)]">型{i + 1}</p>
          <h2 className={H2}>{w.t}</h2>
          <p className="mt-2 leading-[1.9]">{w.body}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <p className="rounded-xl bg-[var(--km-surface-warm)] p-3 text-[13px]">{w.fit}</p>
            <p className="rounded-xl bg-[var(--km-surface-warm)] p-3 text-[13px]">{w.unfit}</p>
          </div>
          {i === 2 ? (
            <>
              <p className="mt-3 text-[13px] leading-[1.9]">
                新品種の読み物：
                <Link href="/articles/konohoshi" className={LINK}>兵庫の新しい星――コ・ノ・ホ・シ</Link>
                、
                <Link href="/articles/yukimanten" className={LINK}>雪若丸の子、ゆきまんてん</Link>
                。銘柄ページは
                <Link href="/library/konohoshi?shop=furusato" className={LINK}>コ・ノ・ホ・シ</Link>
                と
                <Link href="/library/yukimanten?shop=furusato" className={LINK}>ゆきまんてん</Link>
                へ。
              </p>
              {konohoshi ? <ShopLinksStrip rice={konohoshi} variant="compact" disclosure="pr" /> : null}
              {yukimanten ? <ShopLinksStrip rice={yukimanten} variant="compact" disclosure="pr" /> : null}
            </>
          ) : null}
        </section>
      ))}

      <section>
        <h2 className={H2}>年末直前、期限は二つ</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface-warm)] p-4">
            <p className="text-[13px] font-semibold text-[var(--km-brown)]">寄附の締切は12月31日</p>
            <p className="mt-1 text-[13px] leading-[1.9]">
              今年の枠は12月31日まで。自治体と支払い方法で受付の締切が早まる場合があるので、寄附先のページで受付期間を確かめてから申し込んでください。
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface-warm)] p-4">
            <p className="text-[13px] font-semibold text-[var(--km-brown)]">ワンストップ特例は1月10日必着</p>
            <p className="mt-1 text-[13px] leading-[1.9]">
              ワンストップ特例の申請書は、寄附の翌年1月10日必着で自治体へ届けます。年末に寄附したら、申請書の準備も年明け早々に。
            </p>
          </div>
        </div>
      </section>

      <p className="text-[12px] text-[var(--km-muted)]">
        参考：
        <a href="https://www.city.hamamatsu.shizuoka.jp/kanko/furusato/furusato_keisanrei.html" target="_blank" rel="noopener noreferrer" className={LINK}>
          浜松市「ふるさと納税 控除のしくみ（ワンストップ特例申請等）」
        </a>
        （2026年12月26日確認）。コ・ノ・ホ・シとゆきまんてんの作付面積は各記事の出典によります。
      </p>
      <p>
        銘柄そのものを味で比べるなら、
        <Link href="/articles/furusato-december" className={LINK}>12月、ふるさと納税の米ランキング</Link>
        に産地の顔8銘柄を並べています。型を決めて、銘柄を決める。今夜で終わらせましょう。
      </p>
    </LegalShell>
  );
}
