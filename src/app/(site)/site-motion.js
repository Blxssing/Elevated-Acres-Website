/* eslint-disable */
// The site's motion layer, ported unchanged from the approved preview (scratchpad site.js).
// Uses window.gsap, window.ScrollTrigger, window.Lenis and window.EA_SHEETS, set by SiteMotion.tsx.
/* Elevated Acres preview v2: one motion layer for every page.
   GSAP + ScrollTrigger for scroll scenes, Lenis smooth scroll on mouse/trackpad devices only
   (phones keep native scrolling), CSS for hovers and reveals. Reduced motion: everything static. */
export function initSite() {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => [...r.querySelectorAll(s)];
  const ea = (window.__ea = {});
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll (desktop) synced with ScrollTrigger */
  let lenis = null;
  if (FINE && !RM && window.Lenis) {
    /* slower, calmer glide so people can take in the pictures and read (owner, 16 Dec); touch keeps the phone's own scroll */
    lenis = new Lenis({ lerp: 0.07, wheelMultiplier: 0.7, touchMultiplier: 1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    ea.lenis = lenis;
  }

  /* ---------- dropdown menu: every page link, the WhatsApp actions, call and map */
  const menuBtn = q("[data-menu-btn]"), menu = q("[data-menu]");
  if (menuBtn && menu) {
    const isOpen = () => !menu.hidden;
    const openMenu = () => {
      /* grow out of the menu button: measure the open sheet, put its transform origin on the button's centre */
      menu.style.transition = "none"; menu.hidden = false;
      const bb = menuBtn.getBoundingClientRect(), mb = menu.getBoundingClientRect();
      menu.style.transformOrigin = `${bb.left + bb.width / 2 - mb.left}px ${bb.top + bb.height / 2 - mb.top}px`;
      menu.classList.add("is-entering"); void menu.offsetWidth; menu.style.transition = "";
      menuBtn.setAttribute("aria-expanded", "true");
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.remove("is-entering")));
      const first = q("a", menu); first && first.focus({ preventScroll: true });
    };
    const closeMenu = (focusBtn) => {
      if (!isOpen()) return;
      menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false");
      if (focusBtn) menuBtn.focus({ preventScroll: true });
    };
    const here = location.pathname.replace(/\/$/, "") || "/";
    qa(".menu__pages a", menu).forEach((a) => {
      const path = new URL(a.href, location.href).pathname.replace(/\/$/, "") || "/";
      if (!a.hash && path === here) a.setAttribute("aria-current", "page");
    });
    menuBtn.addEventListener("click", () => (isOpen() ? closeMenu(false) : openMenu()));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(false); });
    document.addEventListener("click", (e) => { if (isOpen() && !menu.contains(e.target) && !menuBtn.contains(e.target)) closeMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) closeMenu(true); });
    menu.addEventListener("focusout", (e) => { if (e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== menuBtn) closeMenu(false); });
  }

  /* ---------- header: transparent over the hero, solid once you scroll */
  const header = q("[data-header]");
  const setHeader = () => header && header.classList.toggle("is-solid", scrollY > 40);
  addEventListener("scroll", setHeader, { passive: true });
  setHeader();

  /* ---------- section reveals (fade up once) */
  const targets = qa("[data-reveal], [data-reveal-stagger]");
  if (RM || !("IntersectionObserver" in window)) targets.forEach((t) => t.classList.add("is-in"));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    targets.forEach((t) => io.observe(t));
  }
  ea.revealAll = () => targets.forEach((t) => t.classList.add("is-in"));

  /* ---------- floating WhatsApp: hidden over the first screen, where the header button already shows */
  const fab = q(".wa-fab"), top = q("[data-hero], .page-hero, .dv-hero, .ps");
  if (fab && top && "IntersectionObserver" in window) {
    document.documentElement.classList.add("fab-wait");
    new IntersectionObserver(([e]) => document.documentElement.classList.toggle("past-top", !e.isIntersecting), { rootMargin: "0px 0px -40% 0px" }).observe(top);
  }

  /* ---------- plot finder: the answers become the WhatsApp message */
  qa("[data-finder]").forEach((f) => {
    const go = q("[data-finder-go]", f);
    const val = (n) => (q(`input[name="${n}"]:checked`, f) || {}).value || "";
    const update = () => {
      const see = val("f-see");
      const ask = see === "Free site visit" ? "I'd like a free site visit. The day that suits me is: "
        : see === "Video call" ? "I'd like a video-call visit. My time zone is: " : "Please tell me the current price.";
      go.href = "https://wa.me/254705563546?text=" + encodeURIComponent(
        `Hello Elevated Acres, I'm interested in a plot.\nBudget: ${val("f-budget")}\nWhen: ${val("f-when")}\n${ask}`);
    };
    f.addEventListener("change", update); update();
  });

  /* ---------- Christmas offer: shown until midnight at the end of 31 Dec 2026 (Nairobi time). From
     00:00 on 1 Jan 2027 the offer comes off and every [data-jan] text shows its January price.
     Off the live address, ?prices=jan previews January and ?prices=dec previews December. */
  const PRICE_VIEW = location.hostname === "elevated-acres.vercel.app" ? "" : new URLSearchParams(location.search).get("prices");
  const OFFER_ON = PRICE_VIEW === "jan" ? false : PRICE_VIEW === "dec" ? true : Date.now() < Date.parse("2027-01-01T00:00:00+03:00");
  if (!OFFER_ON) {
    qa("[data-offer]").forEach((el) => (el.hidden = true));
    qa("[data-no-offer]").forEach((el) => (el.hidden = false));
    qa("[data-jan]").forEach((el) => (el.textContent = el.dataset.jan));
    document.documentElement.classList.add("offer-over");
  }

  /* ---------- plot search: filters read from the address, so a filtered list can be shared */
  qa("[data-filters]").forEach((form) => {
    const list = q("[data-results]"), count = q("[data-count]"), empty = q("[data-empty]");
    if (!list) return;
    const cards = qa("[data-plot]", list);
    const params = new URLSearchParams(location.search);
    ["area", "budget", "sort"].forEach((n) => { const el = form.elements[n]; if (el && params.has(n)) el.value = params.get(n); });
    const apply = () => {
      const area = form.elements.area.value, budget = form.elements.budget.value, sort = form.elements.sort.value;
      const [lo, hi] = budget ? budget.split("-").map((v) => (v ? Number(v) : NaN)) : [NaN, NaN];
      const cost = (c) => Number(OFFER_ON ? c.dataset.price : c.dataset.priceFull);
      let shown = 0;
      cards.forEach((c) => {
        const v = cost(c);
        const ok = (!area || c.dataset.area === area) && (isNaN(lo) || v >= lo) && (isNaN(hi) || v < hi);
        c.hidden = !ok; if (ok) shown++;
      });
      cards.slice().sort((a, b) => (sort === "high" ? cost(b) - cost(a) : cost(a) - cost(b))).forEach((c) => list.appendChild(c));
      if (count) count.textContent = shown === 1 ? "1 plot" : shown + " plots";
      if (empty) empty.hidden = shown > 0;
      list.hidden = shown === 0;
    };
    form.addEventListener("change", () => {
      apply();
      const p = new URLSearchParams();
      ["area", "budget", "sort"].forEach((n) => form.elements[n].value && p.set(n, form.elements[n].value));
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
    });
    form.addEventListener("submit", (e) => { e.preventDefault(); form.dispatchEvent(new Event("change")); list.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" }); });
    apply();
  });

  /* ---------- enquiry form: the answers become a WhatsApp or SMS message to that project's sales number */
  qa("[data-enquiry]").forEach((f) => {
    const num = f.dataset.num, project = f.dataset.project;
    const wa = q("[data-send-wa]", f), sms = q("[data-send-sms]", f);
    const val = (n) => { const el = f.elements[n]; if (!el) return ""; return (el.value || "").trim(); };
    const update = () => {
      const lines = [`Hello Elevated Acres, I'm interested in ${project}.`];
      if (val("name")) lines.push("Name: " + val("name"));
      lines.push("Plot: " + val("plot"));
      lines.push("Paying: " + val("pay") + (val("pay") === "Cash" && OFFER_ON ? " (Christmas offer, 5% off)" : ""));
      lines.push("Buying: " + val("when"));
      if (val("day")) lines.push("Site visit: " + val("day"));
      if (val("live")) lines.push("I live: " + val("live"));
      lines.push("Please share more details.");
      const msg = lines.join("\n");
      if (wa) wa.href = "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
      if (sms) sms.href = "sms:+" + num + "?body=" + encodeURIComponent(msg);
    };
    f.addEventListener("input", update); f.addEventListener("change", update);
    f.addEventListener("submit", (e) => { e.preventDefault(); update(); wa && wa.click(); });
    update();
  });

  /* ---------- tabs with a sliding pill */
  qa("[data-tabs]").forEach((tabs) => {
    const pill = q("[data-pill]", tabs), btns = qa('[role="tab"]', tabs);
    const place = (b) => { pill.style.width = b.offsetWidth + "px"; pill.style.transform = `translateX(${b.offsetLeft}px)`; };
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => { const on = x === b; x.setAttribute("aria-selected", on); q("#" + x.getAttribute("aria-controls")).hidden = !on; });
      place(b);
      const panel = q("#" + b.getAttribute("aria-controls"));
      if (!RM) gsap.fromTo(panel, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
      ScrollTrigger.refresh();
    }));
    pill.style.left = "0";
    requestAnimationFrame(() => place(btns.find((b) => b.getAttribute("aria-selected") === "true")));
  });

  /* ---------- 3D details panel: flies out of the card or cell that opened it */
  const sheet = q("[data-sheet]"), card = sheet && q(".sheet__card", sheet), backdrop = sheet && q(".sheet__backdrop", sheet);
  let origin = null;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function fill(d) {
    const x = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
    card.classList.toggle("sheet__card--text", !d.img);
    card.innerHTML = `<button class="sheet__close" type="button" data-close aria-label="Close">${x}</button>` +
      (d.img ? `<div class="sheet__media"><img src="${d.img}" alt="${esc(d.alt)}"></div>` : "") +
      `<div class="sheet__body"><p class="label" style="color:var(--maroon)">${esc(d.label)}</p><h2 style="font-size:clamp(1.75rem,3vw,2.5rem)">${esc(d.title)}</h2>` +
      ((OFFER_ON ? d.facts : d.factsJan || d.facts) ? `<dl class="facts">${(OFFER_ON ? d.facts : d.factsJan || d.facts).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : "") +
      (d.text ? `<p>${esc(d.text)}</p>` : "") +
      `<div class="btn-row"><a class="btn" href="${d.cta}" target="_blank" rel="noopener"><span>${esc(d.ctaText)}</span></a>` +
      (d.call ? `<a class="btn btn--ghost" href="${d.call}"><span>${esc(d.callText)}</span></a>` : "") +
      (d.more ? `<a class="btn btn--ghost" href="${d.more}"><span>See the project</span></a>` : "") + `</div></div>`;
  }
  function open(key, from) {
    const d = (window.EA_SHEETS || {})[key]; if (!d) return;
    origin = from; fill(d);
    sheet.classList.add("is-open"); sheet.setAttribute("aria-hidden", "false");
    lenis && lenis.stop();
    const f = card.getBoundingClientRect(), o = from.getBoundingClientRect();
    if (RM) { gsap.set(backdrop, { opacity: 1 }); }
    else {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
      gsap.fromTo(card,
        { x: o.left + o.width / 2 - (f.left + f.width / 2), y: o.top + o.height / 2 - (f.top + f.height / 2), scale: Math.max(o.width / f.width, 0.3), rotationY: -32, rotationX: 10, opacity: 0.3 },
        { x: 0, y: 0, scale: 1, rotationY: 0, rotationX: 0, opacity: 1, duration: 0.75, ease: "expo.out" });
    }
    q(".sheet__close", card).focus({ preventScroll: true });
  }
  function close() {
    if (!sheet.classList.contains("is-open")) return;
    const done = () => { sheet.classList.remove("is-open"); sheet.setAttribute("aria-hidden", "true"); gsap.set(card, { clearProps: "all" }); lenis && lenis.start(); origin && origin.focus({ preventScroll: true }); };
    if (RM || !origin) return done();
    const f = card.getBoundingClientRect(), o = origin.getBoundingClientRect();
    gsap.to(backdrop, { opacity: 0, duration: 0.35, ease: "power2.in" });
    gsap.to(card, { x: o.left + o.width / 2 - (f.left + f.width / 2), y: o.top + o.height / 2 - (f.top + f.height / 2), scale: Math.max(o.width / f.width, 0.3), rotationY: 24, opacity: 0, duration: 0.45, ease: "power3.in", onComplete: done });
  }
  if (sheet) {
    qa("[data-sheet-open]").forEach((el) => el.addEventListener("click", () => open(el.dataset.sheetOpen, el)));
    sheet.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    ea.open = (key) => open(key, q(`[data-sheet-open="${key}"]`));
  }

  /* ---------- services grid: cells fill on hover, a round "Details" follows the cursor */
  qa("[data-grid]").forEach((grid) => {
    const dot = q("[data-cursor]", grid);
    qa(".cell", grid).forEach((c) => {
      c.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && c.classList.add("is-hot"));
      c.addEventListener("pointerleave", () => c.classList.remove("is-hot"));
    });
    if (!FINE || RM || !dot) return;
    const xTo = gsap.quickTo(dot, "x", { duration: 0.45, ease: "power3.out" }), yTo = gsap.quickTo(dot, "y", { duration: 0.45, ease: "power3.out" });
    grid.addEventListener("pointermove", (e) => { const r = grid.getBoundingClientRect(); xTo(e.clientX - r.left); yTo(e.clientY - r.top); });
    grid.addEventListener("pointerenter", (e) => { const r = grid.getBoundingClientRect(); gsap.set(dot, { x: e.clientX - r.left, y: e.clientY - r.top }); gsap.to(dot, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }); });
    grid.addEventListener("pointerleave", () => gsap.to(dot, { scale: 0, opacity: 0, duration: 0.25, ease: "power2.in" }));
  });

  /* ---------- film: play in place */
  qa(".film__play").forEach((b) => b.addEventListener("click", () => {
    const film = b.closest(".film"), v = document.createElement("video");
    Object.assign(v, { src: film.dataset.src || "/v2/media/hero.mp4", controls: true, autoplay: true, playsInline: true });
    v.style.cssText = "width:100%;height:100%;object-fit:" + (film.classList.contains("film--wide") ? "contain" : "cover");
    film.replaceChildren(v);
  }));

  /* ---------- project gallery: full-screen photo viewer */
  qa("[data-mg]").forEach((mg) => {
    const dlg = q(".lb", mg), img = q(".lb__fig img", dlg), cap = q(".lb__cap", dlg);
    let items = [];
    try { items = JSON.parse(q(".lb__data", dlg).textContent); } catch { return; }
    let i = 0, opener = null;
    const show = (n) => {
      i = (n + items.length) % items.length;
      img.src = items[i].src; img.alt = items[i].alt;
      cap.textContent = `${i + 1} / ${items.length} · ${items[i].alt}`;
    };
    qa("[data-lb]", mg).forEach((t) => t.addEventListener("click", () => {
      opener = t; show(+t.dataset.lb); dlg.showModal();
      if (lenis) lenis.stop();
    }));
    q(".lb__close", dlg).addEventListener("click", () => dlg.close());
    q(".lb__prev", dlg).addEventListener("click", () => show(i - 1));
    q(".lb__next", dlg).addEventListener("click", () => show(i + 1));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); show(i + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(i - 1); }
    });
    let x0 = null;
    dlg.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
    });
    dlg.addEventListener("close", () => { if (lenis) lenis.start(); if (opener) opener.focus(); });
  });

  /* ---------- home: opening, hero, highlights, steps */
  const hero = q("[data-hero]");
  if (hero) {
    const media = q("[data-hero-media]"), intro = q("[data-intro]"), lines = qa("[data-line]", hero), fades = qa("[data-fade]", hero), skip = q("[data-skip]");
    const logo = q(".intro__logo", intro);
    const finish = () => { intro.style.visibility = "hidden"; skip.hidden = true; document.documentElement.style.overflow = ""; lenis && lenis.start(); gsap.set(media, { clearProps: "clipPath" }); };
    // Skip the opening on a slow load: never collapse a hero the visitor is already reading.
    const late = performance.now() > 2500 || scrollY > 0 || !document.documentElement.classList.contains("js");
    // The opening plays on desktop only (owner, 10 Dec): phones and tablets go straight to the hero.
    const desktop = matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
    if (RM || late || !desktop || location.search.includes("nointro")) finish();
    else {
      document.documentElement.style.overflow = "hidden"; lenis && lenis.stop();
      const tl = gsap.timeline({ onComplete: finish });
      gsap.set(media, { clipPath: "inset(50% 50% 50% 50% round 22px)" });
      gsap.set(header, { autoAlpha: 0 });
      gsap.set(lines, { yPercent: 115 }); gsap.set(fades, { autoAlpha: 0, y: 18 });
      // The logo is already painted with the page (it is the first thing a phone draws), so it only leaves.
      tl.to(logo, { y: -24, autoAlpha: 0, duration: 0.25, ease: "power2.in" }, 0.5)
        .to(media, { clipPath: "inset(40% 38% 40% 38% round 22px)", duration: 0.25, ease: "power3.out" }, 0.55)
        .to(media, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.6, ease: "expo.inOut" }, 0.8)
        .to(lines, { yPercent: 0, duration: 0.5, stagger: 0.08, ease: "expo.out" }, 1.05)
        .to([header, ...fades], { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" }, 1.1);
      const go = () => tl.progress() < 1 && tl.progress(1);
      skip.addEventListener("click", go);
      ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, go, { once: true, passive: true }));
      ea.intro = tl;
    }
    if (!RM) {
      gsap.to(q("video, img", media), { scale: 1.1, yPercent: 6, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(q("[data-hero-ui]"), { yPercent: -14, autoAlpha: 0, ease: "none", scrollTrigger: { trigger: hero, start: "35% top", end: "bottom top", scrub: true } });
    }
  }

  const hl = q("[data-hl]");
  if (hl) {
    const imgs = qa("[data-wipe]", hl), titles = qa("[data-title]", hl), bars = qa(".hl__progress b", hl), roll = q("[data-roll]", hl), hand = q("[data-hand]", hl);
    const svg = q("[data-handoff]", hl), path = q("path", svg);
    const size = () => { const w = hl.offsetWidth, h = innerHeight; svg.setAttribute("viewBox", `0 0 ${w} ${h}`); svg.style.height = h + "px"; path.setAttribute("d", `M0 ${h} L${w / 2} ${h / 2}`); };
    size(); path.setAttribute("pathLength", "1"); addEventListener("resize", size);
    const N = titles.length;
    if (RM) { hl.classList.add("hl-static"); if (bars.length) gsap.set(bars, { scaleX: 1 }); }
    else {
      gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.timeline({ scrollTrigger: { trigger: hl, start: "top 55%", end: "top top", scrub: true } })
        .to(path, { strokeDashoffset: 0, ease: "none" })
        .fromTo(hand, { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0.6);
      if (bars.length) gsap.set(bars[0], { scaleX: 1 });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
        trigger: hl, start: "top top", end: "+=" + (N - 1) * 90 + "%", pin: true, scrub: location.search.includes("nosnap") ? true : 0.6,
        snap: location.search.includes("nosnap") ? false : { snapTo: 1 / (N - 1), duration: { min: 0.2, max: 0.6 }, delay: 0.05, ease: "power2.inOut" } } });
      tl.to(path, { opacity: 0, duration: 0.3 }, 0.35);
      for (let i = 1; i < N; i++) {
        const at = i - 1;
        tl.fromTo(imgs[i - 1], { "--a": "0deg" }, { "--a": "360deg", duration: 1 }, at)
          .to(hand, { rotation: 180 + 360 * i, duration: 1 }, at)
          .to(titles[i - 1], { autoAlpha: 0, y: -24, duration: 0.3, ease: "power2.in" }, at + 0.3)
          .fromTo(titles[i], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, at + 0.55)
          .to(roll, { yPercent: (-100 / N) * i, duration: 0.4, ease: "power2.inOut" }, at + 0.4);
        if (bars[i]) tl.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: 1 }, at);
      }
      ea.hl = tl;
    }
  }

  const steps = q("[data-steps]");
  if (steps && !RM) {
    const vertical = matchMedia("(max-width: 900px)").matches;
    gsap.to(q("[data-bar]", steps), { [vertical ? "scaleY" : "scaleX"]: 1, ease: "none", scrollTrigger: { trigger: steps, start: "top 75%", end: "bottom 55%", scrub: true } });
  } else if (steps) gsap.set(q("[data-bar]", steps), { scaleX: 1, scaleY: 1 });

  addEventListener("load", () => ScrollTrigger.refresh());
}
