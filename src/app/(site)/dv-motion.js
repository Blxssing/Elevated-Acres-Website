/* eslint-disable */
// Motion for the reference-style homepage (loader, curtain, split headings, sliding cards,
// mosaics, closing panel) and the product-page card slider. Owner's references, 15 Dec.
// Only transform, opacity and clip-path move. Reduced motion: everything static, no autoplay.
export function initDevun() {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => [...r.querySelectorAll(s)];
  const lenis = (window.__ea && window.__ea.lenis) || null;
  const root = document.documentElement;

  /* ---------- home */
  const dv = q("[data-dv]");
  if (dv) {
    const loader = q("[data-dv-loader]"), header = q("[data-header]");
    const marks = qa("[data-dv-mark]"), fades = qa("[data-dv-fade]");
    const done = () => { loader.style.visibility = "hidden"; root.style.overflow = ""; lenis && lenis.start(); };
    const seen = root.classList.contains("intro-seen");
    if (RM || seen || location.search.includes("nointro") || scrollY > 0) done();
    else {
      // Welcome intro (Kev, 16 Dec), once per visit. The words already move in CSS from the first
      // paint; here the sheet lifts on a curve about 1.45 s after the page started, or at once
      // if the scripts arrived later than that, and the hero comes in behind it.
      try { sessionStorage.setItem("ea-intro", "1"); } catch (e) {}
      root.style.overflow = "hidden"; lenis && lenis.stop();
      gsap.set(marks, { xPercent: -30, autoAlpha: 0 });
      gsap.set(fades, { autoAlpha: 0, y: 16 });
      gsap.set(header, { autoAlpha: 0 });
      const wait = Math.max(0, 1.45 - performance.now() / 1000);
      const tl = gsap.timeline({ onComplete: done, delay: wait });
      tl.to([q(".dv-loader__in", loader), q(".dv-loader__skip", loader)], { autoAlpha: 0, y: -16, duration: 0.25, ease: "power2.out" }, 0)
        .fromTo(loader, { clipPath: "ellipse(62% 190% at 50% 0%)" }, { clipPath: "ellipse(62% 0% at 50% 0%)", duration: 0.8, ease: "power3.inOut" }, 0.1)
        .to(marks, { xPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.3)
        .to([header, ...fades], { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" }, 0.55);
      // a tap, key or scroll lifts the sheet straight away, twice as fast
      const skip = () => { if (tl.progress() === 0) tl.restart(false); tl.timeScale(2); };
      loader.addEventListener("click", skip);
      ["keydown", "wheel", "touchstart"].forEach((ev) => addEventListener(ev, skip, { once: true, passive: true }));
    }

    // project reel: one card per scroll step, the centre card large, the rest smaller and veiled
    const reel = q("[data-dv-reel]");
    // phones (under 768px): the cards sit in a plain swipe row in CSS, so no pin and no scroll steps
    const PHONE = matchMedia("(max-width: 767px)").matches;
    if (reel && PHONE) {
      const track = q("[data-dv-track]", reel), cards = qa("[data-dv-rcard]", reel), glow = q("[data-dv-glow]", reel);
      cards.forEach((c) => (q("a", c).tabIndex = 0));
      let last = -1, tick = 0;
      // the card nearest the middle grows and brightens, its neighbours shrink and veil, the glow takes its colour
      const upd = () => {
        tick = 0;
        const mid = track.scrollLeft + track.clientWidth / 2;
        let near = 0, best = 1e9;
        cards.forEach((c, i) => {
          const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / (c.offsetWidth + 12), a = Math.abs(d);
          c.style.setProperty("--s", (1 - Math.min(a, 2) * 0.09).toFixed(3));
          c.style.setProperty("--v", (Math.min(a, 1.4) * 0.34).toFixed(3));
          if (a < best) { best = a; near = i; }
        });
        if (near !== last) {
          last = near;
          cards.forEach((c, i) => c.classList.toggle("is-on", i === near));
          glow && glow.style.setProperty("--g", cards[near].style.getPropertyValue("--glow"));
        }
      };
      track.addEventListener("scroll", () => { if (!tick) tick = requestAnimationFrame(upd); }, { passive: true });
      addEventListener("resize", upd);
      upd();
      // one small nudge the first time the row comes into view, so people know it swipes
      if (!RM && "IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => {
          if (!es[0].isIntersecting) return;
          io.disconnect();
          track.scrollTo({ left: 56, behavior: "smooth" });
          setTimeout(() => track.scrollTo({ left: 0, behavior: "smooth" }), 700);
        }, { threshold: 0.7 });
        io.observe(track);
      }
    }
    if (reel && !PHONE) {
      const cards = qa("[data-dv-rcard]", reel), glow = q("[data-dv-glow]", reel), START = 2, STEPS = 3;
      const layout = (p) => {
        const step = cards[0].offsetWidth * 0.84;
        cards.forEach((c, i) => {
          const d = i - p, a = Math.abs(d);
          gsap.set(c, { x: d * step, scale: 1 - Math.min(a, 2) * 0.17, zIndex: 10 - Math.round(a) });
          gsap.set(q(".dv-rcard__veil", c), { opacity: Math.min(a, 1.6) * 0.42 });
          q("a", c).tabIndex = a < 0.5 ? 0 : -1;
          c.classList.toggle("is-on", a < 0.5);
        });
        glow.style.setProperty("--g", cards[Math.round(p)].style.getPropertyValue("--glow"));
      };
      layout(START);
      addEventListener("resize", () => layout(START));
      if (!RM) {
        const state = { p: START };
        gsap.to(state, {
          p: START + STEPS, ease: "none", onUpdate: () => layout(state.p),
          scrollTrigger: { trigger: reel, start: "top top", end: () => "+=" + innerHeight * 0.85 * STEPS, pin: q(".dv-reel__pin", reel), scrub: 0.3,
            // each scroll step lands in about half a second on a firm ease-out, like a card deck (owner's reference video, 19 Dec)
            snap: { snapTo: 1 / STEPS, duration: { min: 0.3, max: 0.5 }, delay: 0.05, ease: "power3.out" }, invalidateOnRefresh: true },
        });
      }
    }

    if (!RM) {
      const st = (trigger, start, end) => ({ trigger, start, end, scrub: 0.6 });
      // hero: the photo drifts, the wordmark lifts away
      // the hero photo stays still and unzoomed (owner, 16 Dec: no zooming, keep it sharp)
      // split headings: line one from the left, line two from the right, meeting as you scroll in
      qa(".dv-split").forEach((h) => {
        const t = st(h, "top bottom", "top 40%");
        gsap.fromTo(q("[data-dv-l]", h), { xPercent: -45 }, { xPercent: 0, ease: "none", scrollTrigger: t });
        gsap.fromTo(q("[data-dv-r]", h), { xPercent: 35 }, { xPercent: 0, ease: "none", scrollTrigger: { ...t } });
      });
      // cards and stats: the photo slides in from its side, the words from the other
      qa("[data-dv-x]").forEach((el) => {
        const dir = Number(el.dataset.dvX);
        gsap.fromTo(el, { xPercent: dir * 28, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, ease: "none", scrollTrigger: st(el, "top 98%", "top 55%") });
      });
      // the outlined wordmark down the side drifts with the scroll
      const vert = q("[data-dv-vert]");
      vert && gsap.fromTo(vert, { yPercent: 10 }, { yPercent: -30, ease: "none", scrollTrigger: st(q(".dv-about"), "top bottom", "bottom top") });
      // project mosaics: each tile comes in from its own side and settles into the grid
      const off = { l: [-40, 0], r: [40, 0], u: [0, -40], d: [0, 40] };
      qa("[data-dv-tile]").forEach((el, i) => {
        const [x, y] = off[el.dataset.dvTile] || [0, 30];
        gsap.fromTo(el, { xPercent: x, yPercent: y, autoAlpha: 0 }, { xPercent: 0, yPercent: 0, autoAlpha: 1, ease: "none", scrollTrigger: st(el, "top 100%", `top ${62 - (i % 3) * 6}%`) });
      });
      // closing panel: the photo rises into place, the headline slides in from the right
      const close = q("[data-dv-close]");
      if (close) {
        gsap.fromTo(q("[data-dv-close-media] img", close), { yPercent: -18 }, { yPercent: 0, ease: "none", scrollTrigger: st(close, "top bottom", "top top") });
        qa("[data-dv-in]", close).forEach((el, i) => gsap.fromTo(el, { xPercent: 30, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, ease: "none", scrollTrigger: st(close, `top ${85 - i * 6}%`, `top ${30 - i * 4}%`) }));
      }
    }
  }

  /* ---------- product pages: card slider */
  qa("[data-ps]").forEach((ps) => {
    const data = JSON.parse(q(".ps__data", ps).textContent);
    const bgs = qa(".ps__bg", ps), cards = qa(".ps__card", ps), deck = q("[data-ps-cards]", ps);
    const title = q("[data-ps-title]", ps), text = q("[data-ps-text]", ps), num = q("[data-ps-num]", ps), bar = q("[data-ps-bar]", ps);
    const N = data.length, DUR = 6;
    let cur = 0, busy = false, timer = null, paused = false, visible = true;
    // the deck shows the slides after the current one, in order
    const order = () => {
      for (let k = 1; k <= N; k++) {
        const c = cards[(cur + k) % N];
        c.style.order = k; c.hidden = k === N; c.tabIndex = k === N ? -1 : 0;
      }
    };
    const runBar = () => {
      gsap.killTweensOf(bar);
      if (RM) return gsap.set(bar, { scaleX: (cur + 1) / N });
      gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: "none" });
    };
    const schedule = () => {
      clearTimeout(timer);
      if (RM || paused || !visible) return;
      timer = setTimeout(() => go(cur + 1), DUR * 1000);
    };
    const setText = (i) => {
      const lines = qa(".ln > span", title);
      lines[0].textContent = data[i].t1; lines[1].textContent = data[i].t2; text.textContent = data[i].text;
      num.textContent = i + 1;
    };
    function go(to) {
      const next = ((to % N) + N) % N;
      if (busy || next === cur) return;
      busy = true;
      const card = cards[next], from = card.hidden ? null : card.getBoundingClientRect(), box = ps.getBoundingClientRect();
      const nb = bgs[next], lines = qa(".ln > span", title);
      const finish = () => {
        bgs[cur].classList.remove("is-on"); nb.classList.add("is-on");
        gsap.set(nb, { clearProps: "clipPath,zIndex" });
        cur = next; order(); busy = false; runBar(); schedule();
      };
      if (RM) { setText(next); finish(); return; }
      // the chosen card grows out of its place, with its own rounded corners, until it fills the screen
      const round = getComputedStyle(card).borderTopLeftRadius;
      const ins = from
        ? `inset(${from.top - box.top}px ${box.right - from.right}px ${box.bottom - from.bottom}px ${from.left - box.left}px round ${round})`
        : `inset(50% 50% 50% 50% round ${round})`;
      gsap.set(nb, { zIndex: 2, clipPath: ins, autoAlpha: 1 });
      gsap.to(card, { autoAlpha: 0, duration: 0.25 });
      const tl = gsap.timeline({ onComplete: () => { gsap.set(card, { clearProps: "opacity,visibility" }); finish(); } });
      tl.to(nb, { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 0.85, ease: "power3.inOut" }, 0)
        .to([...lines, text], { yPercent: -110, autoAlpha: 0, duration: 0.35, stagger: 0.04, ease: "power2.in" }, 0)
        // the rest of the deck slides one place left
        .to(deck, { x: () => -(card.offsetWidth + 16), duration: 0.7, ease: "power3.inOut" }, 0.05)
        .add(() => { setText(next); gsap.set(deck, { x: 0 }); }, 0.85)
        .fromTo([...lines, text], { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "expo.out", immediateRender: false }, 0.9);
    }
    q("[data-ps-next]", ps).addEventListener("click", () => go(cur + 1));
    q("[data-ps-prev]", ps).addEventListener("click", () => go(cur - 1));
    cards.forEach((c, i) => c.addEventListener("click", () => go(i)));
    // pause while the visitor is pointing at or tabbing through the slider, or it is off-screen
    ps.addEventListener("pointerenter", () => { paused = true; clearTimeout(timer); gsap.getTweensOf(bar).forEach((t) => t.pause()); });
    ps.addEventListener("pointerleave", () => { paused = false; runBar(); schedule(); });
    ps.addEventListener("focusin", () => { paused = true; clearTimeout(timer); });
    ps.addEventListener("focusout", (e) => { if (!ps.contains(e.relatedTarget)) { paused = false; schedule(); } });
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? schedule() : clearTimeout(timer); }).observe(ps);
    let x0 = null;
    ps.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    ps.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
    order(); runBar(); schedule();
  });
}
