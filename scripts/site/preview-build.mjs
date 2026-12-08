// Generator of src/app/(site)/pages.generated.ts: the approved preview pages (Home, Projects, Bahati).
// Run from a folder holding site/js/sheets.js output: LIVE_OUT=<path to pages.generated.ts> node preview-build.mjs
// Generates the preview pages so the header, footer, tab bar and buttons are identical everywhere.
import { writeFileSync, readFileSync } from "node:fs";
const out = new URL("./site/", import.meta.url);

const I = {
  home: '<path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>',
  arrow: '<path d="M5 12h14m-7-7l7 7l-7 7"/>',
  ur: '<path d="M7 7h10v10M7 17L17 7"/>',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
  phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  menu: '<path d="M4 5h16M4 12h16M4 19h16"/>',
  file: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5M10 9H8m8 4H8m8 4H8"/>',
  video: '<path d="m16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12l2 2l4-4"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"/>',
  walk: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0m16 4v-2.38c0-2.12 1.03-3.12 1-5.62c-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0m-4-3h4M4 13h4"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  landmark: '<path d="M10 18v-7m1.119-8.795a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949zM14 18v-7m4 7v-7M3 22h18M6 18v-7"/>',
  chat: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"/>',
  cal: '<path d="M8 2v3m8-3v3"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
};
const icon = (n, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const waIcon = (cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967c-.273-.099-.471-.148-.67.15c-.197.297-.767.966-.94 1.164c-.173.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.018-.458.13-.606c.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625c.712.227 1.36.195 1.871.118c.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214l-3.741.982l.998-3.648l-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884c2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"/></svg>`;

const wa = (msg) => "https://wa.me/254705563546?text=" + encodeURIComponent(msg);
const WA_INQ = wa("Hello Elevated Acres, I'd like to make a free inquiry about your plots.");
const WA_VISIT = wa("Hello Elevated Acres, I'd like to book a site visit to Bahati Elevated Gardens.");
const WA_HELLO = wa("Hello Elevated Acres, I'd like to know more about your plots.");
const btn = (href, text, kind = "", ic = "arrow") =>
  `<a class="btn ${kind}" href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${ic === "wa" ? waIcon() : ""}<span>${text}</span>${ic === "arrow" ? icon("arrow", "arrow") : ""}</a>`;

const NAV = [
  ["index.html", "Home", "home"],
  ["projects.html", "Projects", "projects"],
  ["bahati.html", "Bahati Elevated Gardens", "bahati"],
  ["bahati.html#visit", "Site visits", "visit"],
  ["#contact", "Contact", "contact"],
];

function page({ file, title, key, light = false, body, home = false }) {
  const nav = NAV.map(([h, t, k]) =>
    k === "home"
      ? `<a class="nav-home" href="${h}"${key === k ? ' aria-current="page"' : ""}>${icon("home")}<span>Home</span></a>`
      : `<a href="${h}"${key === k ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  const tab = (h, t, k, ic, cls = "") =>
    `<a class="${cls}" href="${h}"${key === k ? ' aria-current="page"' : ""}${h.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${ic}<span>${t}</span></a>`;
  const html = `<!DOCTYPE html>
<html lang="en-KE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="css/site.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body data-page="${key}">
<a class="sr-only" href="#main">Skip to content</a>
<header class="site-header${light ? " is-light" : ""}" data-header>
  <div class="wrap">
    <a class="logo-plate" href="index.html" aria-label="Elevated Acres, home"><img src="media/logo-sm.png" width="485" height="326" alt="Elevated Acres Housing Co-op Society"></a>
    <nav class="nav" aria-label="Main">${nav}</nav>
    <span class="header-cta">${btn(WA_VISIT, "Book a site visit", "", "wa")}</span>
    <button class="menu-btn" type="button">${icon("menu")}<span>Menu</span></button>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="footer on-dark" id="contact">
  <div class="wrap">
    <div class="brand" style="display:grid;gap:1.1rem;align-content:start">
      <a class="logo-plate" href="index.html" aria-label="Elevated Acres, home"><img src="media/logo-sm.png" width="485" height="326" alt="Elevated Acres Housing Co-op Society"></a>
      <p class="lead" style="font-family:var(--font-heading);font-style:italic">Your Reputable Land Partners</p>
    </div>
    <div><h2>Explore</h2><ul><li><a href="index.html">Home</a></li><li><a href="projects.html">Projects</a></li><li><a href="bahati.html">Bahati Elevated Gardens</a></li><li><a href="bahati.html#visit">Site visits</a></li></ul></div>
    <div><h2>Visit our office</h2><p>Lydia Arcade, Kenyatta Avenue<br>3rd Floor, Room 306, Nakuru</p><p style="margin-top:.75rem"><a class="textlink" href="https://maps.google.com/?q=-0.284268,36.071797" target="_blank" rel="noopener">${icon("pin")}Open in Google Maps</a></p></div>
    <div><h2>Talk to us</h2><ul><li><a href="tel:+254705563546">${"0705 563 546"}</a></li><li><a href="${WA_HELLO}" target="_blank" rel="noopener">WhatsApp us</a></li><li>Office hours: <span class="tbc">To be confirmed</span></li></ul></div>
    <div class="legal"><span>© 2026 Elevated Acres Housing Co-operative Society · Reg. No. CS/28660</span><span>Preview only, not the live site</span></div>
  </div>
</footer>
<a class="wa-fab" href="${WA_HELLO}" target="_blank" rel="noopener">${waIcon()}<span>WhatsApp us</span></a>
<nav class="tabbar" aria-label="Quick links">
  ${tab("index.html", "Home", "home", icon("home"))}
  ${tab("projects.html", "Projects", "projects", icon("grid"))}
  ${tab("bahati.html#visit", "Visit", "visit", icon("cal"))}
  ${tab(WA_HELLO, "WhatsApp", "wa", waIcon(), "tab-wa")}
</nav>
<div class="sheet" data-sheet aria-hidden="true"><div class="sheet__backdrop" data-close></div><div class="sheet__card" role="dialog" aria-modal="true" aria-label="Details" tabindex="-1"></div></div>
<script src="js/gsap.min.js"></script>
<script src="js/ScrollTrigger.min.js"></script>
<script src="js/lenis.min.js"></script>
<script src="js/sheets.js"></script>
<script src="js/site.js"></script>
</body>
</html>`;
  writeFileSync(new URL(file, out), html);
  // the live site (Next.js): the same markup, links and media paths rewritten
  const live = html.slice(html.indexOf(">", html.indexOf("<body")) + 1, html.indexOf('<script src="js/gsap.min.js">'))
    .replace('<span>Preview only, not the live site</span>', '');
  LIVE.push({ key, title, html: toLive(live) });
}
const LIVE = [];
function toLive(s) {
  return s
    .replace(/href="index\.html"/g, 'href="/"')
    .replace(/href="projects\.html/g, 'href="/projects')
    .replace(/href="bahati\.html/g, 'href="/bahati-elevated-gardens')
    .replace(/(src|poster)="media\//g, '$1="/v2/media/')
    .replace(/srcset="([^"]*)"/g, (m, v) => 'srcset="' + v.replace(/(^|, )media\//g, '$1/v2/media/') + '"')
    .replace(/url\(media\//g, 'url(/v2/media/')
    .replace(/"media\//g, '"/v2/media/')
    .replace(/"bahati\.html/g, '"/bahati-elevated-gardens')
    .replace(/"projects\.html/g, '"/projects');
}

/* ---------- shared bits */
const bahatiCard = `
<button class="pcard" type="button" data-sheet-open="bahati">
  <div class="pcard__photo"><img src="media/photo-14.jpg" alt="Aerial view of the Bahati Elevated Gardens land, outlined in yellow beside the tarmac road" loading="lazy"><span class="pcard__tag">Selling now</span><span class="pcard__go">${icon("ur")}</span></div>
  <div class="pcard__body">
    <p class="label muted">Bahati · Nakuru County</p>
    <h3>Bahati Elevated Gardens</h3>
    <div class="pcard__meta"><span class="chip">Ready titles</span><span class="chip">50 × 100 ft</span><span class="chip">On the highway</span></div>
    <div class="pcard__price"><span class="muted">Price</span><strong>Ask on WhatsApp</strong></div>
  </div>
</button>`;
const soonCard = `
<div class="pcard pcard--soon">
  <div class="pcard__photo"><span class="label">Next project</span></div>
  <div class="pcard__body">
    <p class="label muted">Location to be announced</p>
    <h3>Coming soon</h3>
    <p class="muted">Our next project will be listed here as soon as its details are confirmed.</p>
  </div>
</div>`;
const notifyCard = `
<a class="pcard" href="${wa("Hello Elevated Acres, please tell me first when your next project opens.")}" target="_blank" rel="noopener" style="text-decoration:none;background:var(--night);color:#fff">
  <div class="pcard__body" style="height:100%;align-content:space-between;padding:2rem">
    <span class="pcard__go" style="position:static;background:var(--maroon);color:#fff">${waIcon()}</span>
    <div style="display:grid;gap:.75rem"><h3>Be the first to know</h3><p style="opacity:.9">Get a WhatsApp message when a new project opens. No spam, just the news.</p><span class="textlink">Tell me first ${icon("arrow")}</span></div>
  </div>
</a>`;
const close = `
<section class="close section on-dark">
  <div class="wrap">
    <h2 data-reveal>Come and see <em>Bahati</em> for yourself.</h2>
    <div style="display:grid;gap:1.5rem" data-reveal>
      <p class="lead">Walk the plots with our team, ask every question, then decide in your own time.</p>
      <div class="btn-row">${btn(WA_VISIT, "Book a site visit", "btn--light", "wa")}<a class="btn btn--glass" href="tel:+254705563546">${icon("phone")}<span>Call 0705 563 546</span></a></div>
    </div>
  </div>
</section>`;

/* ---------- home */
const HL = [
  ["media/photo-14.jpg", "Ready titles", "Plots at Bahati Elevated Gardens come with ready titles. Ask us about the title before you pay anything."],
  ["media/v-27.0.jpg", "Along the Nakuru–Nyahururu Highway", "Right on the tarmac, so getting there, and building there, is easy."],
  ["media/v-8.5.jpg", "Opposite the Affordable Housing Project", "Bahati is growing. The new housing estate sits just across the road."],
  ["media/v-15.5.jpg", "50 × 100 ft plots", "Every plot is a full 50 × 100 ft, room for a home and a garden."],
  ["media/photo-15.jpg", "Walk it with us", "See the land before you decide. Our team will take you round."],
];
const SV = [
  ["map", "Explore available plots", "See plots the society owns or is authorised to sell, with details only once they are confirmed."],
  ["walk", "Visit the site", "Walk the land with our team before you decide. Booking happens on WhatsApp."],
  ["video", "Video-call site visits", "Can't travel? We walk the plot with you live on a WhatsApp video call."],
  ["wallet", "Payment options", "Ask about deposits and monthly payments. Terms are confirmed in writing."],
  ["landmark", "Title and transfer guidance", "We guide you through the title and transfer process. Do your own official checks too."],
  ["shield", "Verify us", "Registered co-operative, Reg. No. CS/28660, with an office you can walk into in Nakuru."],
  ["file", "Bahati brochure", "A free PDF with the facts about Bahati Elevated Gardens, to read and share."],
  ["chat", "Enquire on WhatsApp", "Tell us what you're looking for. We reply with plots that fit."],
  ["pin", "Visit our office", "Lydia Arcade, Kenyatta Avenue, 3rd Floor, Room 306, Nakuru."],
];
page({
  file: "index.html", title: "Elevated Acres | Your Reputable Land Partners", key: "home", home: true,
  body: `
<section class="hero" data-hero>
  <div class="intro" data-intro aria-hidden="true">
    <div><img class="intro__logo" src="media/logo.png" width="970" height="653" alt=""></div>
  </div>
  <div class="hero__media" data-hero-media>
    <img class="hero__photo" src="media/hero-keys.jpg" srcset="media/hero-keys-sm.jpg 1400w, media/hero-keys.jpg 3200w" sizes="(min-width: 1100px) 135vw, 100vw" width="3200" height="2133" alt="A hand placing a house-shaped keychain with a key into an open palm" fetchpriority="high">
    <div class="scrim"></div>
  </div>
  <div class="hero__ui" data-hero-ui>
    <div class="hero__copy">
      <p class="hero__kicker" data-fade>Karibu · Welcome to Elevated Acres</p>
      <h1 class="hero__h1">
        <span class="ln"><span class="hero__pre" data-line>Own your</span></span>
        <span class="ln"><span class="hero__main" data-line>Piece of Kenya</span></span>
      </h1>
      <i class="hero__rule" data-fade aria-hidden="true"></i>
      <p class="hero__tagline" data-fade><span>Ready-title plots in Bahati, on the <span style="white-space:nowrap">Nakuru–Nyahururu</span>&nbsp;Highway.</span> <span>Ask us anything, free. Then walk the land before you decide.</span></p>
      <div class="btn-row" data-fade>${btn(WA_INQ, "Free inquiry", "", "wa")}<a class="btn btn--glass" href="bahati.html"><span>See the plots</span>${icon("arrow", "arrow")}</a></div>
      <ul class="hero__perks" data-fade aria-label="Why buy with us">
        <li><span class="hero__ic">${icon("file")}</span><span>Ready<br>titles</span></li>
        <li><span class="hero__ic">${icon("grid")}</span><span>50 × 100 ft<br>plots</span></li>
        <li><span class="hero__ic">${icon("shield")}</span><span>Registered<br>co-operative</span></li>
      </ul>
    </div>
    <div class="hero__cardwrap" data-fade><a class="hero__card" href="bahati.html">
      <img src="media/photo-14.jpg" alt="Aerial photo of a Bahati Elevated Gardens plot beside the tarmac road" width="904" height="554">
      <span class="hero__card-txt"><span class="label">Plots for sale</span><strong>Bahati Elevated Gardens</strong><span>Bahati, Nakuru County</span></span>
      <span class="hero__card-go">${icon("ur")}</span>
    </a></div>
    <div class="scroll-cue" data-fade><span>Scroll</span><i></i></div>
  </div>
  <button class="skip-intro" type="button" data-skip>Skip intro</button>
</section>

<section class="proof" aria-label="Who we are">
  <div class="wrap" data-reveal-stagger>
    <div class="item"><span class="label">Registered co-operative</span><strong>Reg. No. CS/28660</strong></div>
    <div class="item"><span class="label">Our office</span><strong>Lydia Arcade, Kenyatta Ave, Nakuru</strong></div>
    <div class="item"><span class="label">Bahati Elevated Gardens</span><strong>Ready titles</strong></div>
    <div class="item"><span class="label">Talk to us</span><strong>0705 563 546</strong></div>
  </div>
</section>

<section class="highlights" data-hl aria-label="Bahati highlights">
  <svg class="handoff" data-handoff aria-hidden="true"><path d="M0 100 L50 50"/></svg>
  <div class="wrap hl__stage">
    <div class="hl__left">
      <p class="eyebrow label">Bahati highlights</p>
      <div class="hl__index"><span class="roll"><span data-roll>${HL.map((_, i) => `<span style="display:block">0${i + 1}</span>`).join("")}</span></span><span class="of">/ 05</span></div>
      ${btn(WA_VISIT, "Book a site visit", "", "wa")}
    </div>
    <div class="hl__circle">
      <div class="hl__ring"></div>
      <div class="hl__disc">${HL.map(([src, t], i) => `<img src="${src}" alt="${t}, Bahati Elevated Gardens"${i ? ' data-wipe' : ""}>`).join("")}</div>
      <span class="hl__hand" data-hand></span><span class="hl__dot"></span>
    </div>
    <div class="hl__right">
      <div class="hl__titles">${HL.map(([, t, d], i) => `<div class="t" data-title${i ? ' style="opacity:0"' : ""}><h3>${t}</h3><p class="muted">${d}</p></div>`).join("")}</div>
      <div class="hl__progress">${HL.map(() => "<i><b></b></i>").join("")}</div>
      <a class="textlink" href="bahati.html">See Bahati Elevated Gardens ${icon("arrow", "arrow")}</a>
    </div>
  </div>
</section>

<section class="section stone" id="film">
  <div class="wrap">
    <div class="head head--split" data-reveal><div style="display:grid;gap:1rem"><p class="eyebrow label">The film</p><h2>See Bahati from the air</h2></div><p class="muted">31 seconds over the land, the highway and the neighbourhood.</p></div>
    <div class="film" data-reveal><img src="media/v-1.5.jpg" alt="Drone view over Bahati Elevated Gardens and the highway"><div class="scrim"></div><button class="film__play" type="button" aria-label="Play the film, 31 seconds">${icon("play")}</button><div class="film__meta"><span class="label">Bahati Elevated Gardens</span><strong>The film · 31 s · sound on</strong></div></div>
  </div>
</section>

<section class="services section on-dark">
  <div class="services__bg"><img src="media/v-20.5.jpg" alt="" loading="lazy"></div>
  <div class="wrap">
    <div class="services__intro" data-reveal>
      <p class="eyebrow label">How we help</p>
      <h2>Everything you need to buy with confidence</h2>
      <p>From your first message to the signing, one team answers your questions and walks the land with you.</p>
      <div class="btn-row">${btn(WA_VISIT, "Book a site visit", "", "wa")}<a class="btn btn--glass" href="#contact"><span>Contact us</span></a></div>
    </div>
    <div class="grid9" data-grid>
      <span class="cursor-dot" data-cursor>Details</span>
      ${SV.map(([ic, t], i) => `<button class="cell" type="button" data-sheet-open="sv${i}"><span class="num">0${i + 1}</span><span style="display:grid;gap:.75rem">${icon(ic)}<h3>${t}</h3><span class="tap">Tap for details ${icon("arrow")}</span></span></button>`).join("")}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="head head--split" data-reveal><div style="display:grid;gap:1rem"><p class="eyebrow label">Our projects</p><h2>Land you can visit this week</h2></div><a class="textlink" href="projects.html">All projects ${icon("arrow", "arrow")}</a></div>
    <div class="cards" data-reveal-stagger>${bahatiCard}${soonCard}${notifyCard}</div>
  </div>
</section>

<section class="section stone">
  <div class="wrap">
    <div class="head" data-reveal><p class="eyebrow label">How buying works</p><h2>From message to signature</h2></div>
    <div class="steps" data-steps><span class="bar" data-bar></span>
      ${[["Message us on WhatsApp", "Tell us the area you want and your budget, and we suggest the plots that fit."], ["Visit the land", "We take you to the plot on a day that suits you, so you see it before you decide."], ["See the beacons", "Check the plot's corners and size on the ground, with the survey plan in hand."], ["Agree and sign", "Settle the price and payment in writing, then follow the title process with the society."]].map(([t, d], i) => `<div class="step" data-reveal><span class="n">${i + 1}</span><h3>${t}</h3><p class="muted">${d}</p></div>`).join("")}
    </div>
  </div>
</section>
${close}`,
});

/* ---------- projects */
page({
  file: "projects.html", title: "Projects | Elevated Acres", key: "projects",
  body: `
<section class="page-hero">
  <div class="page-hero__media"><img src="media/v-1.5.jpg" alt="Drone view over Bahati, Nakuru County"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><span>Projects</span></nav>
    <h1 data-reveal>Our projects</h1>
    <p class="lead" data-reveal>Land the society owns or is authorised to sell, with every fact confirmed before it's listed.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="head head--split" data-reveal><div style="display:grid;gap:1rem"><p class="eyebrow label">Selling now</p><h2>One project, open for visits</h2></div><p class="muted">Tap a card for the details.</p></div>
    <div class="cards" data-reveal-stagger>${bahatiCard}${soonCard}${notifyCard}</div>
  </div>
</section>
<section class="section stone">
  <div class="wrap panels" data-reveal-stagger>
    <div class="panel"><span class="icon-badge">${icon("walk")}</span><h3>Visit before you buy</h3><p class="muted">Every plot can be walked with our team before you pay anything.</p></div>
    <div class="panel"><span class="icon-badge">${icon("video")}</span><h3>Video-call visits</h3><p class="muted">Living far away? We show you the land live on WhatsApp video.</p></div>
    <div class="panel"><span class="icon-badge">${icon("shield")}</span><h3>A registered co-op</h3><p class="muted">Elevated Acres Housing Co-operative Society, Reg. No. CS/28660.</p></div>
  </div>
</section>
${close}`,
});

/* ---------- bahati */
page({
  file: "bahati.html", title: "Bahati Elevated Gardens | Elevated Acres", key: "bahati",
  body: `
<section class="page-hero" style="min-height:min(86vh,780px)">
  <div class="page-hero__media"><img src="media/v-27.0.jpg" alt="Drone view of the Nakuru–Nyahururu Highway beside Bahati Elevated Gardens"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><a href="projects.html">Projects</a><span aria-hidden="true">/</span><span>Bahati Elevated Gardens</span></nav>
    <p class="place-chip" data-reveal>${icon("pin")}Bahati, Nakuru County · Selling now</p>
    <h1 data-reveal>Bahati Elevated Gardens</h1>
    <p class="lead" data-reveal>Ready-title 50 × 100 ft plots on the Nakuru–Nyahururu Highway, opposite the Affordable Housing Project.</p>
    <div class="btn-row" data-reveal>${btn(WA_VISIT, "Book a site visit", "", "wa")}<a class="btn btn--glass" href="#film-b">${icon("play")}<span>Watch the film</span></a></div>
  </div>
</section>
<section class="proof" aria-label="Key facts">
  <div class="wrap" data-reveal-stagger>
    <div class="item"><span class="label">Plot size</span><strong>50 × 100 ft</strong></div>
    <div class="item"><span class="label">Title deeds</span><strong>Ready titles</strong></div>
    <div class="item"><span class="label">Access</span><strong>On the Nakuru–Nyahururu Highway</strong></div>
    <div class="item"><span class="label">Price</span><strong>Ask on WhatsApp</strong></div>
  </div>
</section>
<section class="section">
  <div class="wrap" style="display:grid;gap:2.5rem">
    <div class="tabs" role="tablist" data-tabs><span class="pill" data-pill></span>
      <button role="tab" aria-selected="true" aria-controls="tab-overview" id="t1">Overview</button>
      <button role="tab" aria-selected="false" aria-controls="tab-location" id="t2">Location</button>
      <button role="tab" aria-selected="false" aria-controls="tab-visit" id="t3">Site visits</button>
    </div>
    <div class="tabpanel split" id="tab-overview" role="tabpanel" aria-labelledby="t1">
      <div style="display:grid;gap:1.25rem" data-reveal><h2>Room to build, right on the tarmac</h2><p>Bahati Elevated Gardens sits along the Nakuru–Nyahururu Highway, opposite the Affordable Housing Project. Every plot measures 50 × 100 ft and comes with a ready title.</p><p class="muted">Want to see it? Book a visit and walk the plots with our team.</p><div class="btn-row">${btn(WA_VISIT, "Book a site visit", "", "wa")}<a class="btn btn--ghost" href="#"><span>${"Brochure (PDF)"}</span>${icon("file")}</a></div></div>
      <div class="panel" data-reveal><p class="label muted">At a glance</p><dl class="facts"><dt>Where</dt><dd>Bahati, Nakuru County</dd><dt>Access</dt><dd>Along the Nakuru–Nyahururu Highway</dd><dt>Neighbours</dt><dd>Opposite the Affordable Housing Project</dd><dt>Plot size</dt><dd>50 × 100 ft</dd><dt>Title deeds</dt><dd>Ready titles</dd><dt>Price</dt><dd>Ask on WhatsApp</dd></dl></div>
    </div>
    <div class="tabpanel split" id="tab-location" role="tabpanel" aria-labelledby="t2" hidden><div class="panel"><h3>Getting there</h3><p>Along the Nakuru–Nyahururu Highway in Bahati, opposite the Affordable Housing Project.</p><p class="muted">Distances to town, schools and amenities: <span class="tbc">To be confirmed</span></p></div></div>
    <div class="tabpanel split" id="tab-visit" role="tabpanel" aria-labelledby="t3" hidden><div class="panel"><h3>Site visits</h3><p>Visit dates and the pickup point: <span class="tbc">To be confirmed</span></p></div></div>
  </div>
</section>
<section class="section stone" id="film-b">
  <div class="wrap" style="display:grid;gap:2rem">
    <div class="head" data-reveal style="margin:0"><p class="eyebrow label">Gallery</p><h2>The land, from the air and on foot</h2></div>
    <div class="gallery" data-reveal-stagger>
      <figure><img src="media/photo-14.jpg" alt="Aerial view of the land outlined in yellow beside the tarmac road" loading="lazy"></figure>
      <figure><img src="media/photo-13.jpg" alt="Open grassland at Bahati under a blue sky" loading="lazy"></figure>
      <figure><img src="media/photo-16.jpg" alt="Open grassland at Bahati with hills behind" loading="lazy"></figure>
      <figure><img src="media/v-8.5.jpg" alt="The Affordable Housing Project across the highway" loading="lazy"></figure>
    </div>
  </div>
</section>
<section class="section" id="visit">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><p class="eyebrow label">Site visits</p><h2>Walk the plots with us</h2><p>Tell us a day that suits you on WhatsApp and we'll confirm your visit. Living far away? We can show you the land on a video call.</p><div class="btn-row">${btn(WA_VISIT, "Book a site visit", "", "wa")}${btn(wa("Hello Elevated Acres, I'd like a video-call visit of Bahati Elevated Gardens."), "Video-call visit", "btn--ghost", "")}</div></div>
    <div class="panel" data-reveal><p class="label muted">How a visit works</p><ul class="checklist"><li><span class="n">1</span><span>Message us with a day that suits you.</span></li><li><span class="n">2</span><span>We confirm the time and meeting point on WhatsApp. <span class="tbc">Pickup point to be confirmed</span></span></li><li><span class="n">3</span><span>Walk the plots, see the beacons, ask every question.</span></li></ul></div>
  </div>
</section>
<section class="section stone">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><p class="eyebrow label">Check us out</p><h2>Buy from a registered co-operative</h2><p>Elevated Acres Housing Co-operative Society is registered under Reg. No. CS/28660, with an office in Nakuru you can walk into.</p></div>
    <div class="panel" data-reveal><dl class="facts"><dt>Registered</dt><dd>Reg. No. CS/28660</dd><dt>Office</dt><dd>Lydia Arcade, Kenyatta Ave, 3rd Floor, Room 306, Nakuru</dd><dt>Title number</dt><dd><span class="tbc">To be confirmed</span></dd><dt>Survey map</dt><dd><span class="tbc">To be confirmed</span></dd></dl></div>
  </div>
</section>
${close}`,
});

/* sheet content for cards and cells, read by site.js */
writeFileSync(new URL("js/sheets.js", out), "window.EA_SHEETS=" + JSON.stringify({
  bahati: { img: "media/photo-14.jpg", alt: "Aerial view of Bahati Elevated Gardens", label: "Bahati · Nakuru County", title: "Bahati Elevated Gardens",
    facts: [["Plot size", "50 × 100 ft"], ["Title deeds", "Ready titles"], ["Access", "Along the Nakuru–Nyahururu Highway"], ["Neighbours", "Opposite the Affordable Housing Project"], ["Price", "Ask on WhatsApp"]],
    cta: WA_VISIT, ctaText: "Book a site visit", more: "bahati.html" },
  ...Object.fromEntries(SV.map(([, t, d], i) => ["sv" + i, { label: "How we help · 0" + (i + 1), title: t, text: d, cta: WA_HELLO, ctaText: "Ask on WhatsApp" }])),
}) + ";\n");
console.log("built");

// ---------- export for the Next.js site
if (process.env.LIVE_OUT) {
  const sheets = readFileSync(new URL("js/sheets.js", out), "utf8").replace(/^window\.EA_SHEETS\s*=\s*/, "").replace(/;\s*$/, "");
  const ts = `// Generated from the approved preview by scripts/site/preview-build.mjs. Do not edit by hand.\n` +
    `export const pages: Record<string, { title: string; html: string }> = ${JSON.stringify(Object.fromEntries(LIVE.map((p) => [p.key, { title: p.title, html: p.html }])), null, 1)};\n` +
    `export const sheets = ${toLive(sheets)};\n`;
  writeFileSync(process.env.LIVE_OUT, ts);
  console.log("live export", process.env.LIVE_OUT);
}
