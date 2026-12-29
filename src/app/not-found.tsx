import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ページが見つかりません",
  robots: { index: false, follow: true },
};

const DESTINATIONS = [
  {
    href: "/#matrix",
    label: "味わいの地図",
    note: "甘みと食感で、110銘柄を一望できます。",
  },
  {
    href: "/library",
    label: "ライブラリ",
    note: "産地と銘柄から、気になる一袋を探せます。",
  },
  {
    href: "/articles/top10-rice",
    label: "今いちばん売れている米ランキング",
    note: "侍米師の10銘柄、1位から順に並べました。",
  },
] as const;

export default function NotFound() {
  return (
    <main
      style={{
        maxWidth: "44rem",
        margin: "0 auto",
        padding: "3rem 1.25rem 5rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: "0.8125rem",
          letterSpacing: "0.18em",
          color: "var(--km-gold-ink)",
          fontWeight: 700,
        }}
      >
        404
      </p>
      <h1
        className="font-serif"
        style={{
          margin: "0.75rem 0 0",
          fontSize: "clamp(1.6rem, 5.5vw, 2.25rem)",
          lineHeight: 1.45,
          color: "var(--km-ink)",
        }}
      >
        この袋は、まだ田んぼにあります
      </h1>
      <p
        style={{
          margin: "1rem auto 0",
          maxWidth: "32rem",
          fontSize: "0.9375rem",
          lineHeight: 1.9,
          color: "var(--km-ink-soft)",
        }}
      >
        お探しのページは、収穫前のようです。道しるべを三つ置いておきます。
      </p>

      <Image
        src="/brand-art/pages/not-found.webp"
        alt=""
        width={1280}
        height={853}
        priority
        style={{
          width: "100%",
          height: "auto",
          marginTop: "2rem",
          borderRadius: "1rem",
          border: "1px solid var(--km-border)",
        }}
      />

      <nav
        aria-label="おすすめの行き先"
        style={{
          display: "grid",
          gap: "0.75rem",
          marginTop: "2rem",
          textAlign: "left",
        }}
      >
        {DESTINATIONS.map((dest) => (
          <Link
            key={dest.href}
            href={dest.href}
            style={{
              display: "block",
              padding: "1rem 1.25rem",
              borderRadius: "0.875rem",
              border: "1px solid var(--km-border)",
              background: "var(--km-surface)",
              color: "var(--km-ink)",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "1rem",
                fontWeight: 700,
                color: "var(--km-brown)",
              }}
            >
              {dest.label}
              <span aria-hidden="true" style={{ color: "var(--km-gold-ink)" }}>
                {" "}
                →
              </span>
            </span>
            <span
              style={{
                display: "block",
                marginTop: "0.25rem",
                fontSize: "0.875rem",
                lineHeight: 1.8,
                color: "var(--km-muted)",
              }}
            >
              {dest.note}
            </span>
          </Link>
        ))}
      </nav>

      <p style={{ marginTop: "1.75rem", fontSize: "0.875rem" }}>
        <Link
          href="/shindan"
          style={{ color: "var(--km-accent-ink)", fontWeight: 700 }}
        >
          迷ったら、侍米師の米診断へ
        </Link>
      </p>
    </main>
  );
}
