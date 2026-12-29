import { readFileSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";
import { seoRedirects } from "./src/lib/seo/legacyRedirects";

function encyclopediaBrandIds(): string[] {
  const file = path.join(process.cwd(), "src/data/rice/encyclopedia/manifest.json");
  const raw = JSON.parse(readFileSync(file, "utf8")) as {
    entries?: Array<{ id?: string }>;
  };
  return (raw.entries ?? [])
    .map((row) => row.id)
    .filter((id): id is string => typeof id === "string" && /^[a-z0-9-]+$/.test(id));
}

/**
 * Baseline response headers for a public Vercel deployment.
 * CSP is deferred until we know exact third-party script hosts (GTM / Sentry).
 */
const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** Fingerprinted deploy assets + editorial art: long CDN / browser cache. */
const immutableAssetCache = [
  {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },
  images: {
    /**
     * Do not call Vercel Image Optimization (`/_next/image`).
     * The free quota (5,000 transformations / month) was exhausted on
     * 2026-12-05; uncached sizes then fail. Editorial art is already WebP
     * under `public/brand-art`. `next/image` still owns layout (`fill`),
     * lazy loading, and the blur placeholder.
     */
    unoptimized: true,
  },
  trailingSlash: false,
  async rewrites() {
    // Share crawlers request this .png URL. Bot Fight challenges the
    // extension-less opengraph-image route, so the preview image never arrives.
    return {
      beforeFiles: [
        // Browsers and crawlers still ask for /favicon.ico; serve the 48px icon.
        {
          source: "/favicon.ico",
          destination: "/icon",
        },
        {
          source: "/opengraph-image.png",
          destination: "/opengraph-image",
        },
        {
          source: "/:path+/opengraph-image.png",
          destination: "/:path+/opengraph-image",
        },
        {
          source: "/:path+/opengraph-image-v2.png",
          destination: "/:path+/opengraph-image",
        },
      ],
    };
  },
  async redirects() {
    return seoRedirects(encyclopediaBrandIds());
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/brand-art/:path*",
        headers: immutableAssetCache,
      },
      {
        source: "/_next/static/:path*",
        headers: immutableAssetCache,
      },
    ];
  },
};

const sentryAuth = process.env.SENTRY_AUTH_TOKEN?.trim();

export default sentryAuth
  ? withSentryConfig(nextConfig, {
      org: process.env.SENTRY_ORG,
      project: process.env.SENTRY_PROJECT,
      silent: true,
      sourcemaps: { disable: false },
      disableLogger: true,
    })
  : nextConfig;
