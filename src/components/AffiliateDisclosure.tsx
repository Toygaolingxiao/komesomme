"use client";

import {
  AFFILIATE_PR_NOTICE,
  AMAZON_ASSOCIATE_DISCLOSURE,
} from "@/lib/affiliate";
import { RAKUTEN_WEB_SERVICE_CREDIT_HTML } from "@/lib/rakuten/credit";

/**
 * The site's single affiliate disclosure block: Amazon Art.5 + PR notice
 * + Rakuten Developers credit. Rendered by SiteFooter only — owner ruling
 * 2026-12-29: disclosure in the footer, no near-CTA labels (docs/15).
 * Copy lives in `src/lib/affiliate.ts`.
 */
export function AffiliateDisclosure({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`space-y-1.5 text-[11px] leading-relaxed text-[var(--km-muted)] ${className}`}>
      <p>{AMAZON_ASSOCIATE_DISCLOSURE}</p>
      <p>{AFFILIATE_PR_NOTICE}</p>
      <div
        className="rakuten-ws-credit"
        dangerouslySetInnerHTML={{ __html: RAKUTEN_WEB_SERVICE_CREDIT_HTML }}
      />
    </div>
  );
}
