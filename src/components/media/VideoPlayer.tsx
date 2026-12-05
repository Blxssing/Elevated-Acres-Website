"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { announcePlay, onOtherPlay } from "@/components/media/playback";
import type { VideoAsset } from "@/content/listings/types";

/**
 * A click-to-play video (brand film, showcase clips). Shows the poster and a play button;
 * loads nothing until pressed, then plays with native controls and captions if supplied.
 * Starting it pauses any other video; scrolling it out of view pauses it.
 */
export function VideoPlayer({ video, sizes, className = "" }: { video: VideoAsset; sizes: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !started) return;
    v.play().catch(() => {});
    const off = onOtherPlay(v, () => v.pause());
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
    });
    io.observe(v);
    return () => {
      off();
      io.disconnect();
    };
  }, [started]);

  return (
    <div className={`relative size-full ${className}`}>
      {started ? (
        <video
          ref={ref}
          controls
          playsInline
          preload="metadata"
          poster={video.poster.src}
          onPlay={(e) => announcePlay(e.currentTarget)}
          aria-label={video.title}
        >
          {video.files.map((f) => (
            <source key={f.src} src={f.src} type={f.type} />
          ))}
          {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
        </video>
      ) : (
        <>
          <ResponsiveImage image={video.poster} sizes={sizes} decorative />
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="group absolute inset-0 z-10 flex items-center justify-center bg-forest-950/15 transition-colors hover:bg-forest-950/30"
          >
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-ivory-50 text-forest-950 shadow-[0_12px_32px_-12px_rgba(11,31,14,0.6)] transition-transform duration-200 ease-[var(--ease-out-quiet)] group-hover:scale-105">
              <Icon name="play" className="ml-1 size-6" />
            </span>
            <span className="sr-only">
              Play video: {video.title}
              {video.durationSeconds ? `, ${formatDuration(video.durationSeconds)}` : ""}
            </span>
          </button>
          {video.durationSeconds && (
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-3 z-10 rounded-[var(--radius-control)] bg-forest-950/75 px-2 py-1 text-[0.75rem] font-semibold tabular-nums text-ivory-50"
            >
              {formatDuration(video.durationSeconds)}
            </span>
          )}
        </>
      )}
    </div>
  );
}

function formatDuration(s: number) {
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
}
