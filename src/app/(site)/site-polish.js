// Micro-interactions from the owner's saved list (docs/design-ideas.md, 19 Dec). Each one is
// small, gives feedback or keeps things in place, animates only transform, opacity or
// clip-path, and steps aside when the visitor asks for reduced motion.
export function initPolish() {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- plot search: cards glide to their new places (FLIP) and the count rolls like an odometer */
  const list = q("[data-results]"), count = q("[data-count]");
  if (list) {
    let before = null;
    const snap = () => { before = new Map(qa("[data-plot]", list).filter((c) => !c.hidden).map((c) => [c, c.getBoundingClientRect()])); };
    // capture positions before site-motion.js re-filters on the same change event
    qa("[data-filters]").forEach((f) => f.addEventListener("change", snap, true));
    new MutationObserver(() => {
      if (!before || RM) { before = null; return; }
      const prev = before; before = null;
      requestAnimationFrame(() => qa("[data-plot]", list).forEach((c) => {
        if (c.hidden) return;
        const was = prev.get(c), now = c.getBoundingClientRect();
        if (!was) { c.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.23,1,.32,1)" }); return; }
        const dx = was.left - now.left, dy = was.top - now.top;
        if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.65,0,.35,1)" });
      }));
    }).observe(list, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
  }
  if (count) {
    const render = (n, rest, from) => {
      const digits = String(n).split("");
      count.innerHTML = `<span class="sr-only">${n}${rest}</span><span class="odo" aria-hidden="true">${digits
        .map((d) => `<span class="odo__win"><span class="odo__col" style="transform:translateY(${-(from ?? d)}em)">${"0123456789".split("").join("<br>")}</span></span>`)
        .join("")}</span><span aria-hidden="true">${rest}</span>`;
      if (from != null && !RM) requestAnimationFrame(() => requestAnimationFrame(() => qa(".odo__col", count).forEach((col, i) => (col.style.transform = `translateY(${-digits[i]}em)`))));
    };
    let last = null, busy = false;
    const sync = () => {
      if (busy) return;
      const m = count.textContent.match(/^(\d+)(.*)$/s);
      if (!m) return;
      const n = Number(m[1]);
      if (n === last && q(".odo", count)) return;
      busy = true;
      const from = last != null && String(last).length === m[1].length && last !== n ? String(last) : null;
      render(n, m[2], from == null ? null : Number(from[0]));
      last = n; busy = false;
    };
    new MutationObserver(sync).observe(count, { childList: true, characterData: true, subtree: true });
    sync();
  }

  /* ---------- enquiry form: floating label, a check when the name field is finished, and a drawn tick on send */
  qa("[data-enquiry]").forEach((f) => {
    const name = f.elements.name, msg = q("[data-msg]", f);
    const check = (soft) => {
      if (!name || !msg) return true;
      const ok = name.value.trim().length >= 2;
      name.closest(".field").classList.toggle("is-ok", ok);
      name.setAttribute("aria-invalid", ok || soft ? "false" : "true");
      msg.hidden = ok || soft;
      return ok;
    };
    if (name) {
      name.addEventListener("blur", () => name.value.trim() && check(false));
      name.addEventListener("input", () => (name.getAttribute("aria-invalid") === "true" || name.value.trim().length >= 2) && check(false));
    }
    let warned = false;
    qa("[data-send-wa], [data-send-sms]", f).forEach((btn) => btn.addEventListener("click", (e) => {
      // one gentle nudge for a missing name; a second tap sends anyway
      if (name && !check(true) && !warned) {
        warned = true; e.preventDefault(); check(false);
        msg.textContent = "Add your name so our team knows who to greet, or tap Send again to send without it.";
        name.focus();
        return;
      }
      if (btn.classList.contains("is-sent")) return;
      const label = q("span:last-child", btn), was = label ? label.textContent : "";
      btn.insertAdjacentHTML("afterbegin", `<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>`);
      btn.classList.add("is-sent");
      if (!RM) btn.animate([{ transform: "scale(1)" }, { transform: "scale(1.05)", offset: .4 }, { transform: "scale(1)" }], { duration: 420, easing: "cubic-bezier(.23,1,.32,1)" });
      if (label) label.textContent = btn.matches("[data-send-sms]") ? "Opening messages" : "Opening WhatsApp";
      setTimeout(() => { btn.classList.remove("is-sent"); q(".tick", btn)?.remove(); if (label) label.textContent = was; }, 2600);
    }));
  });

  /* ---------- sound button: the button squashes as it toggles, then settles round */
  if (!RM) qa("[data-sound-btn]").forEach((b) => b.addEventListener("click", () => {
    b.animate([{ transform: "scale(1)" }, { transform: "scale(1.16, .84)", offset: .35 }, { transform: "scale(.94, 1.06)", offset: .7 }, { transform: "scale(1)" }],
      { duration: 380, easing: "cubic-bezier(.23,1,.32,1)" });
  }));

  if (!FINE || RM) return;

  /* ---------- laptop page bar: a highlight glides between links, front edge first */
  qa(".hnav__pill").forEach((pill) => {
    const glide = document.createElement("span");
    glide.className = "hnav__glide"; glide.setAttribute("aria-hidden", "true");
    pill.prepend(glide);
    let lastX = null;
    const to = (a) => {
      const pr = pill.getBoundingClientRect(), r = a.getBoundingClientRect();
      const left = r.left - pr.left, right = pr.right - r.right;
      const goingRight = lastX != null && left > lastX;
      glide.style.transitionDuration = lastX == null ? "0ms, 0ms, 200ms" : goingRight ? "380ms, 220ms, 200ms" : "220ms, 380ms, 200ms";
      glide.style.left = left + "px"; glide.style.right = right + "px"; glide.style.opacity = "1";
      lastX = left;
    };
    qa("a", pill).forEach((a) => a.addEventListener("pointerenter", () => (a.getAttribute("aria-current") === "page" ? (glide.style.opacity = "0", lastX = null) : to(a))));
    pill.addEventListener("pointerleave", () => { glide.style.opacity = "0"; lastX = null; });
  });

  /* ---------- "Book a visit" leans gently toward the pointer; its label leans a little further */
  qa(".hcta").forEach((b) => {
    const label = q("span", b);
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
      b.style.translate = `${x * 6}px ${y * 5}px`; if (label) label.style.translate = `${x * 4}px ${y * 3}px`;
    });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; if (label) label.style.translate = ""; });
  });

  /* ---------- project cards: a soft light follows the pointer around the card's edge */
  qa(".pcard").forEach((c) => c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  }));
}
