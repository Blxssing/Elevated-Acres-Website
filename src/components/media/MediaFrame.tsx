import type { ReactNode } from "react";
import type { MediaSource } from "@/content/listings/types";

/**
 * Label for AI-generated or drawn media. Required by the site's rules: an illustration is
 * never shown as a photo or footage of a real development. Carries data-illustration so
 * every instance can be audited before launch.
 */
export function IllustrationBadge({ className = "" }: { className?: string }) {
  return (
    <span
      data-illustration=""
      className={`inline-flex items-center rounded-[var(--radius-control)] bg-forest-950/80 px-2 py-1 text-[0.75rem] font-semibold leading-none tracking-[0.06em] text-ivory-50 backdrop-blur-sm ${className}`}
    >
      Illustration
    </span>
  );
}

const ratios = {
  "3/2": "aspect-[3/2]",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-video",
  "21/9": "aspect-[21/9]",
  "1/1": "aspect-square",
} as const;

export type FrameRatio = keyof typeof ratios;

/**
 * A fixed-ratio box for an image or video, with the Illustration label when the source
 * is not real, and an optional caption. The child fills the frame.
 */
export function MediaFrame({
  ratio = "3/2",
  source,
  caption,
  className = "",
  children,
}: {
  ratio?: FrameRatio;
  source?: MediaSource;
  caption?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const frame = (
    <div
      className={`relative overflow-hidden rounded-[var(--radius-card)] bg-ivory-200 [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover [&_video]:absolute [&_video]:inset-0 [&_video]:size-full [&_video]:object-cover ${ratios[ratio]} ${caption ? "" : className}`}
    >
      {children}
      {source === "illustration" && <IllustrationBadge className="absolute right-3 top-3 z-10" />}
    </div>
  );
  if (!caption) return frame;
  return (
    <figure className={className}>
      {frame}
      <figcaption className="type-small mt-3 text-charcoal-500">{caption}</figcaption>
    </figure>
  );
}
