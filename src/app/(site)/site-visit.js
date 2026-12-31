// Visit booking screen. Every "book a visit" link opens it; the answers become one WhatsApp
// message that the visitor sends themselves. Nothing is stored and nothing is sent from here.
const VISIT_LINKS = 'a[href*="site%20visit"], a[href*="video-call%20visit"]';
const NUM = "254705563546";
const DAYS_SHOWN = 11;

// The next days the team runs visits (Monday to Saturday), from tomorrow, by the date in Nakuru.
export function visitDays(now = new Date(), count = DAYS_SHOWN) {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(now).split("-").map(Number);
  const days = [];
  for (let i = 1; days.length < count; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i));
    if (day.getUTCDay() !== 0) days.push(day);
  }
  return days;
}

export function visitMessage({ land, how, day, time, people, name }) {
  const video = how !== "In person";
  return [
    `Hello Elevated Acres, I'd like to ${video ? "see your land on a video call" : "visit your land"}.`,
    `Land: ${land}`,
    `How: ${how}`,
    `Day: ${day}`,
    `Time: ${time}${video ? " (Kenya time)" : ""}`,
    video ? "" : `People: ${people}`,
    name ? `Name: ${name}` : "",
    video ? "Please confirm the day and time." : "Please confirm the day and where we meet.",
  ].filter(Boolean).join("\n");
}

export function initVisit() {
  const dlg = document.querySelector("[data-visit]");
  if (!dlg || !dlg.showModal) return;
  const q = (s) => dlg.querySelector(s);
  const form = q("form"), status = q("[data-visit-status]"), note = q("[data-visit-note]");
  const idle = status.textContent;
  const val = (n) => (form.elements[n] ? form.elements[n].value.trim() : "");
  const lenis = () => window.__ea && window.__ea.lenis;
  let opener = null;

  const fmt = (day, opts) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts }).format(day);
  const fillDays = () => {
    const kept = val("day");
    q("[data-visit-days]").innerHTML = visitDays().map((day) => {
      const full = fmt(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(",", "");
      return `<label class="vb__day"><input type="radio" name="day" value="${full}" aria-label="${full}"${kept === full ? " checked" : ""}><span><small>${fmt(day, { weekday: "short" })}</small><b>${fmt(day, { day: "numeric" })}</b><small>${fmt(day, { month: "short" })}</small></span></label>`;
    }).join("") + `<label class="vb__day"><input type="radio" name="day" value="Not sure yet, please suggest one"${kept.startsWith("Not") ? " checked" : ""}><span>Not<br>sure</span></label>`;
  };

  const need = (n, bad) => {
    const box = q(`[data-need="${n}"]`), msg = q("#vb-" + n);
    msg.hidden = !bad;
    if (bad) box.setAttribute("aria-describedby", msg.id); else box.removeAttribute("aria-describedby");
  };

  const update = () => {
    const video = val("how") !== "In person", land = val("land");
    q("[data-visit-people]").hidden = video;
    q("[data-visit-tz]").hidden = !video;
    note.textContent = video ? "We walk the land and show it to you live on WhatsApp."
      : land === "Mwariki C" ? "We'll confirm where to meet."
      : land === "Both projects" ? "Transport to Bahati from our Nakuru office is free. For Mwariki C, we'll confirm where to meet."
      : land ? "Transport from our Nakuru office is free."
      : "Our team walks the land with you.";
    if (land) need("land", false);
    if (val("day")) need("day", false);
    status.textContent = idle;
  };

  const open = (link) => {
    opener = link;
    const href = decodeURIComponent(link.href);
    // a general page doesn't know which land the visitor means, so it asks; a project page or panel does
    const preset = dlg.dataset.project || (link.closest("[data-sheet]") ? (/Mwariki/.test(href) ? "mwariki" : "bahati") : "");
    if (preset) form.querySelectorAll('[name="land"]').forEach((r) => (r.checked = r.value.toLowerCase().startsWith(preset)));
    const how = /video-call/.test(href) ? "WhatsApp video call" : "In person";
    form.querySelectorAll('[name="how"]').forEach((r) => (r.checked = r.value === how));
    need("land", false); need("day", false);
    fillDays(); update();
    dlg.showModal();
    q(".vb__body").scrollTop = 0;
    const l = lenis(); if (l) l.stop();
  };

  document.addEventListener("click", (e) => {
    const link = e.target.closest && e.target.closest(VISIT_LINKS);
    // the enquiry form's own send buttons mention a visit too: they go straight to WhatsApp
    if (!link || link.matches("[data-send-wa], [data-send-sms]") || dlg.contains(link)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(link);
  });
  document.querySelectorAll(VISIT_LINKS).forEach((a) => a.matches("[data-send-wa], [data-send-sms]") || a.setAttribute("aria-haspopup", "dialog"));

  form.addEventListener("change", update);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const missing = ["land", "day"].filter((n) => !val(n));
    ["land", "day"].forEach((n) => need(n, missing.includes(n)));
    if (missing.length) {
      const box = q(`[data-need="${missing[0]}"]`);
      box.scrollIntoView({ block: "nearest" });
      box.querySelector("input").focus({ preventScroll: true });
      status.textContent = missing.length > 1 ? "Choose the land and a day first." : missing[0] === "land" ? "Choose which land first." : "Choose a day first.";
      return;
    }
    const url = "https://wa.me/" + NUM + "?text=" + encodeURIComponent(visitMessage({ land: val("land"), how: val("how"), day: val("day"), time: val("time"), people: val("people"), name: val("name") }));
    // a real link click, so phones hand over to the WhatsApp app and pop-up blockers stay quiet
    const a = Object.assign(document.createElement("a"), { href: url, target: "_blank", rel: "noopener" });
    a.click();
    status.textContent = "Your request is ready in WhatsApp. Press send there.";
  });

  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-visit-close]")) dlg.close(); });
  dlg.addEventListener("close", () => {
    const l = lenis(); if (l && !document.querySelector("[data-sheet].is-open")) l.start();
    if (opener) opener.focus({ preventScroll: true });
  });
}
