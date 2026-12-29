"use client";

import { AFFILIATE_LINK_REL, amazonSearchUrl } from "@/lib/affiliate";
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
