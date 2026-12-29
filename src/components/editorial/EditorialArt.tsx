import Image from "next/image";
import { artSrcForSlot } from "@/lib/editorial/artThumb";

/** Tiny warm paper LQIP — avoids grey flash without per-file blur generation. */
export const WARM_BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAGcP//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAQUCf//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQMBAT8Bf//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQIBAT8Bf//Z";

export function EditorialArt({
  src,
  alt,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
  /** Heroes prefer 84–88; thumbs can pass ~72. */
  quality = 84,
  objectPosition = "50% 50%",
  /** Shared element name for same-art route transitions. */
  transitionName,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  objectPosition?: string;
  transitionName?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[var(--km-surface-warm)] ${className ?? ""}`}
      style={transitionName ? { viewTransitionName: transitionName } : undefined}
    >
      <Image
        src={artSrcForSlot(src, sizes)}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        placeholder="blur"
        blurDataURL={WARM_BLUR_DATA_URL}
        className="object-cover"
        style={{ objectPosition }}
      />
    </div>
  );
}
