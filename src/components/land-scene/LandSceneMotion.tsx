"use client";

import { useEffect, useRef } from "react";

/*
  Scrubs the land scene with the scroll. Every moving part gets one Web Animation per property,
  paused, one second long, its keyframes placed at the scroll progress where they happen; one
  rAF-batched scroll handler then sets every animation's currentTime to progress x 1000. The
  scroll and the picture stay locked 1:1, forwards and backwards, with no smoothing lag.

  Performance (animation-performance): only transform, opacity and stroke-dashoffset (on
  pathLength-1 paths in one small SVG) move; no React state or inherited CSS variable is written
  per frame; the layout is measured on resize only, never inside the scroll frame.

  Without JavaScript, under reduced motion or on a short landscape screen this does nothing, and
  the section shows the finished scene with every step.
*/

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const LIVE = "(prefers-reduced-motion: no-preference) and (min-height: 560px)";
const PHONE = "(max-width: 1023px)";

type Value = string | number;
type Stop = [at: number, value: Value];

/** Step ranges in scroll progress: message, visit, beacons, sign. */
const STEPS: [number, number][] = [
  [0.1, 0.32],
  [0.32, 0.55],
  [0.55, 0.76],
  [0.76, 0.97],
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Keyframes for one property from progress stops; each segment eases out, the holds stay put. */
function frames(prop: string, stops: Stop[], easing = EASE): Keyframe[] {
  const out: Keyframe[] = [{ offset: 0, [prop]: stops[0][1], easing: "linear" }];
  for (const [at, value] of stops) out.push({ offset: clamp(at), [prop]: value, easing });
  out.push({ offset: 1, [prop]: stops[stops.length - 1][1] });
  return out;
}

export function LandSceneMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = ref.current?.closest<HTMLElement>("[data-ls]");
    const box = host?.querySelector<HTMLElement>(".ls__stage");
    if (!host || !box || typeof Element.prototype.animate !== "function") return;
    const section: HTMLElement = host;
    const stage: HTMLElement = box;

    const live = window.matchMedia(LIVE);
    const phone = window.matchMedia(PHONE);
    let anims: Animation[] = [];
    let top = 0;
    let dist = 1;
    let last = -1;
    let frame = 0;

    const $$ = <T extends Element>(sel: string) => Array.from(section.querySelectorAll<T>(sel));
    const add = (el: Element, prop: string, stops: Stop[], easing?: string) => {
      const a = el.animate(frames(prop, stops, easing), { duration: 1000, fill: "both" });
      a.pause();
      anims.push(a);
    };

    function build() {
      // the boundary lines draw from the near edge outwards, staggered
      $$<SVGPathElement>(".ls-draw").forEach((el, i) => {
        const t = 0.01 + i * 0.008;
        add(el, "strokeDashoffset", [
          [t, 1],
          [t + 0.09, 0],
        ]);
      });

      // pins drop one after another; the ones not chosen step back once the visit starts
      $$<SVGGElement>(".ls-pin").forEach((el, i) => {
        const t = 0.12 + i * 0.028;
        const chosen = el.hasAttribute("data-chosen");
        add(el, "transform", [
          [t, "translateY(-40px)"],
          [t + 0.06, "translateY(0px)"],
        ]);
        add(
          el,
          "opacity",
          chosen
            ? [
                [t, 0],
                [t + 0.03, 1],
              ]
            : [
                [t, 0],
                [t + 0.03, 1],
                [0.34, 1],
                [0.4, 0.3],
              ],
        );
      });
      $$<SVGEllipseElement>(".ls-pin-shadow").forEach((el, i) => {
        const t = 0.12 + i * 0.028;
        const chosen = section.querySelector(`.ls-pin[data-pin="${el.dataset.pin}"]`)?.hasAttribute("data-chosen");
        add(
          el,
          "opacity",
          chosen
            ? [
                [t + 0.02, 0],
                [t + 0.06, 0.45],
              ]
            : [
                [t + 0.02, 0],
                [t + 0.06, 0.45],
                [0.34, 0.45],
                [0.4, 0.12],
              ],
        );
      });

      // the walk: the route draws while the walker travels it at the same rate
      const route = section.querySelector<SVGPathElement>(".ls-route");
      if (route) {
        add(
          route,
          "strokeDashoffset",
          [
            [0.36, 1],
            [0.52, 0],
          ],
          "linear",
        );
      }
      const walker = section.querySelector<SVGGElement>(".ls-walker");
      if (walker) {
        const p: [number, number][] = JSON.parse(walker.dataset.points ?? "[]");
        const lens = p.map((q, i) => (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0));
        const total = lens.reduce((a, b) => a + b, 0) || 1;
        let run = 0;
        const stops: Stop[] = p.map((q, i) => {
          run += lens[i];
          return [0.36 + (0.16 * run) / total, `translate(${q[0]}px, ${q[1]}px)`];
        });
        add(walker, "transform", stops, "linear");
        add(walker, "opacity", [
          [0.33, 0],
          [0.36, 1],
          [0.56, 1],
          [0.62, 0],
        ]);
      }

      // the beacons come up at the four corners, then the boundary is walked in gold
      $$<SVGGElement>(".ls-beacon").forEach((el, i) => {
        const t = 0.57 + i * 0.03;
        add(el, "transform", [
          [t, "scale(0)"],
          [t + 0.05, "scale(1)"],
        ]);
        add(el, "opacity", [
          [t, 0],
          [t + 0.02, 1],
        ]);
      });
      const outline = section.querySelector(".ls-plot-line");
      if (outline) {
        add(outline, "strokeDashoffset", [
          [0.6, 1],
          [0.74, 0],
        ]);
      }

      // agreed: the plot fills and the tag rises
      const fill = section.querySelector(".ls-plot-fill");
      if (fill) {
        add(fill, "opacity", [
          [0.78, 0],
          [0.87, 0.5],
        ]);
      }
      const tag = section.querySelector(".ls-tag");
      if (tag) {
        add(tag, "transform", [
          [0.84, "translateY(14px)"],
          [0.92, "translateY(0px)"],
        ]);
        add(tag, "opacity", [
          [0.84, 0],
          [0.89, 1],
        ]);
      }

      // the steps: desktop dims the ones not current; a phone shows one at a time
      const onPhone = phone.matches;
      $$<HTMLElement>(".ls__step").forEach((el, i) => {
        const [a, b] = STEPS[i];
        const first = i === 0;
        const lastStep = i === STEPS.length - 1;
        if (onPhone) {
          const stops: Stop[] = first
            ? [[0, 1]]
            : [
                [a - 0.03, 0],
                [a, 1],
              ];
          if (!lastStep) stops.push([b - 0.03, 1], [b, 0]);
          add(el, "opacity", stops, "linear");
          if (!first) {
            add(el, "transform", [
              [a - 0.03, "translateY(10px)"],
              [a + 0.02, "translateY(0px)"],
            ]);
          }
        } else {
          const stops: Stop[] = [
            [a - 0.03, 0.75],
            [a, 1],
          ];
          if (!lastStep) stops.push([b - 0.03, 1], [b, 0.85]);
          add(el, "opacity", stops, "linear");
        }
      });
      $$<HTMLElement>(".ls__fill").forEach((el, i) => {
        const [a, b] = STEPS[i];
        add(
          el,
          "transform",
          [
            [a, "scaleX(0)"],
            [b, "scaleX(1)"],
          ],
          "linear",
        );
      });
    }

    function measure() {
      top = section.getBoundingClientRect().top + window.scrollY;
      dist = Math.max(1, section.offsetHeight - stage.offsetHeight);
      last = -1;
      paint();
    }

    function paint() {
      frame = 0;
      const p = clamp((window.scrollY - top) / dist);
      if (p === last) return;
      last = p;
      const t = p * 1000;
      for (const a of anims) a.currentTime = t;
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const ro = new ResizeObserver(() => measure());

    function start() {
      section.classList.add("is-live");
      build();
      measure();
      ro.observe(section);
      window.addEventListener("scroll", onScroll, { passive: true });
      document.fonts?.ready.then(measure);
    }
    function stop() {
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      anims.forEach((a) => a.cancel());
      anims = [];
      section.classList.remove("is-live");
    }
    const sync = () => {
      stop();
      if (live.matches) start();
    };

    sync();
    live.addEventListener("change", sync);
    phone.addEventListener("change", sync);
    return () => {
      live.removeEventListener("change", sync);
      phone.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <span ref={ref} hidden />;
}
