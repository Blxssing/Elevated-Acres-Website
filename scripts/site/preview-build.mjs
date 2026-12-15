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
  expand: '<path d="M15 3h6v6m-11 5l-7 7m18-18l-7 7M3 15v6h6"/>',
  mail: '<path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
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
const WA_VISIT = wa("Hello Elevated Acres, I'd like to book a free site visit to Bahati Elevated Gardens. The day that suits me is: ");
const WA_PRICE = wa("Hello Elevated Acres, what is the current price of a plot at Bahati Elevated Gardens?");
const WA_ABROAD = wa("Hello Elevated Acres, I live abroad and I'd like a video-call visit of Bahati Elevated Gardens. My time zone is: ");
const WA_DOCS = wa("Hello Elevated Acres, before I pay I'd like to see the title, survey plan and your certificate of registration for a plot at Bahati Elevated Gardens.");
const mwWa = (msg) => "https://wa.me/254710974092?text=" + encodeURIComponent(msg);
const WA_MW_INQ = mwWa("Hello Elevated Acres, I'm interested in a plot at Mwariki C in Nakuru. Please tell me which plots are still available.");
const WA_MW_VISIT = mwWa("Hello Elevated Acres, I'd like to book a site visit to Mwariki C. The day that suits me is: ");
const WA_MW_PRICE = mwWa("Hello Elevated Acres, what are the current prices at Mwariki C, and which plots touch the national park?");
const WA_MW_TITLE = mwWa("Hello Elevated Acres, I'd like to ask about the title for a plot at Mwariki C.");
const EMAIL = "elevatedacres123@gmail.com";
const WA_HELLO = wa("Hello Elevated Acres, I'd like to know more about your plots.");
const btn = (href, text, kind = "", ic = "arrow") =>
  `<a class="btn ${kind}" href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${ic === "wa" ? waIcon() : ""}<span>${text}</span>${ic === "arrow" ? icon("arrow", "arrow") : ""}</a>`;

const NAV = [
  ["index.html", "Home", "home"],
  ["projects.html", "Projects", "projects"],
  ["bahati.html", "Bahati Elevated Gardens", "bahati"],
  ["buy-safely.html", "Buy safely", "safe"],
  ["abroad.html", "From abroad", "abroad"],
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
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu" data-menu-btn>${icon("menu")}<span>Menu</span></button>
  </div>
  <div class="menu" id="site-menu" data-menu data-lenis-prevent hidden>
    <div class="menu__col">
      <p class="label muted">Pages</p>
      <ul class="menu__pages">
        <li><a href="index.html">Home</a></li><li><a href="projects.html">Projects</a></li><li><a href="bahati.html">Bahati Elevated Gardens</a></li><li><a href="mwariki-c.html">Mwariki C</a></li>
        <li><a href="bahati.html#visit">Site visits</a></li><li><a href="buy-safely.html">Buy safely</a></li><li><a href="abroad.html">Buying from abroad</a></li><li><a href="#contact">Contact</a></li>
      </ul>
    </div>
    <div class="menu__col">
      <p class="label muted">Talk to us</p>
      <a class="btn" href="${WA_INQ}" target="_blank" rel="noopener">${waIcon()}<span>Inquire now</span></a>
      <ul class="menu__acts">
        <li><a href="${WA_VISIT}" target="_blank" rel="noopener">${icon("cal")}Book a site visit</a></li>
        <li><a href="${WA_PRICE}" target="_blank" rel="noopener">${waIcon()}Ask the price</a></li>
        <li><a href="${WA_ABROAD}" target="_blank" rel="noopener">${waIcon()}Video-call visit</a></li>
        <li><a href="tel:+254705563546">${icon("phone")}Call 0705 563 546</a></li>
        <li><a href="mailto:${EMAIL}">${icon("mail")}${EMAIL}</a></li>
      </ul>
    </div>
    <div class="menu__col">
      <p class="label muted">Our office</p>
      <p>Lydia Arcade, Kenyatta Avenue<br>3rd Floor, Room 306, Nakuru</p>
      <p class="muted small">Open Monday to Saturday, 8am to 5pm</p>
      <a class="textlink" href="https://maps.google.com/?q=-0.284268,36.071797" target="_blank" rel="noopener">${icon("pin")}Open in Google Maps</a>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="footer on-dark" id="contact">
  <div class="wrap">
    <div class="brand" style="display:grid;gap:1.1rem;align-content:start">
      <a class="logo-plate" href="index.html" aria-label="Elevated Acres, home"><img src="media/logo-sm.png" width="485" height="326" alt="Elevated Acres Housing Co-op Society"></a>
      <p class="lead" style="font-family:var(--font-heading)">Your Reputable Land Partners</p>
    </div>
    <div><h2>Explore</h2><ul><li><a href="index.html">Home</a></li><li><a href="projects.html">Projects</a></li><li><a href="bahati.html">Bahati Elevated Gardens</a></li><li><a href="mwariki-c.html">Mwariki C</a></li><li><a href="bahati.html#visit">Site visits</a></li><li><a href="buy-safely.html">Buy safely</a></li><li><a href="abroad.html">Buying from abroad</a></li></ul></div>
    <div><h2>Visit our office</h2><p>Lydia Arcade, Kenyatta Avenue<br>3rd Floor, Room 306, Nakuru</p><p>Open Monday to Saturday, 8am to 5pm</p><p style="margin-top:.75rem"><a class="textlink" href="https://maps.google.com/?q=-0.284268,36.071797" target="_blank" rel="noopener">${icon("pin")}Open in Google Maps</a></p></div>
    <div><h2>Talk to us</h2><ul><li><a href="tel:+254705563546">${"0705 563 546"}</a></li><li><a href="${WA_HELLO}" target="_blank" rel="noopener">WhatsApp us</a></li><li><a href="mailto:${EMAIL}">${EMAIL}</a></li></ul></div>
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
    .replace(/href="mwariki-c\.html/g, 'href="/mwariki-c')
    .replace(/href="buy-safely\.html/g, 'href="/buy-safely')
    .replace(/href="abroad\.html/g, 'href="/buying-from-abroad')
    .replace(/(src|poster)="media\//g, '$1="/v2/media/')
    .replace(/srcset="([^"]*)"/g, (m, v) => 'srcset="' + v.replace(/(^|, )media\//g, '$1/v2/media/') + '"')
    .replace(/url\(media\//g, 'url(/v2/media/')
    .replace(/"media\//g, '"/v2/media/')
    .replace(/"bahati\.html/g, '"/bahati-elevated-gardens')
    .replace(/"projects\.html/g, '"/projects')
    .replace(/"mwariki-c\.html/g, '"/mwariki-c');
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
const MWARIKI_ALT = "Aerial view of the Mwariki C land in Nakuru, with the plots marked out in yellow beside the access road";
const mwarikiCard = `
<button class="pcard" type="button" data-sheet-open="mwariki">
  <div class="pcard__photo"><picture><source type="image/webp" srcset="media/mwariki-c-480.webp 480w, media/mwariki-c-720.webp 720w" sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 360px"><img src="media/mwariki-c-480.jpg" srcset="media/mwariki-c-480.jpg 480w, media/mwariki-c-720.jpg 720w" sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 360px" width="720" height="404" style="object-position:35% 50%" alt="${MWARIKI_ALT}" loading="lazy" decoding="async"></picture><span class="pcard__tag">Selling now</span><span class="pcard__go">${icon("ur")}</span></div>
  <div class="pcard__body">
    <p class="label muted">Mwariki C · Nakuru</p>
    <h3>Mwariki C</h3>
    <div class="pcard__meta"><span class="chip">11 acres</span><span class="chip">2 km off the tarmac</span><span class="chip">Next to the national park</span></div>
    <div class="pcard__price"><span class="muted">Price</span><strong>From Ksh 650,000</strong></div>
  </div>
</button>`;
const notifyCard = `
<a class="pcard" href="${wa("Hello Elevated Acres, please tell me first when your next project opens.")}" target="_blank" rel="noopener" style="text-decoration:none;background:var(--night);color:#fff">
  <div class="pcard__body" style="height:100%;align-content:end;padding:2rem">
    <div style="display:grid;gap:.75rem"><h3>Be the first to know</h3><p style="opacity:.9">Get a WhatsApp message when a new project opens. We only message you when a project opens.</p><span class="textlink">${waIcon()}Tell me first ${icon("arrow")}</span></div>
  </div>
</a>`;
const closeBand = (place, visit, tel, telText) => `
<section class="close section on-dark">
  <div class="wrap">
    <h2 data-reveal>Come and see ${place} for yourself</h2>
    <div style="display:grid;gap:1.5rem" data-reveal>
      <p class="lead">Walk the plots with our team and ask us anything. Then take your time to decide.</p>
      <div class="btn-row">${btn(visit, "Book a site visit", "btn--light", "wa")}<a class="btn btn--glass" href="${tel}">${icon("phone")}<span>${telText}</span></a></div>
    </div>
  </div>
</section>`;
const close = closeBand("Bahati", WA_VISIT, "tel:+254705563546", "Call 0705 563 546");

/* ---------- home */
const HL = [
  ["media/photo-14.jpg", "Ready titles", "Plots at Bahati Elevated Gardens come with ready titles. Ask us about the title before you pay anything."],
  ["media/v-27.0.jpg", "Along the Nakuru–Nyahururu Highway", "The plots touch the tarmac, so you can drive right up to them."],
  ["media/v-8.5.jpg", "Opposite the Affordable Housing Project", "The Affordable Housing Project is directly across the road."],
  ["media/v-15.5.jpg", "50 × 100 ft plots", "Every plot is 50 × 100 ft, with room for a house and a garden."],
  ["media/photo-15.jpg", "Walk it with us", "Free site visits Monday to Saturday, with free transport from our Nakuru office."],
];
const SV = [
  ["map", "Find your plot", "Tell us your budget and what you plan to build. We reply with plots that fit.", "Hello Elevated Acres, I'm looking for a plot. My budget is ... and I plan to build ..."],
  ["walk", "Visit in person or by video", "Visits run Monday to Saturday, with free transport from our Nakuru office. Living far away? We show you the plot live on a WhatsApp video call.", "Hello Elevated Acres, I'd like to visit Bahati Elevated Gardens (in person / by video call). The day that suits me is: "],
  ["wallet", "Prices and paying", "Ask our sales team for the current price on WhatsApp. We confirm the price and how to pay in writing before you pay anything.", "Hello Elevated Acres, what is the current price of a plot at Bahati Elevated Gardens, and how do I pay?"],
  ["landmark", "Title and transfer", "We guide you through the title and transfer process. Do your own official checks too.", "Hello Elevated Acres, I'd like to ask about the title and transfer process for a plot at Bahati."],
];
page({
  file: "index.html", title: "Elevated Acres | Your Reputable Land Partners", key: "home", home: true,
  body: `
<section class="hero" data-hero>
  <div class="intro" data-intro aria-hidden="true">
    <div><img class="intro__logo" src="media/logo.png" width="970" height="653" alt=""></div>
  </div>
  <div class="hero__media" data-hero-media>
    <picture><source media="(max-width: 760px)" srcset="media/photo-13.jpg" width="900" height="1600"><img class="hero__photo hero__photo--land" src="media/land-people.jpg" srcset="media/land-people-sm.jpg 960w, media/land-people.jpg 1440w" sizes="100vw" width="1440" height="810" alt="The open land at Bahati Elevated Gardens, with hills on the horizon" fetchpriority="high"></picture>
    <div class="scrim"></div>
  </div>
  <div class="hero__ui" data-hero-ui>
    <div class="hero__copy">
      <h1 class="hero__h1">
        <span class="ln"><span class="hero__pre" data-line>Own your</span></span>
        <span class="ln"><span class="hero__main" data-line>Piece of Kenya</span></span>
      </h1>
      <p class="hero__tagline" data-fade><span>Ready-title plots in Bahati, on the <span style="white-space:nowrap">Nakuru–Nyahururu</span>&nbsp;Highway.</span> <span>Free site visits Monday to Saturday, with free transport from our Nakuru office.</span></p>
      <div class="btn-row" data-fade>${btn(WA_INQ, "Free inquiry", "", "wa")}<a class="btn btn--glass" href="bahati.html"><span>See the plots</span>${icon("arrow", "arrow")}</a></div>
      <ul class="hero__perks" data-fade aria-label="Why buy with us">
        <li><span class="hero__ic">${icon("file")}</span><span>Ready<br>titles</span></li>
        <li><span class="hero__ic">${icon("grid")}</span><span>50 × 100 ft<br>plots</span></li>
        <li><span class="hero__ic">${icon("shield")}</span><span>Registered<br>co-operative</span></li>
      </ul>
    </div>
    <div class="hero__cardwrap" data-fade><a class="hero__card" href="bahati.html">
      <img src="media/photo-14-thumb.jpg" alt="Aerial photo of a Bahati Elevated Gardens plot beside the tarmac road" width="600" height="368">
      <span class="hero__card-txt"><span class="label">Plots for sale</span><strong>Bahati Elevated Gardens</strong><span>Bahati, Nakuru County</span></span>
      <span class="hero__card-go">${icon("ur")}</span>
    </a></div>
  </div>
  <button class="skip-intro" type="button" data-skip>Skip intro</button>
</section>

<section class="proof" aria-label="Who we are">
  <div class="wrap" data-reveal-stagger>
    <div class="item"><span class="label">Registered co-operative</span><strong>Reg. No. CS/28660</strong></div>
    <div class="item"><span class="label">Our office</span><strong>Lydia Arcade, Kenyatta Ave, Nakuru</strong></div>
    <div class="item"><span class="label">Site visits</span><strong>Monday to Saturday, free transport</strong></div>
    <div class="item"><span class="label">Fast replies on WhatsApp</span><strong>0705 563 546</strong></div>
  </div>
</section>

<section class="highlights" data-hl aria-label="Bahati highlights">
  <svg class="handoff" data-handoff aria-hidden="true"><path d="M0 100 L50 50"/></svg>
  <div class="wrap hl__stage">
    <div class="hl__left">
      <h2 class="eyebrow label">Bahati highlights</h2>
      <div class="hl__index"><span class="roll"><span data-roll>${HL.map((_, i) => `<span style="display:block">0${i + 1}</span>`).join("")}</span></span><span class="of">/ 05</span></div>
    </div>
    <div class="hl__circle">
      <div class="hl__ring"></div>
      <div class="hl__disc">${HL.map(([src, t], i) => `<img src="${src}" alt="${t}, Bahati Elevated Gardens" loading="lazy" decoding="async"${i ? ' data-wipe' : ""}>`).join("")}</div>
      <span class="hl__hand" data-hand></span><span class="hl__dot"></span>
    </div>
    <div class="hl__right">
      <div class="hl__titles">${HL.map(([, t, d], i) => `<div class="t" data-title${i ? ' style="opacity:0"' : ""}><h3>${t}</h3><p class="muted">${d}</p></div>`).join("")}</div>
      <div class="btn-row hl__cta">${btn(WA_VISIT, "Book a site visit", "", "wa")}<a class="textlink" href="bahati.html">See Bahati Elevated Gardens ${icon("arrow", "arrow")}</a></div>
    </div>
  </div>
</section>

<section class="section finder-sec" id="finder">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem;align-content:start" data-reveal>
      <h2>Find your plot in three taps</h2>
      <p>Answer three quick questions. We write the WhatsApp message for you, and our sales team replies fast with the plots that fit.</p>
      <p class="muted">No account, no forms. Your answers only go to us when you press send.</p>
    </div>
    <div class="panel finder" data-finder data-reveal>
      <fieldset><legend>1. Your budget</legend><div class="opts">${["Under KSh 1M", "KSh 1M to 2M", "Over KSh 2M", "Not sure yet"].map((o, i) => `<label><input type="radio" name="f-budget" value="${o}"${i === 3 ? " checked" : ""}><span>${o}</span></label>`).join("")}</div></fieldset>
      <fieldset><legend>2. When you'd like to buy</legend><div class="opts">${["This month", "In 1 to 3 months", "Just looking"].map((o, i) => `<label><input type="radio" name="f-when" value="${o}"${i === 2 ? " checked" : ""}><span>${o}</span></label>`).join("")}</div></fieldset>
      <fieldset><legend>3. How you'd like to see the land</legend><div class="opts">${["Free site visit", "Video call", "Just the price"].map((o, i) => `<label><input type="radio" name="f-see" value="${o}"${i === 0 ? " checked" : ""}><span>${o}</span></label>`).join("")}</div></fieldset>
      <a class="btn" data-finder-go href="${wa("Hello Elevated Acres, I'm interested in a plot at Bahati Elevated Gardens. I'd like a free site visit.")}" target="_blank" rel="noopener">${waIcon()}<span>Send on WhatsApp</span></a>
    </div>
  </div>
</section>

<section class="section stone" id="film">
  <div class="wrap">
    <div class="head head--split" data-reveal><h2>See Bahati from the air</h2><p class="muted">31 seconds over the land, the highway and the neighbourhood.</p></div>
    <div class="film" data-reveal><img src="media/v-1.5.jpg" srcset="media/v-1.5-sm.jpg 960w, media/v-1.5.jpg 1920w" sizes="(min-width: 1100px) 1100px, 100vw" loading="lazy" decoding="async" alt="Drone view over Bahati Elevated Gardens and the highway"><div class="scrim"></div><button class="film__play" type="button" aria-label="Play the film, 31 seconds">${icon("play")}</button><div class="film__meta"><span class="label">Bahati Elevated Gardens</span><strong>The film · 31 s · sound on</strong></div></div>
  </div>
</section>

<section class="services section on-dark">
  <div class="services__bg"><img src="media/v-20.5.jpg" alt="" loading="lazy"></div>
  <div class="wrap">
    <div class="services__intro" data-reveal>
      <h2>One team, from your first question to your title</h2>
      <p>From your first message to the signing, one team answers your questions and walks the land with you.</p>
      <div class="btn-row">${btn(WA_VISIT, "Book a site visit", "", "wa")}<a class="btn btn--glass" href="#contact"><span>Contact us</span></a></div>
    </div>
    <div class="grid9 grid4" data-grid>
      <span class="cursor-dot" data-cursor>Details</span>
      ${SV.map(([ic, t], i) => `<button class="cell" type="button" data-sheet-open="sv${i}"><span class="num">0${i + 1}</span><span style="display:grid;gap:.75rem">${icon(ic)}<h3>${t}</h3><span class="tap">Tap for details ${icon("arrow")}</span></span></button>`).join("")}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="head head--split" data-reveal><h2>Land you can walk before you buy</h2><a class="textlink" href="projects.html">All projects ${icon("arrow", "arrow")}</a></div>
    <div class="cards" data-reveal-stagger>${bahatiCard}${mwarikiCard}${notifyCard}</div>
  </div>
</section>

<section class="section stone">
  <div class="wrap">
    <div class="head head--split" data-reveal><div style="display:grid;gap:1rem"><p class="eyebrow label">How buying works</p><h2>From message to signature</h2></div><div class="links-col"><a class="textlink" href="buy-safely.html">How to buy safely ${icon("arrow", "arrow")}</a><a class="textlink" href="abroad.html">Buying from abroad ${icon("arrow", "arrow")}</a></div></div>
    <div class="steps" data-steps><span class="bar" data-bar></span>
      ${[["Message us on WhatsApp", "Tell us the area you want and your budget, and we suggest the plots that fit."], ["Visit the land", "Visits run Monday to Saturday. Meet us at our Nakuru office and we drive you to the plot, free."], ["See the beacons", "Check the plot's corners and size on the ground, with the survey plan in hand."], ["Agree and sign", "Settle the price and payment in writing, then follow the title process with the society."]].map(([t, d], i) => `<div class="step" data-reveal><span class="n">${i + 1}</span><h3>${t}</h3><p class="muted">${d}</p></div>`).join("")}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap" style="display:grid;gap:2rem">
    <div class="head head--split" data-reveal style="margin:0"><div style="display:grid;gap:1rem"><p class="eyebrow label">Title handover</p><h2>Our members, on title handover day</h2></div><p class="muted">We gathered our members on the land to hand over their titles. More photos from the day are coming.</p></div>
    <div class="handover" data-reveal-stagger>
      <figure class="handover__tall"><img src="media/titles-day-land.jpg" width="720" height="1280" alt="The Elevated Acres team and guests on the land on title handover day, with hills behind" loading="lazy" decoding="async"></figure>
      <figure class="handover__wide"><img src="media/titles-day-tent.jpg" width="1280" height="575" alt="Members seated under a tent on the land at the title handover event" loading="lazy" decoding="async"></figure>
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
  <div class="page-hero__media"><img src="media/v-1.5.jpg" srcset="media/v-1.5-sm.jpg 960w, media/v-1.5.jpg 1920w" sizes="100vw" fetchpriority="high" alt="Drone view over Bahati, Nakuru County"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><span>Projects</span></nav>
    <h1 data-reveal>Our projects</h1>
    <p class="lead" data-reveal>Land the society owns or is authorised to sell, with every fact confirmed before it's listed.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="head head--split" data-reveal><div style="display:grid;gap:1rem"><p class="eyebrow label">Selling now</p><h2>Two projects in Nakuru</h2></div><p class="muted">Tap a card for the details.</p></div>
    <div class="cards" data-reveal-stagger>${bahatiCard}${mwarikiCard}${notifyCard}</div>
  </div>
</section>
<section class="section stone">
  <div class="wrap panels" data-reveal-stagger>
    <div class="panel"><h3 class="panel__head">${icon("walk")}<span>Visit before you buy</span></h3><p class="muted">Every plot can be walked with our team before you pay anything.</p></div>
    <div class="panel"><h3 class="panel__head">${icon("video")}<span>Video-call visits</span></h3><p class="muted">Living far away? We show you the land live on WhatsApp video.</p></div>
    <div class="panel"><h3 class="panel__head">${icon("shield")}<span>A registered co-op</span></h3><p class="muted">Elevated Acres Housing Co-operative Society, Reg. No. CS/28660.</p></div>
  </div>
</section>
${close}`,
});

/* ---------- bahati */
page({
  file: "bahati.html", title: "Bahati Elevated Gardens | Elevated Acres", key: "bahati",
  body: `
<section class="page-hero" style="min-height:min(86vh,780px)">
  <div class="page-hero__media"><img src="media/v-27.0.jpg" srcset="media/v-27.0-sm.jpg 960w, media/v-27.0.jpg 1920w" sizes="100vw" fetchpriority="high" alt="Drone view of the Nakuru–Nyahururu Highway beside Bahati Elevated Gardens"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><a href="projects.html">Projects</a><span aria-hidden="true">/</span><span>Bahati Elevated Gardens</span></nav>
    <p class="place-chip" data-reveal>${icon("pin")}Bahati, Nakuru County · Selling now</p>
    <h1 data-reveal>Bahati Elevated Gardens</h1>
    <p class="lead" data-reveal>Ready-title 50 × 100 ft plots on the Nakuru–Nyahururu Highway, opposite the Affordable Housing Project.</p>
    <div class="btn-row" data-reveal>${btn(WA_VISIT, "Book a free site visit", "", "wa")}${btn(WA_PRICE, "Ask the price", "btn--glass", "")}<a class="textlink" style="color:#fff" href="#film-b">${icon("play")}Watch the film</a></div>
  </div>
</section>
<section class="proof" aria-label="Key facts">
  <div class="wrap" data-reveal-stagger>
    <div class="item"><span class="label">Plot size</span><strong>50 × 100 ft</strong></div>
    <div class="item"><span class="label">Title deeds</span><strong>Ready titles</strong></div>
    <div class="item"><span class="label">Access</span><strong>On the Nakuru–Nyahururu Highway</strong></div>
    <div class="item"><span class="label">Price</span><strong><a href="${WA_PRICE}" target="_blank" rel="noopener">Ask on WhatsApp</a></strong></div>
  </div>
</section>
<section class="section">
  <div class="wrap" style="display:grid;gap:2.5rem">
    <div class="split">
      <div style="display:grid;gap:1.25rem" data-reveal><h2>Room to build, right on the tarmac</h2><p>The plots touch the highway tarmac, so you can drive right up to yours. Each one is big enough for a house and a garden.</p><p class="muted">Want to see it? Book a visit and walk the plots with our team.</p><div class="btn-row">${btn(WA_VISIT, "Book a site visit", "", "wa")}</div></div>
      <div class="panel" data-reveal><h3>Before you pay, ask us for</h3><ul class="checklist"><li><span class="n">1</span><span>The title for the exact plot you're buying.</span></li><li><span class="n">2</span><span>The survey plan, and the beacons shown to you on the ground.</span></li><li><span class="n">3</span><span>The price and payment terms, in writing.</span></li></ul><p class="muted">Then do your own official title search before you pay anything.</p></div>
    </div>
  </div>
</section>
<section class="section stone" id="film-b">
  <div class="wrap" style="display:grid;gap:2rem">
    <div class="head" data-reveal style="margin:0"><h2>The land, from the air and on foot</h2></div>
    <div class="gallery" data-reveal-stagger>
      <figure class="g-aerial"><img src="media/photo-14.jpg" alt="Aerial view of the land outlined in yellow beside the tarmac road" loading="lazy" decoding="async"></figure>
      <figure class="g-road"><img src="media/v-8.5.jpg" alt="The Affordable Housing Project across the highway" loading="lazy" decoding="async"></figure>
      <figure class="g-wide"><img src="media/land-people.jpg" srcset="media/land-people-sm.jpg 960w, media/land-people.jpg 1440w" sizes="(max-width: 760px) 100vw, 33vw" width="1440" height="810" alt="People walking the open land at Bahati, with a house and hills behind" loading="lazy" decoding="async"></figure>
      <figure class="g-wide"><img src="media/land-house.jpg" srcset="media/land-house-sm.jpg 960w, media/land-house.jpg 1440w" sizes="(max-width: 760px) 100vw, 33vw" width="1440" height="810" alt="Open land at Bahati under a blue sky, with a house and hills on the horizon" loading="lazy" decoding="async"></figure>
      <figure class="g-wide"><img src="media/land-block.jpg" srcset="media/land-block-sm.jpg 960w, media/land-block.jpg 1440w" sizes="(max-width: 760px) 100vw, 33vw" width="1440" height="810" alt="Green grass at Bahati with a block building and hills behind" loading="lazy" decoding="async"></figure>
    </div>
  </div>
</section>
<section class="section" id="visit">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><p class="eyebrow label">Site visits</p><h2>Walk the plots with us</h2><p>Visits run Monday to Saturday, and transport from our Nakuru office is free. Tell us the day that suits you on WhatsApp. Living far away? We can show you the land on a video call.</p><div class="btn-row">${btn(WA_VISIT, "Book a site visit", "", "wa")}${btn(wa("Hello Elevated Acres, I'd like a video-call visit of Bahati Elevated Gardens."), "Video-call visit", "btn--ghost", "")}</div></div>
    <div class="panel" data-reveal><img class="panel__photo panel__photo--front" src="media/office-front.jpg" alt="Lydia Arcade on Kenyatta Avenue, Nakuru, where our site visits start" width="1440" height="1080" loading="lazy"><p class="label muted">How a visit works</p><ul class="checklist"><li><span class="n">1</span><span>Message us with the day you'd like to come. We run visits Monday to Saturday.</span></li><li><span class="n">2</span><span>Meet our sales team at our office: Lydia Arcade, Kenyatta Avenue, 3rd Floor, Room 306, Nakuru.</span></li><li><span class="n">3</span><span>We drive you to the plots and back, free.</span></li><li><span class="n">4</span><span>Walk the plots and see the beacons with us.</span></li></ul></div>
  </div>
</section>
<section class="section stone">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><h2>Buy from a registered co-operative</h2><p>Elevated Acres Housing Co-operative Society is registered under Reg. No. CS/28660, with an office in Nakuru you can walk into.</p></div>
    <div class="panel" data-reveal><dl class="facts"><dt>Registered</dt><dd>Reg. No. CS/28660</dd><dt>Office</dt><dd>Lydia Arcade, Kenyatta Ave, 3rd Floor, Room 306, Nakuru</dd></dl></div>
  </div>
</section>
${close}`,
});

/* ---------- project media: the film, large, then a photo gallery that opens full screen */
function mediaGallery({ id, title, sub, film, photos }) {
  const tiles = photos.map((ph, i) => `<button class="mg__tile mg__tile--${i}" type="button" data-lb="${i}" aria-label="Open photo ${i + 1} of ${photos.length}: ${ph.alt}"><img src="${ph.src}" srcset="${ph.srcset}" sizes="${i === 0 ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 50vw, 25vw"}" width="${ph.w}" height="${ph.h}" alt="${ph.alt}" loading="lazy" decoding="async"${ph.pos ? ` style="object-position:${ph.pos}"` : ""}><span class="mg__zoom" aria-hidden="true">${icon("expand")}</span></button>`).join("");
  return `
<section class="section stone mg" id="${id}" data-mg>
  <div class="wrap" style="display:grid;gap:clamp(1.5rem,3vw,2.25rem)">
    <div class="head head--split" data-reveal style="margin:0"><div style="display:grid;gap:1rem"><p class="eyebrow label">Film and photos</p><h2>${title}</h2></div><p class="muted">${sub}</p></div>
    <div class="film film--wide" data-reveal data-src="${film.src}"><img src="${film.poster}" srcset="${film.posterSet}" sizes="(min-width: 1320px) 1240px, 100vw" width="1920" height="1080" loading="lazy" decoding="async" alt="${film.alt}"><div class="scrim"></div><button class="film__play" type="button" aria-label="Play the ${film.name} film, ${film.secs} seconds">${icon("play")}</button><div class="film__meta"><span class="label">${film.name}</span><strong>The film · ${film.secs} s · sound on</strong></div></div>
    <div class="mg__grid" data-reveal-stagger>${tiles}</div>
    <p class="muted small" data-reveal>${photos.length} photos and a ${film.secs}-second film. Tap a photo to see it full screen.</p>
  </div>
  <dialog class="lb" aria-label="Photo viewer">
    <figure class="lb__fig"><img alt=""><figcaption class="lb__cap"></figcaption></figure>
    <button class="lb__btn lb__close" type="button" aria-label="Close">${icon("x")}</button>
    <button class="lb__btn lb__prev" type="button" aria-label="Previous photo">${icon("arrow")}</button>
    <button class="lb__btn lb__next" type="button" aria-label="Next photo">${icon("arrow")}</button>
    <script type="application/json" class="lb__data">${JSON.stringify(photos.map((ph) => ({ src: ph.full, alt: ph.alt })))}</script>
  </dialog>
</section>`;
}

/* ---------- mwariki c */
page({
  file: "mwariki-c.html", title: "Mwariki C, Nakuru | Elevated Acres", key: "mwariki",
  body: `
<section class="page-hero" style="min-height:min(86vh,780px)">
  <div class="page-hero__media"><img src="media/mwariki-hero.jpg" srcset="media/mwariki-hero-sm.jpg 960w, media/mwariki-hero.jpg 1920w" sizes="100vw" width="1920" height="818" fetchpriority="high" alt="Drone view of the Mwariki C plots in Nakuru, with new murram roads between them"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><a href="projects.html">Projects</a><span aria-hidden="true">/</span><span>Mwariki C</span></nav>
    <p class="place-chip" data-reveal>${icon("pin")}Mwariki, Nakuru · Selling now</p>
    <h1 data-reveal>Mwariki C</h1>
    <p class="lead" data-reveal>50 × 100 ft plots on 11 acres next to Lake Nakuru National Park, 2 km off the tarmac.</p>
    <div class="btn-row" data-reveal>${btn(WA_MW_VISIT, "Book a site visit", "", "wa")}${btn(WA_MW_PRICE, "Ask the price", "btn--glass", "")}<a class="textlink" style="color:#fff" href="#film-m">${icon("play")}Watch the film</a></div>
  </div>
</section>
<section class="proof" aria-label="Key facts">
  <div class="wrap" data-reveal-stagger>
    <div class="item"><span class="label">Plot size</span><strong>50 × 100 ft</strong></div>
    <div class="item"><span class="label">Price</span><strong>From Ksh 650,000</strong></div>
    <div class="item"><span class="label">Access</span><strong>2 km off the tarmac</strong></div>
    <div class="item"><span class="label">Next to</span><strong>Lake Nakuru National Park</strong></div>
  </div>
</section>
${mediaGallery({
  id: "film-m", title: "See Mwariki C from the air", sub: "Drone footage and photos of the plots, the roads and the neighbourhood.",
  film: { src: "media/mwariki-c-film.mp4", poster: "media/mwariki-hero.jpg", posterSet: "media/mwariki-hero-sm.jpg 960w, media/mwariki-hero.jpg 1920w", alt: "Drone view over the Mwariki C plots", name: "Mwariki C", secs: 42 },
  photos: [
    { src: "media/mwariki-aerial.jpg", srcset: "media/mwariki-aerial-sm.jpg 960w, media/mwariki-aerial.jpg 1440w", full: "media/mwariki-aerial.jpg", w: 1440, h: 808, pos: "35% 50%", alt: "Aerial view of the Mwariki C land, with the plots marked out in yellow beside the access road" },
    { src: "media/mwariki-13.jpg", srcset: "media/mwariki-13-sm.jpg 960w, media/mwariki-13.jpg 1440w", full: "media/mwariki-13.jpg", w: 1440, h: 810, alt: "Mwariki from the air, with homes, green fields and hills on the horizon" },
    { src: "media/mwariki-21.jpg", srcset: "media/mwariki-21-sm.jpg 960w, media/mwariki-21.jpg 1440w", full: "media/mwariki-21.jpg", w: 1440, h: 810, alt: "Homes and fenced plots around Mwariki C" },
    { src: "media/mwariki-31.jpg", srcset: "media/mwariki-31-sm.jpg 960w, media/mwariki-31.jpg 1440w", full: "media/mwariki-31.jpg", w: 1440, h: 810, alt: "Plots at Mwariki C with a yellow field and homes behind" },
  ],
})}
<section class="section">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem;align-content:start" data-reveal><h2>Two prices, one quiet neighbourhood</h2><p>Mwariki C is 11 acres in Mwariki, past Mzee Wanyama, subdivided into 50 × 100 ft plots. The land sits next to Lake Nakuru National Park, 2 km off the tarmac.</p><p class="muted">Ask which plots are still available before you visit.</p><div class="btn-row">${btn(WA_MW_INQ, "Ask on WhatsApp", "", "wa")}<a class="btn btn--ghost" href="tel:+254710974092">${icon("phone")}<span>Call 0710 974 092</span></a></div></div>
    <div class="panel" data-reveal><dl class="facts"><dt>Plots touching the national park</dt><dd>Ksh 750,000</dd><dt>Plots further from the park</dt><dd>Ksh 650,000</dd><dt>Plot size</dt><dd>50 × 100 ft</dd><dt>Land</dt><dd>11 acres, subdivided into plots</dd><dt>Title</dt><dd><a class="textlink" href="${WA_MW_TITLE}" target="_blank" rel="noopener">Ask us on WhatsApp</a></dd></dl></div>
  </div>
</section>
<section class="section" id="visit">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><p class="eyebrow label">Site visits</p><h2>Walk the plots before you pay</h2><p>Visits run Monday to Saturday. Tell us the day that suits you on WhatsApp and we'll confirm where to meet. Living far away? We can show you the land on a video call.</p><div class="btn-row">${btn(WA_MW_VISIT, "Book a site visit", "", "wa")}${btn(mwWa("Hello Elevated Acres, I'd like a video-call visit of Mwariki C."), "Video-call visit", "btn--ghost", "")}</div></div>
    <div class="panel" data-reveal><h3>Before you pay, ask us for</h3><ul class="checklist"><li><span class="n">1</span><span>The title for the exact plot you're buying.</span></li><li><span class="n">2</span><span>The survey plan, and the beacons shown to you on the ground.</span></li><li><span class="n">3</span><span>The price and payment terms, in writing.</span></li></ul><p class="muted">Then do your own official title search before you pay anything. <a class="textlink" href="buy-safely.html">How to buy safely</a></p></div>
  </div>
</section>
<section class="section stone">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><h2>Buy from a registered co-operative</h2><p>Elevated Acres Housing Co-operative Society is registered under Reg. No. CS/28660, with an office in Nakuru you can walk into.</p></div>
    <div class="panel" data-reveal><dl class="facts"><dt>Registered</dt><dd>Reg. No. CS/28660</dd><dt>Office</dt><dd>Lydia Arcade, Kenyatta Ave, 3rd Floor, Room 306, Nakuru</dd><dt>Mwariki C sales</dt><dd><a class="textlink" href="tel:+254710974092">0710 974 092</a></dd></dl></div>
  </div>
</section>
${closeBand("Mwariki C", WA_MW_VISIT, "tel:+254710974092", "Call 0710 974 092")}`,
});

/* sheet content for cards and cells, read by site.js */

/* ---------- buy safely */
page({
  file: "buy-safely.html", title: "Buy land safely | Elevated Acres", key: "safe",
  body: `
<section class="page-hero">
  <div class="page-hero__media"><img src="media/photo-14.jpg" srcset="media/photo-14-sm.jpg 900w, media/photo-14.jpg 1808w" sizes="100vw" fetchpriority="high" alt="Aerial view of Bahati Elevated Gardens, outlined in yellow beside the tarmac road"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><span>Buy safely</span></nav>
    <h1 data-reveal>Buy land safely</h1>
    <p class="lead" data-reveal>Land fraud is real in Kenya. Here is what to ask for, what to check yourself, and the warning signs to walk away from, wherever you buy.</p>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem;align-content:start" data-reveal><h2>Before you pay, ask us for</h2><p>We expect you to check everything. Ask for these on WhatsApp or at our office, and take your time with them.</p><div class="btn-row">${btn(WA_DOCS, "Ask for the documents", "", "wa")}</div></div>
    <div class="panel" data-reveal><ul class="checklist">
      <li><span class="n">1</span><span>The title for the exact plot you're buying.</span></li>
      <li><span class="n">2</span><span>The survey plan, and the beacons shown to you on the ground.</span></li>
      <li><span class="n">3</span><span>Our certificate of registration as a co-operative society.</span></li>
      <li><span class="n">4</span><span>The price and payment terms, in writing.</span></li>
    </ul></div>
  </div>
</section>
<section class="section stone">
  <div class="wrap panels panels--2" data-reveal-stagger>
    <div class="panel"><h3 class="panel__head">${icon("shield")}<span>Check that we're registered</span></h3><p>Elevated Acres Housing Co-operative Society is registered under Reg. No. CS/28660. Ask to see our certificate of registration: under the Co-operative Societies Act, a certificate signed by the Commissioner for Co-operative Development is conclusive evidence that a society is registered. You can also ask the county co-operative office in Nakuru.</p></div>
    <div class="panel"><h3 class="panel__head">${icon("landmark")}<span>Do your own title search</span></h3><p>An official search shows who owns a parcel and whether anything is registered against it. It's done through the Ministry of Lands' Ardhisasa platform where the land registry is online, or at the land registry for the area. There is an official fee; check the amount on the invoice. A lawyer can do this for you.</p></div>
    <div class="panel"><h3 class="panel__head">${icon("walk")}<span>Walk the land first</span></h3><p>See the plot, its beacons and its neighbours before you pay anything. Our site visits run Monday to Saturday, with free transport from our office.</p></div>
    <div class="panel"><img class="panel__photo" src="media/office-door.jpg" alt="The door of our office, Room 306, with the Elevated Acres sign" width="1600" height="862" loading="lazy"><h3 class="panel__head">${icon("pin")}<span>Visit our office</span></h3><p>Lydia Arcade, Kenyatta Avenue, 3rd Floor, Room 306, Nakuru. Come in and meet the team.</p></div>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem;align-content:start" data-reveal><h2>Warning signs, wherever you buy</h2><p class="muted">If you see any of these, stop and check before you pay.</p></div>
    <div class="panel" data-reveal><ul class="checklist checklist--warn">
      <li><span class="n">!</span><span>You're pushed to pay before you've seen the land.</span></li>
      <li><span class="n">!</span><span>You're asked to pay just to visit the site.</span></li>
      <li><span class="n">!</span><span>You're only shown a photocopy of the title, and no official search.</span></li>
      <li><span class="n">!</span><span>The terms are only spoken, never written down.</span></li>
      <li><span class="n">!</span><span>The payment details change, or arrive from a number you don't know.</span></li>
    </ul></div>
  </div>
</section>
<section class="section stone sources">
  <div class="wrap" data-reveal>
    <h2 class="label">Sources</h2>
    <ul>
      <li><a href="https://new.kenyalaw.org/akn/ke/act/1997/12/eng@2022-12-31" target="_blank" rel="noopener">Co-operative Societies Act (Kenya Law)</a></li>
      <li><a href="https://lands.go.ke/sites/default/files/2025-04/Lands%20English%20Service%20Charter.pdf" target="_blank" rel="noopener">Ministry of Lands service charter</a></li>
      <li><a href="https://ardhisasa.lands.go.ke" target="_blank" rel="noopener">Ardhisasa, the Ministry of Lands' online platform</a></li>
      <li><a href="https://standardmedia.co.ke/business/amp/real-estate/article/2001503880/experts-advise-caution-as-land-fraud-threatens-first-time-buyers" target="_blank" rel="noopener">The Standard: Experts advise caution as land fraud threatens first-time buyers</a></li>
    </ul>
  </div>
</section>
${close}`,
});

/* ---------- buying from abroad */
page({
  file: "abroad.html", title: "Buying land from abroad | Elevated Acres", key: "abroad",
  body: `
<section class="page-hero">
  <div class="page-hero__media"><img src="media/v-27.0.jpg" srcset="media/v-27.0-sm.jpg 960w, media/v-27.0.jpg 1920w" sizes="100vw" fetchpriority="high" alt="Drone view of the Nakuru–Nyahururu Highway beside Bahati Elevated Gardens"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><span>Buying from abroad</span></nav>
    <h1 data-reveal>Buy land in Bahati from wherever you live</h1>
    <p class="lead" data-reveal>See the plot live on video, send someone you trust on a free site visit, and check every document before you pay.</p>
    <div class="btn-row" data-reveal>${btn(WA_ABROAD, "Book a video-call visit", "", "wa")}</div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="head" data-reveal><h2>How it works</h2></div>
    <ol class="steps-list" data-reveal-stagger>
      <li><span class="n">1</span><div><h3>Message us on WhatsApp</h3><p class="muted">Tell us your budget, how you'd like to pay and your time zone.</p></div></li>
      <li><span class="n">2</span><div><h3>See the plot live</h3><p class="muted">We walk the plot with you on a WhatsApp video call, at a time that suits you.</p></div></li>
      <li><span class="n">3</span><div><h3>Send someone you trust</h3><p class="muted">A relative, friend or lawyer can join a free site visit Monday to Saturday, with free transport from our Nakuru office.</p></div></li>
      <li><span class="n">4</span><div><h3>Check the documents</h3><p class="muted">Ask for the title, the survey plan and our certificate of registration, and have your lawyer run an official search. <a class="textlink" href="buy-safely.html">How to buy safely</a></p></div></li>
      <li><span class="n">5</span><div><h3>Agree in writing</h3><p class="muted">The price and payment terms are confirmed in writing before you pay anything.</p></div></li>
      <li><span class="n">6</span><div><h3>Confirm before you send money</h3><p class="muted">Call our office on 0705 563 546 to confirm the payment details before every payment.</p></div></li>
    </ol>
  </div>
</section>
<section class="section stone">
  <div class="wrap" style="display:grid;gap:2rem">
    <div class="head" data-reveal style="margin:0"><h2>The land your visitor will walk</h2></div>
    <div class="trio" data-reveal-stagger>
      <figure><img src="media/land-people.jpg" srcset="media/land-people-sm.jpg 960w, media/land-people.jpg 1440w" sizes="(max-width: 760px) 100vw, 33vw" alt="People walking the open land at Bahati, with a house and hills behind" width="1440" height="810" loading="lazy" decoding="async"></figure>
      <figure><img src="media/land-house.jpg" srcset="media/land-house-sm.jpg 960w, media/land-house.jpg 1440w" sizes="(max-width: 760px) 100vw, 33vw" alt="Open land at Bahati under a blue sky, with a house and hills on the horizon" width="1440" height="810" loading="lazy" decoding="async"></figure>
      <figure><img src="media/land-block.jpg" srcset="media/land-block-sm.jpg 960w, media/land-block.jpg 1440w" sizes="(max-width: 760px) 100vw, 33vw" alt="Green grass at Bahati with a block building and hills behind" width="1440" height="810" loading="lazy" decoding="async"></figure>
    </div>
  </div>
</section>
${close}`,
});

writeFileSync(new URL("js/sheets.js", out), "window.EA_SHEETS=" + JSON.stringify({
  bahati: { img: "media/photo-14.jpg", alt: "Aerial view of Bahati Elevated Gardens", label: "Bahati · Nakuru County", title: "Bahati Elevated Gardens",
    facts: [["Plot size", "50 × 100 ft"], ["Title deeds", "Ready titles"], ["Access", "Along the Nakuru–Nyahururu Highway"], ["Neighbours", "Opposite the Affordable Housing Project"], ["Price", "Ask on WhatsApp"]],
    cta: WA_VISIT, ctaText: "Book a site visit", more: "bahati.html" },
  mwariki: { img: "media/mwariki-c-720.jpg", alt: MWARIKI_ALT, label: "Mwariki C · Nakuru", title: "Mwariki C",
    facts: [["Location", "Mwariki, past Mzee Wanyama"], ["Access", "2 km off the tarmac"], ["Land", "11 acres, subdivided into plots"], ["Plots touching the national park", "Ksh 750,000"], ["Plots further from the park", "Ksh 650,000"]],
    cta: "https://wa.me/254710974092?text=" + encodeURIComponent("Hello Elevated Acres, I'm interested in a plot at Mwariki C in Nakuru. Please tell me which plots are still available."), ctaText: "Ask on WhatsApp",
    call: "tel:+254710974092", callText: "Call 0710 974 092", more: "mwariki-c.html" },
  ...Object.fromEntries(SV.map(([, t, d, m], i) => ["sv" + i, { label: "How we help · 0" + (i + 1), title: t, text: d, cta: wa(m), ctaText: "Ask on WhatsApp" }])),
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
