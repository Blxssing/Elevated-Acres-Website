/* eslint-disable */
// Tap sounds (Kev, 16 Dec): a soft, short "pop" whenever someone taps a link, button or other
// control. On by default, the speaker button in the header mutes it, and the choice is kept on
// the device. The sound is made in code (Web Audio): no file to download, no licence needed.
// Browsers only allow sound after a tap, so the welcome intro stays silent.
export function initSound() {
  const KEY = "ea-sound";
  const AC = window.AudioContext || window.webkitAudioContext;
  let on = true, ctx = null, last = 0, played = false;
  try { on = localStorage.getItem(KEY) !== "off"; } catch (e) {}

  const paint = () => document.querySelectorAll("[data-sound-btn]").forEach((b) => {
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", on ? "Tap sounds on" : "Tap sounds off");
    b.title = on ? "Mute tap sounds" : "Turn tap sounds on";
  });
  paint();

  const ready = () => {
    if (!AC) return null;
    if (!ctx) { try { ctx = new AC(); } catch (e) { return null; } }
    return ctx;
  };
  // one pop: a sine that drops about an octave in 60 ms, a touch higher or lower each time
  const pop = () => {
    if (!on || !ctx || ctx.state !== "running") return false;
    const t = ctx.currentTime;
    if (t - last < 0.04) return true;
    last = t;
    const f = 880 * (0.95 + Math.random() * 0.1);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.48, t + 0.06);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.11, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + 0.1);
    return true;
  };
  const play = () => {
    const c = ready();
    if (!c || !on) return;
    if (c.state === "running") pop();
    else c.resume().then(pop).catch(() => {});
  };

  const SEL = 'a[href], button, [role="button"], [role="tab"], summary, label, select, input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="range"]';
  const hit = (e) => (e.target && e.target.closest ? e.target.closest(SEL) : null);

  // sound on press for a quick feel; the first tap of a visit unlocks audio on the click instead
  addEventListener("pointerdown", (e) => {
    played = false;
    if (e.button > 0) return;
    const t = hit(e);
    if (!t || t.matches("[data-sound-btn]")) return;
    ready();
    played = pop();
  }, { capture: true, passive: true });

  addEventListener("click", (e) => {
    const t = hit(e);
    if (!t) { played = false; return; }
    if (t.matches("[data-sound-btn]")) {
      on = !on;
      try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (err) {}
      paint();
      play();
    } else if (!played) play();
    played = false;
  }, { capture: true });
}
