import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { PAIRING_PAGES } from "@/data/editorial/pairings";
import { PAIRING_ART_FILES } from "@/data/editorial/artManifest";
import { resolvePairingBySlug } from "@/lib/editorial/pairings";
import { loadOgFonts } from "@/lib/og/fonts";

/**
 * Satori does not decode the pairing WebP files. These JPEGs are cover
 * crops of `public/brand-art/pairings/*.webp` at the card's left pane.
 */
const OG_ART_DIR = path.join(process.cwd(), "public", "brand-art", "pairings", "og");

export const alt = "KomeSomme 料理で選ぶ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PAIRING_PAGES.map((page) => ({ dish: page.slug }));
}

const PAPER = "#F6EBDD";
const INK = "#302820";
const BROWN = "#704522";
const GOLD = "#D49A2A";

const ART_W = 760;

export default async function PairOpenGraphImage({
  params,
}: {
  params: Promise<{ dish: string }>;
}) {
  const { dish } = await params;
  const fonts = await loadOgFonts();
  const resolved = resolvePairingBySlug(dish);
  const label = resolved?.page.dishLabel ?? "料理";
  const dek = resolved?.page.dek ?? "甘みと粒感から米を選ぶ";
  const topNames = (resolved?.top ?? []).slice(0, 3).map((rice) => rice.name);

  const artFile = resolved?.page.artFile;
  let artSrc: string | null = null;
  if (artFile && PAIRING_ART_FILES.has(artFile)) {
    const jpegName = artFile.replace(/\.webp$/i, ".jpg");
    const buf = await readFile(path.join(OG_ART_DIR, jpegName));
    artSrc = `data:image/jpeg;base64,${buf.toString("base64")}`;
  }

  return new ImageResponse(
    (
      <div
        lang="ja"
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PAPER,
        }}
      >
        <div
          style={{
            width: ART_W,
            height: size.height,
            display: "flex",
            overflow: "hidden",
            background: PAPER,
          }}
        >
          {artSrc ? (
            <img src={artSrc} width={ART_W} height={size.height} alt="" />
          ) : null}
        </div>
        <div
          style={{
            width: size.width - ART_W,
            height: size.height,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "48px 40px",
          }}
        >
          <div
            style={{
              display: "flex",
              color: GOLD,
              fontSize: 22,
              fontFamily: "Noto Sans JP",
            }}
          >
            KomeSomme · 料理で選ぶ
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              color: INK,
              fontSize: 46,
              fontWeight: 700,
              lineHeight: 1.25,
              fontFamily: "Noto Serif JP",
            }}
          >
            {label}に合う米
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              color: BROWN,
              fontSize: 22,
              lineHeight: 1.5,
              fontFamily: "Noto Sans JP",
            }}
          >
            {dek.length > 70 ? `${dek.slice(0, 69)}…` : dek}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginTop: 28,
            }}
          >
            {topNames.map((name, index) => (
              <div
                key={name}
                style={{
                  display: "flex",
                  color: BROWN,
                  fontSize: 22,
                  fontFamily: "Noto Sans JP",
                }}
              >
                {String(index + 1).padStart(2, "0")}　{name}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
