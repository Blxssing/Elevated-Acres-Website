"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";

/**
 * The homepage banner's video, after the reference mockup: the poster with a round white play
 * button; a click swaps in the video with its controls and plays it (with sound, since the
 * visitor asked for it). Nothing loads until then. Without JavaScript the poster stays.
 *
 * The owner chose to show this video without an "Illustration" label (6 December 2026); no text
 * on the page says it shows an Elevated Acres development.
 */
export function BannerVideo({ src, poster, label, children }: { src: string; poster: string; label: string; children: ReactNode }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      // no speech in the video: its words are on screen
      <video className="lx-banner__video" src={src} poster={poster} controls autoPlay playsInline preload="none" />
    );
  }
  return (
    <>
      {children}
      <button type="button" className="lx-banner__play" onClick={() => setPlaying(true)} aria-label={label}>
        <Icon name="play" className="size-6 translate-x-px" />
      </button>
    </>
  );
}
