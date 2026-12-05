"use client";

import { useRef } from "react";
import { Icon } from "@/components/Icon";
import { IllustrationBadge } from "@/components/media/MediaFrame";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import type { VideoAsset } from "@/content/listings/types";

/**
 * A horizontal row of click-to-play videos. Scrolls by touch, trackpad or the previous
 * and next buttons; every play button is reachable by Tab. One video plays at a time
 * (VideoPlayer handles that).
 */
export function VideoRail({ videos, label, dark = false }: { videos: VideoAsset[]; label: string; dark?: boolean }) {
  const list = useRef<HTMLUListElement>(null);

  function scroll(dir: 1 | -1) {
    const el = list.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  }

  const btn = dark
    ? "border-ivory-50/40 text-ivory-50 hover:bg-ivory-50 hover:text-forest-950"
    : "border-charcoal-900/30 text-charcoal-900 hover:bg-charcoal-900 hover:text-ivory-50";

  return (
    <div role="region" aria-label={label}>
      <div className="mb-5 hidden justify-end gap-2 md:flex">
        <button type="button" onClick={() => scroll(-1)} className={`inline-flex size-12 items-center justify-center rounded-full border transition-colors ${btn}`}>
          <Icon name="chevronLeft" className="size-5" />
          <span className="sr-only">Previous videos</span>
        </button>
        <button type="button" onClick={() => scroll(1)} className={`inline-flex size-12 items-center justify-center rounded-full border transition-colors ${btn}`}>
          <Icon name="chevronRight" className="size-5" />
          <span className="sr-only">Next videos</span>
        </button>
      </div>
      <ul
        ref={list}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {videos.map((v) => (
          <li key={v.title} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
            <figure>
              <div className="relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-forest-800 [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover [&_video]:absolute [&_video]:inset-0 [&_video]:size-full [&_video]:bg-forest-950 [&_video]:object-contain">
                <VideoPlayer video={v} sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 82vw" />
                {v.source === "illustration" && <IllustrationBadge className="pointer-events-none absolute right-3 top-3 z-20" />}
              </div>
              <figcaption className={`type-small mt-3 ${dark ? "text-ivory-300" : "text-charcoal-700"}`}>{v.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
