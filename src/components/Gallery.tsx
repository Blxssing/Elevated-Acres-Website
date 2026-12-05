"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { IllustrationBadge } from "@/components/media/MediaFrame";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import type { GalleryImage } from "@/content/listings/types";

/**
 * Swipeable on phones, a grid on larger screens. Each picture is a link to the full-size
 * file, so it works without JavaScript; with it, the link opens a lightbox instead: a
 * native modal <dialog> (focus trapped, Escape closes), arrow keys and swipe to move.
 */
export function Gallery({ images, label = "Photo gallery" }: { images: GalleryImage[]; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  if (images.length === 0) return null;
  const count = images.length;
  const go = (d: 1 | -1) => setIndex((i) => (i + d + count) % count);
  const current = images[index];

  function open(i: number, e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    opener.current = e.currentTarget;
    setIndex(i);
    dialog.current?.showModal();
  }

  return (
    <>
      <ul
        aria-label={label}
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
      >
        {images.map((img, i) => (
          <li key={`${img.src}-${i}`} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <figure>
              <a
                href={img.src}
                onClick={(e) => open(i, e)}
                className="group relative block aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] bg-ivory-200"
              >
                <ResponsiveImage
                  image={img}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 85vw"
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-[var(--ease-out-quiet)] group-hover:scale-[1.03]"
                />
                {img.source === "illustration" && <IllustrationBadge className="absolute right-3 top-3" />}
                <span className="absolute bottom-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-forest-950/60 text-ivory-50 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Icon name="expand" className="size-4" />
                </span>
                <span className="sr-only"> (open larger, picture {i + 1} of {count})</span>
              </a>
              <figcaption className="type-small mt-2 text-charcoal-500">{img.alt}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${label}: picture ${index + 1} of ${count}`}
        onClose={() => opener.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-forest-950/95 p-0 text-ivory-50 backdrop:bg-forest-950/80"
      >
        <div
          className="flex h-full flex-col"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="type-small tabular-nums text-ivory-300" aria-live="polite">
              {index + 1} / {count}
            </p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              autoFocus
              className="inline-flex size-12 items-center justify-center rounded-full border border-ivory-50/30 hover:bg-ivory-50 hover:text-forest-950"
            >
              <Icon name="close" className="size-5" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <figure className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 sm:px-20">
            <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
              <ResponsiveImage
                key={current.src}
                image={current}
                sizes="100vw"
                className="max-h-full w-auto max-w-full rounded-[var(--radius-card)] object-contain"
              />
              {current.source === "illustration" && <IllustrationBadge className="absolute right-2 top-2" />}
            </div>
            <figcaption className="type-small max-w-[68ch] py-4 text-center text-ivory-300">{current.alt}</figcaption>
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory-50/30 hover:bg-ivory-50 hover:text-forest-950 sm:inline-flex sm:left-5"
                >
                  <Icon name="chevronLeft" className="size-5" />
                  <span className="sr-only">Previous picture</span>
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory-50/30 hover:bg-ivory-50 hover:text-forest-950 sm:inline-flex sm:right-5"
                >
                  <Icon name="chevronRight" className="size-5" />
                  <span className="sr-only">Next picture</span>
                </button>
              </>
            )}
          </figure>
          {count > 1 && (
            <div className="flex justify-center gap-3 pb-5 sm:hidden">
              <button type="button" onClick={() => go(-1)} className="inline-flex size-12 items-center justify-center rounded-full border border-ivory-50/30">
                <Icon name="chevronLeft" className="size-5" />
                <span className="sr-only">Previous picture</span>
              </button>
              <button type="button" onClick={() => go(1)} className="inline-flex size-12 items-center justify-center rounded-full border border-ivory-50/30">
                <Icon name="chevronRight" className="size-5" />
                <span className="sr-only">Next picture</span>
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
