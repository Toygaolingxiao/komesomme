"use client";

import {
  AFFILIATE_LINK_REL,
  AFFILIATE_PR_LABEL,
  AFFILIATE_PR_NOTICE,
  amazonSearchUrl,
} from "@/lib/affiliate";
import { track } from "@/lib/analytics";
import { FOCUS } from "@/components/matrix/shared";

export function DoguAmazonLink({
  query,
  item,
}: {
  query: string;
  item: string;
}) {
  return (
    <div>
      <p
        data-affiliate-pr-notice
        className="mb-1 text-[12px] leading-snug text-[var(--km-brown)]"
      >
        <span className="font-semibold">{AFFILIATE_PR_LABEL}</span>
        <span aria-hidden>｜</span>
        {AFFILIATE_PR_NOTICE}
      </p>
      <a
      href={amazonSearchUrl(query)}
      target="_blank"
      rel={AFFILIATE_LINK_REL}
      onClick={() => track("amazon_click", { dogu_item: item })}
      className={`block w-full no-underline ${FOCUS}`}
    >
      <span className="relative inline-flex min-h-10 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--km-border)] bg-[var(--km-surface)] px-2 py-2 text-center text-[12px] font-medium text-[var(--km-ink)] transition hover:bg-[var(--km-surface-warm)]">
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1"
          style={{ backgroundColor: "#e8c84a" }}
        />
        Amazonで見る
        </span>
      </a>
    </div>
  );
}
