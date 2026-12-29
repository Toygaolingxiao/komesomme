import Link from "next/link";
import {
  readingCategoryLabel,
  type ReadingCategoryId,
} from "@/data/editorial/readings";

/** Article-page label: which 読みもの category this piece belongs to. */
export function ReadingCategoryTag({ category }: { category: ReadingCategoryId }) {
  return (
    <p className="text-[12px] text-[var(--km-muted)]">
      <Link
        href="/discover#reading"
        className="rounded-full border border-[var(--km-border)] bg-[var(--km-surface-warm)] px-2.5 py-1 font-medium text-[var(--km-brown)]"
      >
        読みもの・{readingCategoryLabel(category)}
      </Link>
    </p>
  );
}
