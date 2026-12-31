import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "サイトについて",
  description: "KomeSomme 侍米師の運営者と、銘柄データ・価格の出所について。",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about?card=v2",
    type: "website",
    locale: "ja_JP",
    title: "サイトについて",
    description: "KomeSomme 侍米師の運営者と、銘柄データ・価格の出所について。",
    images: [{ url: "/brand-art/pages/og-cards-v2/about.jpg", width: 1200, height: 630, alt: "KomeSomme サイトについて", type: "image/jpeg" as const }],
  },
  twitter: {
    card: "summary_large_image",
    title: "サイトについて",
    description: "KomeSomme 侍米師の運営者と、銘柄データ・価格の出所について。",
    images: [{ url: "/brand-art/pages/og-cards-v2/about.jpg", width: 1200, height: 630, alt: "KomeSomme サイトについて", type: "image/jpeg" as const }],
  },
};

export default function AboutPage() {
  return (
    <LegalShell title="サイトについて" updated="2026年12月29日">
      <p>
        KomeSomme 侍米師は、高江Takaeが運営する、銘柄選びの案内サイトです。110銘柄の味わいと由来を記録し、料理との組み合わせや季節の特集を、継続して更新しています。
      </p>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">運営者</h2>
        <p>
          高江Takae。X は
          <a
            className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
            href="https://x.com/Toy_Takae"
            rel="me noopener noreferrer"
            target="_blank"
          >
            https://x.com/Toy_Takae
          </a>
          です。
        </p>
        <p>
          販売や特定商取引法に関する表記は
          <Link
            className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
            href="/tokushoho"
          >
            特定商取引法に基づく表記
          </Link>
          にあります。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">銘柄の扱い</h2>
        <p>
          甘みや粒感の数字と、合う料理の文章は、KomeSomme の編集評価です。案内役の「侍米師」は編集上の呼び名です。
        </p>
        <p>
          米そのものの販売や配送はしていません。お店へのリンクは各社の通販やふるさと納税のページへ移ります。リンクの一部はアフィリエイトです。詳しくは
          <Link
            className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
            href="/terms"
          >
            利用規約
          </Link>
          を見てください。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">評価のつけ方</h2>
        <p>
          品種登録の記録、産地の自治体やJAの品種説明、炊飯器メーカーが公開している炊き方の解説を読み合わせ、12の指標を5段階でつけています。食味ランキングの結果は、産地と年産を添えた事実として別に載せています。
        </p>
        <p>
          指標の中身と地図の読み方は
          <Link
            className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
            href="/ratings"
          >
            味わい評価の考え方
          </Link>
          にまとめました。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-lg font-semibold text-[var(--km-ink)]">価格と作柄</h2>
        <p>
          新米のころの特集に書く店頭価格や作柄は、農林水産省が公表した資料からの引用です。スーパーの平均価格は
          <a
            className="text-[var(--km-brown)] underline underline-offset-4 hover:text-[var(--km-ink)]"
            href="https://www.maff.go.jp/j/nousan/kokumotu/ksppos.pdf"
            rel="noopener noreferrer"
            target="_blank"
          >
            スーパーでの販売数量・価格の推移
          </a>
          を見ています。公表のあと、特集の文を直します。
        </p>
      </section>
    </LegalShell>
  );
}
