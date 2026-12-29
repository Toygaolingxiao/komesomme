import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "KomeSomme における個人情報・通信データの取扱いについて。",
  alternates: { canonical: "/privacy" },
  openGraph: {
    url: "/privacy?card=v2",
    type: "website",
    locale: "ja_JP",
    title: "プライバシーポリシー",
    description: "KomeSomme における個人情報・通信データの取扱いについて。",
    images: [{ url: "/brand-art/pages/og-cards-v2/privacy.jpg", width: 1200, height: 630, alt: "KomeSomme プライバシーポリシー", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: "プライバシーポリシー",
    description: "KomeSomme における個人情報・通信データの取扱いについて。",
    images: [{ url: "/brand-art/pages/og-cards-v2/privacy.jpg", width: 1200, height: 630, alt: "KomeSomme プライバシーポリシー", type: "image/jpeg" as const }],
  },
};

// Optional providers appear only while this deployment has them switched on.
const has = (value: string | undefined) => Boolean(value?.trim());
const USES_OPENAI = has(process.env.OPENAI_API_KEY) || process.env.EMBEDDING_PROVIDER?.trim() === "openai";
const USES_GTM = has(process.env.NEXT_PUBLIC_GTM_ID);
const USES_SENTRY = has(process.env.NEXT_PUBLIC_SENTRY_DSN) || has(process.env.SENTRY_DSN);

export default function PrivacyPage() {
  return (
    <LegalShell title="プライバシーポリシー" updated="2026年12月29日">
      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">
          1. 事業者
        </h2>
        <p>
          本ポリシーは KomeSomme（以下「当サービス」）に適用されます。事業者の詳細は
          <Link
            className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
            href="/tokushoho"
          >
            特定商取引法に基づく表記
          </Link>
          をご覧ください。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">
          2. 取得する情報
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong className="text-[var(--km-ink)]">相談文:</strong>
            「侍米師に聞く」に入力された文章。推薦のためサーバーで処理します。
          </li>
          <li>
            <strong className="text-[var(--km-ink)]">技術情報:</strong>
            IP アドレス、User-Agent、アクセス日時など、セキュリティとレート制限に必要な通信メタデータ。
          </li>
          <li>
            <strong className="text-[var(--km-ink)]">利用状況:</strong>
            ページ閲覧、地図操作、相談送信、購入リンククリック等のイベント。個人を特定しないセッション ID
            と経路・イベント名を、SommeAtlas の共用データベースおよび Google アナリティクスへ記録・集計します。着地時の
            utm_source、utm_medium、utm_campaign、utm_content
            と、外部サイトからの参照元（ホストとパス。クエリは含めません）をブラウザの sessionStorage
            に残し、同じタブのイベントへ付けます。
          </li>
        </ul>
        <p>会員登録・氏名・住所・決済情報は、現時点では取得しません。</p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">
          3. 利用目的
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>銘柄の意味検索・短い案内文の生成</li>
          <li>不正利用の防止（レート制限・障害対応）</li>
          <li>サービス改善と導線の把握</li>
          <li>法令に基づく対応</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">
          4. 外部サービスへの委託
        </h2>
        <p>目的達成のため、次の外部サービスを利用しています。</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>ホスティング（Vercel）</li>
          <li>配信と不正アクセス対策（Cloudflare）</li>
          <li>データベース（Supabase）</li>
          <li>埋め込み・文章生成 API（{USES_OPENAI ? "Google Gemini / OpenAI" : "Google Gemini"}）</li>
          <li>アクセス解析（{USES_GTM ? "Google アナリティクス、Google タグマネージャ" : "Google アナリティクス"}）</li>
          {USES_SENTRY ? <li>障害監視（Sentry）</li> : null}
          <li>利用イベントの保管（匿名。SommeAtlas の共用データベース）</li>
          <li>
            アフィリエイト計測（Amazon アソシエイト、楽天、Yahoo!ショッピング公式アフィリエイト等）。特別リンクのクリックにより各社が参照元を記録することがあります。Amazon
            の取扱いは
            <a
              className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
              href="https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=201909010"
              rel="noopener noreferrer"
              target="_blank"
            >
              Amazon.co.jpプライバシー規約
            </a>
            も参照してください。アフィリエイト表示の文言は
            <Link
              className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
              href="/terms"
            >
              利用規約
            </Link>
            にあります。
          </li>
        </ul>
        <p>
          相談文は推薦処理のため上記 API 提供者へ送信される場合があります。各社のプライバシーポリシーもご確認ください。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">
          5. Cookie 等
        </h2>
        <p>
          初回ヒントの表示状態を残すため、ブラウザの localStorage を使います。着地時の参照元を残すため、sessionStorage
          を使います。Google アナリティクスは Cookie 等を用いて利用状況を計測します。
          {USES_SENTRY
            ? "Sentry には、障害調査のためスタックトレース等の技術情報を送信します。"
            : null}
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">
          6. 保管と安全管理
        </h2>
        <p>
          必要最小限の期間で取り扱い、漏洩・滅失・毀損の防止に努めます。相談 API
          にはレート制限等の技術的措置を講じます。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">
          7. お問い合わせ
        </h2>
        <p>
          個人情報の取扱いに関するお問い合わせは、特定商取引法に基づく表記に記載の連絡先へご連絡ください。
        </p>
      </section>
    </LegalShell>
  );
}
