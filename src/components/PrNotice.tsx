import { AFFILIATE_PR_LABEL, AFFILIATE_PR_NOTICE } from "@/lib/affiliate";

/** Near-CTA PR notice: readable size/contrast, above the links (docs/15). */
export function PrNotice({ className = "" }: { className?: string }) {
  return (
    <p
      data-affiliate-pr-notice
      className={`text-[12px] leading-snug text-[var(--km-brown)] ${className}`}
    >
      <span className="font-semibold">{AFFILIATE_PR_LABEL}</span>
      <span aria-hidden>｜</span>
      {AFFILIATE_PR_NOTICE}
    </p>
  );
}
