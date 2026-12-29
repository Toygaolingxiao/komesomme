import type { ReactNode } from "react";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { EditorialCollectionLink } from "@/components/editorial/EditorialTrackLinks";
import { TransitionLink } from "@/components/editorial/TransitionLink";
import { artViewTransitionName } from "@/lib/editorial/artTransition";
import type { Story } from "@/lib/editorial/stories";

export function StoryLink({
  story,
  className,
  children,
}: {
  story: Story;
  className?: string;
  children: ReactNode;
}) {
  return story.collectionSlug ? (
    <EditorialCollectionLink href={story.href} slug={story.collectionSlug} className={className}>
      {children}
    </EditorialCollectionLink>
  ) : (
    <TransitionLink href={story.href} className={className}>
      {children}
    </TransitionLink>
  );
}

export function StoryArt({
  story,
  className,
  sizes,
  priority = false,
}: {
  story: Story;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  if (!story.art) {
    return <span aria-hidden className={`block bg-[var(--km-surface-warm)] ${className}`} />;
  }
  return (
    <EditorialArt
      src={story.art}
      alt=""
      className={className}
      sizes={sizes}
      priority={priority}
      transitionName={
        story.collectionSlug ? artViewTransitionName("collection", story.collectionSlug) : undefined
      }
    />
  );
}

export function StoryMeta({ story, label }: { story: Story; label?: string }) {
  return (
    <span className="flex flex-wrap items-baseline gap-x-2.5 text-[12px] text-[var(--km-muted)]">
      {story.seasonMonth ? (
        <span className="text-[var(--km-accent-ink)]">{story.seasonMonth}月の季節</span>
      ) : label ? (
        <span className="text-[var(--km-brown)]">{label}</span>
      ) : null}
      <span>{story.date}</span>
    </span>
  );
}
