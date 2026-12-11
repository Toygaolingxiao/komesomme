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
    <a
      href={amazonSearchUrl(query)}
      target="_blank"
      rel={AFFILIATE_LINK_REL}
      onClick={() => track("amazon_click", { dogu_item: item })}
      className={`text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`}
    >
      Amazonで見る
    </a>
  );
}
