import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記",
  description: "KomeSomme の特定商取引法に基づく表記。",
  alternates: { canonical: "/tokushoho" },
  openGraph: {
    url: "/tokushoho?card=v2",
    type: "website",
    locale: "ja_JP",
    title: "特定商取引法に基づく表記",
    description: "KomeSomme の特定商取引法に基づく表記。",
    images: [{ url: "/brand-art/pages/og-cards-v2/tokushoho.jpg", width: 1200, height: 630, alt: "KomeSomme 特定商取引法に基づく表記", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: "特定商取引法に基づく表記",
    description: "KomeSomme の特定商取引法に基づく表記。",
    images: [{ url: "/brand-art/pages/og-cards-v2/tokushoho.jpg", width: 1200, height: 630, alt: "KomeSomme 特定商取引法に基づく表記", type: "image/jpeg" as const }],
  },
};

const ROWS: [string, string][] = [
  ["運営事業者", "KomeSomme 運営事務局"],
  ["運営責任者", "Takae"],
  [
    "所在地",
    "埼玉県\n※詳細な所在地につきましては、取引時に請求があった場合、遅滞なく開示いたします。",
  ],
  [
    "連絡先（メールアドレス）",
    "contact.somme.app@gmail.com\n※お問い合わせは上記メールアドレスよりお願いいたします。電話番号につきましては、請求があった場合、遅滞なく開示いたします。",
  ],
  [
    "販売価格",
    "当サイトでは商品の直接販売を行っておりません。遷移先の各 EC・ふるさと納税サイトの表示に従います。",
  ],
  [
    "商品代金以外の必要料金",
    "当サイトの閲覧・利用にかかる通信料等は利用者のご負担となります。購入時の送料や各種手数料等は、遷移先サイトの定めに従います。",
  ],
  [
    "支払方法・引渡し時期・返品・交換",
    "各 EC・ふるさと納税サイトおよび販売企業の定めに従います。",
  ],
];

export default function TokushohoPage() {
  return (
    <LegalShell title="特定商取引法に基づく表記" updated="2026年12月29日">
      <p>
        当サービス（KomeSomme）は、米の通信販売を自ら行うものではなく、外部
        EC サイトおよびふるさと納税サイトへの案内・アフィリエイトプログラムによる商品紹介を行っております。
      </p>

      <dl className="divide-y divide-[var(--km-border)] border-y border-[var(--km-border)]">
        {ROWS.map(([term, detail]) => (
          <div
            key={term}
            className="grid gap-1.5 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="text-[13px] font-medium leading-[1.95] text-[var(--km-ink)]">{term}</dt>
            <dd className="min-w-0 whitespace-pre-line break-words">{detail}</dd>
          </div>
        ))}
        <div className="grid gap-1.5 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
          <dt className="text-[13px] font-medium leading-[1.95] text-[var(--km-ink)]">
            表現・商品に関する注意
          </dt>
          <dd className="min-w-0 break-words">
            味わい評価の性質は
            <Link
              className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
              href="/terms"
            >
              利用規約第3条
            </Link>
            をご覧ください。
          </dd>
        </div>
      </dl>
    </LegalShell>
  );
}
