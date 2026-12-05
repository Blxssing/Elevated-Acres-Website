"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { announcePlay, mayAutoplay, onOtherPlay } from "@/components/media/playback";
import type { VideoAsset } from "@/content/listings/types";

const MOBILE = "(max-width: 767px)";

/**
 * A silent, looping background video (hero, section bands).
 *
 * - The poster is a real <picture> and is what loads first (it can be the LCP image).
 * - No video bytes until the frame is in view; never under reduced motion, Save-Data or
 *   2G, where the poster simply stays.
 * - Pauses when scrolled away, and when another video starts.
 * - A visible pause/play button (WCAG 2.2.2). A pause by the visitor sticks.
 * - On phones, the portrait encode and poster are used when supplied.
 */
export function VideoLoop({
  video,
  sizes = "100vw",
  priority = false,
  className = "",
  controlsClassName = "bottom-4 right-4",
}: {
  video: VideoAsset;
  sizes?: string;
  priority?: boolean;
  className?: string;
  controlsClassName?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [armed, setArmed] = useState(false); // sources attached
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    const v = ref.current;
    if (!el || !v) return;
    const auto = mayAutoplay();
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!auto || userPaused.current) return;
          setArmed(true);
          // Sources render on the next commit; play once they are attached.
          requestAnimationFrame(() => {
            v.load();
            v.play().catch(() => {});
          });
        } else {
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    const off = onOtherPlay(v, () => v.pause());
    return () => {
      io.disconnect();
      off();
    };
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (playing) {
      userPaused.current = true;
      v.pause();
    } else {
      userPaused.current = false;
      if (!armed) {
        setArmed(true);
        requestAnimationFrame(() => {
          v.load();
          v.play().catch(() => {});
        });
      } else {
        v.play().catch(() => {});
      }
    }
  }

  const poster = video.mobile ? (
    <picture className="contents">
      {video.mobile.poster.sources?.map((s) => (
        <source key={`m-${s.type}`} media={MOBILE} type={s.type} srcSet={s.srcSet} sizes="100vw" />
      ))}
      <source media={MOBILE} srcSet={video.mobile.poster.src} />
      {video.poster.sources?.map((s) => (
        <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={sizes} />
      ))}
      <img
        src={video.poster.src}
        alt=""
        width={video.poster.width}
        height={video.poster.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  ) : (
    <ResponsiveImage image={video.poster} sizes={sizes} priority={priority} decorative />
  );

  return (
    <div ref={wrap} className={`relative size-full ${className}`}>
      {poster}
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={(e) => {
          setPlaying(true);
          announcePlay(e.currentTarget);
        }}
        onPause={() => setPlaying(false)}
        className={`transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
      >
        {armed &&
          video.mobile?.files.map((f) => <source key={`m-${f.src}`} src={f.src} type={f.type} media={MOBILE} />)}
        {armed && video.files.map((f) => <source key={f.src} src={f.src} type={f.type} />)}
      </video>
      <button
        type="button"
        onClick={toggle}
        className={`absolute z-10 inline-flex size-11 items-center justify-center rounded-full border border-ivory-50/50 bg-forest-950/60 text-ivory-50 backdrop-blur-sm transition-colors hover:bg-forest-950/85 ${controlsClassName}`}
      >
        <Icon name={playing ? "pause" : "play"} className="size-4" />
        <span className="sr-only">{playing ? `Pause video: ${video.title}` : `Play video: ${video.title}`}</span>
      </button>
    </div>
  );
}
