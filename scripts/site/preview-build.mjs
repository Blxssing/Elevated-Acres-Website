// Generator of src/app/(site)/pages.generated.ts: the approved preview pages (Home, Projects, Bahati).
// Run from a folder holding site/js/sheets.js output: LIVE_OUT=<path to pages.generated.ts> node preview-build.mjs
// Generates the preview pages so the header, footer, tab bar and buttons are identical everywhere.
import { writeFileSync, readFileSync } from "node:fs";
const out = new URL("./site/", import.meta.url);

const I = {
  check: '<path d="M20 6L9 17l-5-5"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13m7-9v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7m2.5-4a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21l-4.3-4.3"/>',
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
  sndOn: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  sndOff: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="m22 9l-6 6m0-6l6 6"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
};
const icon = (n, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const waIcon = (cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967c-.273-.099-.471-.148-.67.15c-.197.297-.767.966-.94 1.164c-.173.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.018-.458.13-.606c.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625c.712.227 1.36.195 1.871.118c.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214l-3.741.982l.998-3.648l-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884c2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"/></svg>`;

const wa = (msg) => "https://wa.me/254705563546?text=" + encodeURIComponent(msg);
const WA_INQ = wa("Hello Elevated Acres, I'd like to make a free inquiry about your plots.");
const WA_VISIT = wa("Hello Elevated Acres, I'd like to book a free site visit to Bahati Elevated Gardens. The day that suits me is: ");
const WA_ABROAD = wa("Hello Elevated Acres, I live abroad and I'd like a video-call visit of Bahati Elevated Gardens. My time zone is: ");
const WA_DOCS = wa("Hello Elevated Acres, before I pay I'd like to see the title, survey plan and your certificate of registration for a plot at Bahati Elevated Gardens.");
const EMAIL = "elevatedacres123@gmail.com";
/* every email link opens a ready draft (owner, 16 Dec) */
const mailTo = (subject, body) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const MAIL_HELLO = mailTo("Plot enquiry", "Hello Elevated Acres,\n\nI'd like to know more about your plots on sale.\n\nMy name:\nMy phone number:\nThe project I'm interested in:\n\nThank you.");
const WA_HELLO = wa("Hello Elevated Acres, I'd like to know more about your plots.");
/* the society's motto with the Kenyan flag (owner, 16 Dec) */
const FLAG_KE = `<svg class="flag-ke" viewBox="0 0 30 20" role="img" aria-label="Flag of Kenya"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6" fill="#000"/><rect y="7" width="30" height="6" fill="#b00"/><rect y="14" width="30" height="6" fill="#060"/><path d="M10.6 17.2L19.4 2.8M19.4 17.2L10.6 2.8" stroke="#fff" stroke-width=".7" stroke-linecap="round"/><path d="M15 2.6c2.7 1.7 3.7 4.6 3.7 7.4s-1 5.7-3.7 7.4c-2.7-1.7-3.7-4.6-3.7-7.4s1-5.7 3.7-7.4z" fill="#b00"/><path d="M15 2.6c-2.7 1.7-3.7 4.6-3.7 7.4s1 5.7 3.7 7.4c-1.3-1.9-1.8-4.6-1.8-7.4s.5-5.5 1.8-7.4zM15 2.6c2.7 1.7 3.7 4.6 3.7 7.4s-1 5.7-3.7 7.4c1.3-1.9 1.8-4.6 1.8-7.4s-.5-5.5-1.8-7.4z" fill="#000"/><ellipse cx="15" cy="10" rx=".8" ry="3" fill="#fff"/></svg>`;
const MOTTO = `<p class="motto">${FLAG_KE}<span>Purchase a piece of Kenya</span></p>`;
/* Speed pass (16 Dec): every photo is served as WebP in four widths (scripts/site/make-webp.py),
   so a phone on mobile data takes a ~480-800 px copy instead of the 1-2 MB original. */
const WEBP = JSON.parse(readFileSync(new URL("./webp-sizes.json", import.meta.url), "utf8"));
const webpSet = (name) => WEBP[name].map((w) => `media/${name}-w${w}.webp ${w}w`).join(", ");
const webpMid = (name) => WEBP[name].find((w) => w >= 800) || WEBP[name][WEBP[name].length - 1];
function respImgs(html) {
  return html
    .replace(/<img\b[^>]*>/g, (tag) => {
      const m = tag.match(/\ssrc="media\/([A-Za-z0-9_.-]+?)(?:-sm)?\.jpg"/);
      if (!m || !WEBP[m[1]]) return tag;
      const name = m[1];
      let t = tag.replace(/\ssrcset="[^"]*"/, "").replace(/\ssrc="[^"]*"/, ` src="media/${name}-w${webpMid(name)}.webp" srcset="${webpSet(name)}"`);
      if (!/\ssizes=/.test(t)) t = t.replace(/^<img/, '<img sizes="(max-width: 760px) 100vw, 50vw"');
      return t;
    })
    // the full-screen photo viewer opens the largest WebP, not the original JPG
    .replace(/"src":"media\/([A-Za-z0-9_.-]+?)\.jpg"/g, (all, name) => WEBP[name] ? `"src":"media/${name}-w${WEBP[name][WEBP[name].length - 1]}.webp"` : all);
}
const btn = (href, text, kind = "", ic = "arrow") =>
  `<a class="btn ${kind}" href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${ic === "wa" ? waIcon() : ""}<span>${text}</span>${ic === "arrow" ? icon("arrow", "arrow") : ""}</a>`;

/* ---------- facts confirmed by the owner (15 Dec 2026). Never add one he hasn't given. */
// Office pin the owner sent on 15 Dec (resolves to Lydia Arcade, Kenyatta Ave, Nakuru).
const MAPS = "https://maps.app.goo.gl/tp5fwcMZNdkmWXPe7";
const UPDATED = "16 Dec 2026";
// Christmas offer: 5% off the cash price on every project, cash buyers only; a deposit by
// 31 Dec 2026 locks it in and the balance is due within 90 days. site.js hides every
// [data-offer] element and shows every [data-no-offer] one once this moment has passed.
const OFFER_TERMS = "The cash prices shown already include 5% off. Pay your deposit by 31 December 2026 and the balance within 90 days.";
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const ksh = (n) => "Ksh " + fmt(n);
/* the owner's prices (15 Dec, afternoon) already have the 5% Christmas offer taken off */
const offerPrice = (n) => n;
// One number for everything (owner, 16 Dec): every Call, WhatsApp, SMS and form on the site goes to 0705 563 546.
const P = {
  bahati: {
    key: "bahati", name: "Bahati Elevated Gardens", area: "bahati", areaLine: "Bahati, Nakuru County", page: "bahati.html",
    num: "254705563546", show: "0705 563 546", badge: "Selling now",
    img: "media/photo-14-sm.jpg", imgW: 900, imgH: 552, alt: "Aerial view of the Bahati Elevated Gardens land, outlined in yellow beside the tarmac road",
    facts: ["Ready titles", "50 × 100 ft", "On the highway"],
    plots: [
      { id: "bahati-highway", label: "Plot on the Nakuru–Nyahururu Highway", short: "On the highway", price: 1500000, jan: 1580000 },
      { id: "bahati-far", label: "Plot further from the highway", short: "Further from the highway", price: 1200000, jan: 1260000 },
    ],
  },
  mwariki: {
    key: "mwariki", name: "Mwariki C", area: "mwariki", areaLine: "Mwariki, Nakuru", page: "mwariki.html",
    num: "254705563546", show: "0705 563 546", badge: "Selling fast",
    img: "media/mwariki-c-720.jpg", imgW: 720, imgH: 404, alt: "Aerial view of the Mwariki C land in Nakuru, with the plots marked out in yellow beside the access road",
    facts: ["Ready titles", "50 × 100 ft", "Next to the national park"],
    plots: [
      { id: "mwariki-park", label: "Plot close to the national park", short: "Close to the national park", price: 750000, jan: 790000 },
      { id: "mwariki-far", label: "Plot further from the park", short: "Further from the park", price: 650000, jan: 685000 },
    ],
  },
};
const PROJECTS = [P.bahati, P.mwariki];
const lowOf = (p) => Math.min(...p.plots.map((x) => x.price));
/* January prices (owner, 16 Dec: the December prices with the 5% put back, rounded). From
   00:00 on 1 Jan 2027, Nairobi time, site-motion.js swaps every [data-jan] text for its January one. */
const ALL_PLOT_LIST = () => PROJECTS.flatMap((p) => p.plots);
const janOf = (n) => { const x = ALL_PLOT_LIST().find((y) => y.price === n); if (!x) throw new Error("no January price for " + n); return x.jan; };
const dual = (dec, jan) => dec === jan ? dec : `<span data-jan="${jan}">${dec}</span>`;
// January prices approved by the owner (16 Dec): full prices without the 5%
const UPDATED_JAN = "1 Jan 2027";
const waTo = (p, msg) => `https://wa.me/${p.num}?text=` + encodeURIComponent(msg);
const smsTo = (p, msg) => `sms:+${p.num}?body=` + encodeURIComponent(msg);
const enquireMsg = (p, plot) => `Hello Elevated Acres, I'm interested in ${plot ? "a " + (plot.label.charAt(0).toLowerCase() + plot.label.slice(1)) + " at " : ""}${p.name}. Please share more details.`;
// The price with the offer applied and the old price crossed out; after the offer, the plain price.
/* a "From" price for the key-facts strip: the offer price with the usual one crossed out, until the offer ends */
const proofPrice = (n) => dual(ksh(n), ksh(janOf(n)));
const price = (n) =>
  `<span class="price"><strong>${dual(ksh(n), ksh(janOf(n)))}</strong><span class="price__tag" data-offer>Christmas price</span></span>`;

/* listing card: photo, badge, area, name, price, Enquire on WhatsApp and View plot */
const lcard = (p, plot = null) => {
  const plots = plot ? [plot] : p.plots, low = Math.min(...plots.map((x) => x.price));
  const data = plot ? ` data-plot data-area="${p.area}" data-price="${offerPrice(plot.price)}" data-price-full="${plot.jan}"` : "";
  return `
<article class="lcard"${data}>
  <a class="lcard__photo" href="${p.page}" tabindex="-1" aria-hidden="true"><img sizes="(max-width: 760px) 92vw, 400px" src="${p.img}" width="${p.imgW}" height="${p.imgH}" alt="" loading="lazy" decoding="async"><span class="pcard__tag">${p.badge}</span><span class="lcard__deal" data-offer>5% off cash</span></a>
  <div class="lcard__body">
    <p class="lcard__area">${p.areaLine}</p>
    <h3><a href="${p.page}">${p.name}</a></h3>
    ${plot ? `<p class="lcard__plot">${plot.label}</p>` : ""}
    <p class="lcard__price">${plot ? "" : `<span class="muted">From </span>`}${price(low)}</p>
    <div class="pcard__meta">${p.facts.map((f) => `<span class="chip">${f}</span>`).join("")}</div>
    <p class="lcard__updated small muted">Prices updated ${dual(UPDATED, UPDATED_JAN)}</p>
    <div class="lcard__acts"><a class="btn btn--wa" href="${waTo(p, enquireMsg(p, plot))}" target="_blank" rel="noopener">${waIcon()}<span>Ask about this plot</span></a><a class="lcard__call" href="tel:+${p.num}" aria-label="Call ${p.show} about ${p.name}">${icon("phone")}</a><a class="textlink" href="${p.page}">See the plot ${icon("arrow", "arrow")}</a></div>
  </div>
</article>`;
};

/* price box on a project page */
const priceBox = (p) => `
<div class="panel pricebox" id="prices">
  <p class="label muted">Prices · updated ${dual(UPDATED, UPDATED_JAN)}</p>
  <div class="pricebox__rows">${p.plots.map((x) => `<div class="pricebox__row"><span>${x.label}, cash</span>${price(x.price)}</div>`).join("")}</div>
  <p class="pricebox__offer" data-offer><strong>Christmas offer, ends Thu 31 Dec.</strong> ${OFFER_TERMS}</p>
  ${p === P.mwariki ? '<p><strong>Mwariki C is selling fast.</strong> If a plot here feels right, book your visit this week.</p>' : ""}
  <p class="muted">Prefer to pay over time? Our sales team agrees your instalment price and plan with you in writing.</p>
  <div class="btn-row"><a class="btn btn--wa" href="${waTo(p, `Hello Elevated Acres, I'd like the cash and instalment prices for ${p.name}.`)}" target="_blank" rel="noopener">${waIcon()}<span>Ask how instalments work</span></a></div>
</div>`;

/* enquiry form: the answers become a WhatsApp or SMS message to that project's salesperson */
const enquiryForm = (p) => {
  const first = enquireMsg(p);
  const radios = (name, opts, legend) =>
    `<fieldset><legend>${legend}</legend><div class="opts">${opts.map(([v, t], i) => `<label><input type="radio" name="${name}" value="${v}"${i === 0 ? " checked" : ""}><span>${t}</span></label>`).join("")}</div></fieldset>`;
  return `
<form class="panel finder enquiry" data-enquiry data-num="${p.num}" data-project="${p.name}" action="#" novalidate>
  <div style="display:grid;gap:.5rem"><h3>Enquire about ${p.name}</h3><p class="small muted">Your answers go to our sales team on ${p.show}. Nothing is sent until you press a button.</p></div>
  <label class="field field--float"><input name="name" type="text" autocomplete="name" placeholder=" " aria-describedby="name-msg-${p.key}"><span>Your name</span><small class="field__msg" id="name-msg-${p.key}" data-msg hidden>Please add your name, at least two letters.</small></label>
  <label class="field"><span>Plot</span><select name="plot">${p.plots.map((x) => `<option>${x.label}</option>`).join("")}</select></label>
  ${radios("pay", [["Cash", 'Cash<span data-offer>&nbsp;(5% off)</span>'], ["Instalments", "Instalments"]], "How you'd like to pay")}
  ${radios("when", [["This month", "This month"], ["In 1 to 3 months", "In 1 to 3 months"], ["Just looking", "Just looking"]], "When you plan to buy")}
  <label class="field"><span>Site visit day <em>(optional)</em></span><select name="day"><option value="">No visit yet</option>${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => `<option>${d}</option>`).join("")}</select><small class="muted">Visits run Monday to Saturday. We're closed on Sundays.</small></label>
  <label class="field"><span>Where you live <em>(optional)</em></span><select name="live"><option value="">Choose</option><option value="In Kenya">In Kenya</option><option value="Abroad (I'd like a video-call visit)">Abroad, I'd like a video-call visit</option></select></label>
  <div class="btn-row"><a class="btn btn--wa" data-send-wa href="${waTo(p, first)}" target="_blank" rel="noopener">${waIcon()}<span>Send on WhatsApp</span></a><a class="btn btn--ghost" data-send-sms href="${smsTo(p, first)}"><span>Send by SMS</span></a><a class="btn btn--ghost" href="tel:+${p.num}">${icon("phone")}<span>Call ${p.show}</span></a></div>
  <p class="small muted">Our sales team replies Monday to Saturday, 8am to 5pm.</p>
</form>`;
};
/* prices next to the enquiry form, used on each project page */
const buySection = (p) => `
<section class="section buy" id="enquire">
  <div class="wrap buy__in">
    <div style="display:grid;gap:1.25rem;align-content:start" data-reveal>
      <p class="eyebrow label">Prices and enquiries</p>
      <h2>What your plot costs</h2>
      ${priceBox(p)}
    </div>
    <div data-reveal>${enquiryForm(p)}</div>
  </div>
</section>`;
const shareBtn = (p, path) => `<a class="textlink" href="https://wa.me/?text=${encodeURIComponent(`${p.name}, plots on sale by Elevated Acres: https://elevated-acres.vercel.app${path}`)}" target="_blank" rel="noopener">${waIcon()}Share on WhatsApp</a>`;

/* Contact us: WhatsApp, call, SMS and email to the sales team, on every page */
const contactRow = (p) => `
<div class="contactband__row">
  <div><h3>${p.name}</h3><p class="small muted">Sales: ${p.show}</p></div>
  <div class="btn-row"><a class="btn btn--wa" href="${waTo(p, enquireMsg(p))}" target="_blank" rel="noopener">${waIcon()}<span>WhatsApp</span></a><a class="btn btn--ghost" href="tel:+${p.num}">${icon("phone")}<span>Call</span></a><a class="btn btn--ghost" href="${smsTo(p, enquireMsg(p))}">${icon("chat")}<span>SMS</span></a></div>
</div>`;
const contactBand = (project) => `
<section class="section contactband" id="contact-us">
  <div class="wrap contactband__in">
    <div class="contactband__copy" data-reveal>
      <p class="eyebrow label">Contact us</p>
      <h2>Talk to a real person</h2>
      <p class="muted">Call, WhatsApp or SMS 0705 563 546. We reply Monday to Saturday, 8am to 5pm. This number is for enquiries only.</p>
      <a class="btn btn--ghost" href="${project ? mailTo(project.name + " enquiry", "Hello Elevated Acres,\n\nI'm interested in a plot at " + project.name + ". Please share more details.\n\nMy name:\nMy phone number:\n\nThank you.") : MAIL_HELLO}">${icon("mail")}<span>Email ${EMAIL}</span></a>
    </div>
    <div class="panel contactband__rows" data-reveal>${(project ? [project] : PROJECTS).map(contactRow).join("")}</div>
  </div>
</section>`;

/* page links in the centred glass pill of the header (owner, 16 Dec: header layout after his reference) */
const NAV = [
  ["index.html", "Home", "home"],
  ["plots.html", "Plots on sale", "plots"],
  ["bahati.html", "Bahati", "bahati"],
  ["mwariki.html", "Mwariki C", "mwariki"],
  ["projects.html", "Projects", "projects"],
  ["buy-safely.html", "Buy safely", "safe"],
  ["abroad.html", "From abroad", "abroad"],
  ["#contact-us", "Contact", "contact"],
];

function page({ file, title, key, light = false, body, home = false, project = null }) {
  const pr = project || P.bahati;
  const L = project ? {
    visit: waTo(project, `Hello Elevated Acres, I'd like to book a site visit to ${project.name}. The day that suits me is: `),
    inq: waTo(project, enquireMsg(project)),
    abroad: waTo(project, `Hello Elevated Acres, I live abroad and I'd like a video-call visit of ${project.name}. My time zone is: `),
    hello: waTo(project, enquireMsg(project)),
  } : { visit: WA_VISIT, inq: WA_INQ, abroad: WA_ABROAD, hello: WA_HELLO };
  const nav = NAV.map(([h, t, k]) =>
    k === "home"
      ? `<a href="${h}"${key === k ? ' aria-current="page"' : ""}>${icon("home")}<span>Home</span></a>`
      : `<a href="${h}"${key === k ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  let html = `<!DOCTYPE html>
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
  <a class="offer-strip" href="index.html#offer" data-offer><strong>Christmas offer:</strong> <span class="offer-strip__long">5% off the cash price on every project.</span><span class="offer-strip__short">5% off cash prices.</span> <span class="offer-strip__end">Ends Thu 31 Dec</span>${icon("arrow")}</a>
  <div class="wrap">
    <a class="logo-plate" href="index.html" aria-label="Elevated Acres, home"><img src="media/logo-sm.png" width="485" height="326" alt="Elevated Acres Housing Co-op Society"></a>
    <nav class="hnav" aria-label="Pages"><div class="hnav__pill">${nav}</div></nav>
    <div class="hdr-end">
      <button class="sound-btn" type="button" aria-pressed="true" aria-label="Tap sounds on" title="Mute tap sounds" data-sound-btn>${icon("sndOn", "snd-on")}${icon("sndOff", "snd-off")}<span class="hbtn__cap" aria-hidden="true">Sound</span></button>
      <a class="hcta" href="${L.visit}" target="_blank" rel="noopener"><span>Book a visit</span><span class="hcta__dot">${icon("arrow")}</span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu" data-menu-btn>${icon("menu")}<span>Menu</span></button>
    </div>
  </div>
  <div class="menu" id="site-menu" data-menu data-lenis-prevent hidden>
    <div class="menu__col">
      <p class="label muted">Pages</p>
      <ul class="menu__pages">
        <li><a href="index.html">Home</a></li><li><a href="plots.html">Plots on sale</a></li><li><a href="projects.html">Projects</a></li><li><a href="bahati.html">Bahati Elevated Gardens</a></li><li><a href="mwariki.html">Mwariki C</a></li>
        <li><a href="bahati.html#visit">Site visits</a></li><li><a href="buy-safely.html">Buy safely</a></li><li><a href="abroad.html">Buying from abroad</a></li><li><a href="#contact-us">Contact us</a></li>
      </ul>
    </div>
    <div class="menu__col">
      <p class="label muted">Talk to us</p>
      <a class="btn" href="${L.inq}" target="_blank" rel="noopener">${waIcon()}<span>Inquire now</span></a>
      <ul class="menu__acts">
        <li><a href="${L.visit}" target="_blank" rel="noopener">${icon("cal")}Book a site visit</a></li>
        <li><a href="plots.html">${icon("search")}See plot prices</a></li>
        <li><a href="${L.abroad}" target="_blank" rel="noopener">${waIcon()}Video-call visit</a></li>
        <li><a href="tel:+${pr.num}">${icon("phone")}Call ${pr.show}</a></li>
        <li><a href="${MAIL_HELLO}">${icon("mail")}<span>${EMAIL.replace("@", "<wbr>@")}</span></a></li>
      </ul>
    </div>
    <div class="menu__col">
      <p class="label muted">Our office</p>
      <ul class="menu__acts menu__office">
        <li><a href="${MAPS}" target="_blank" rel="noopener">${icon("pin")}<span>Lydia Arcade, Kenyatta Avenue<small>3rd Floor, Room 306, Nakuru · Open in Google Maps</small></span></a></li>
        <li><span class="menu__row">${icon("cal")}<span>Open Monday to Saturday<small>8am to 5pm</small></span></span></li>
      </ul>
    </div>
  </div>
</header>
<main id="main">
${body}
${contactBand(project)}
</main>
<footer class="footer on-dark" id="contact">
  <div class="wrap">
    <div class="brand" style="display:grid;gap:1.1rem;align-content:start">
      <a class="logo-plate" href="index.html" aria-label="Elevated Acres, home"><img src="media/logo-sm.png" width="485" height="326" alt="Elevated Acres Housing Co-op Society"></a>
      <p class="lead" style="font-family:var(--font-heading)">Your Reputable Land Partners</p>
      ${MOTTO}
    </div>
    <div><h2>Explore</h2><ul><li><a href="index.html">Home</a></li><li><a href="plots.html">Plots on sale</a></li><li><a href="projects.html">Projects</a></li><li><a href="bahati.html">Bahati Elevated Gardens</a></li><li><a href="mwariki.html">Mwariki C</a></li><li><a href="bahati.html#visit">Site visits</a></li><li><a href="buy-safely.html">Buy safely</a></li><li><a href="abroad.html">Buying from abroad</a></li></ul></div>
    <div><h2>Visit our office</h2><p>Lydia Arcade, Kenyatta Avenue<br>3rd Floor, Room 306, Nakuru</p><p>Open Monday to Saturday, 8am to 5pm</p><p style="margin-top:.75rem"><a class="textlink" href="${MAPS}" target="_blank" rel="noopener">${icon("pin")}Open in Google Maps</a></p></div>
    <div><h2>Talk to us</h2><ul><li><a href="tel:+254705563546">Call 0705 563 546</a></li><li><a href="${L.hello}" target="_blank" rel="noopener">WhatsApp us</a></li><li><a href="${MAIL_HELLO}">${EMAIL}</a></li></ul></div>
    <div class="legal"><span>© 2026 Elevated Acres Housing Co-operative Society · Reg. No. CS/28660</span><span>Preview only, not the live site</span></div>
  </div>
</footer>
<a class="wa-fab" href="${project ? waTo(project, enquireMsg(project)) : WA_HELLO}" target="_blank" rel="noopener">${waIcon()}<span>WhatsApp us</span></a>
<nav class="tabbar" aria-label="Talk to us">
  <a class="tab-wa" href="${project ? waTo(project, enquireMsg(project)) : WA_HELLO}" target="_blank" rel="noopener">${waIcon()}<span>WhatsApp</span></a>
  <a class="tab-call" href="tel:+254705563546">${icon("phone")}<span>Call 0705 563 546</span></a>
</nav>
<div class="sheet" data-sheet aria-hidden="true"><div class="sheet__backdrop" data-close></div><div class="sheet__card" role="dialog" aria-modal="true" aria-label="Details" tabindex="-1"></div></div>
<script src="js/gsap.min.js"></script>
<script src="js/ScrollTrigger.min.js"></script>
<script src="js/lenis.min.js"></script>
<script src="js/sheets.js"></script>
<script src="js/site.js"></script>
</body>
</html>`;
  html = respImgs(html);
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
    .replace(/href="index\.html#/g, 'href="/#')
    .replace(/href="projects\.html/g, 'href="/projects')
    .replace(/href="bahati\.html/g, 'href="/bahati-elevated-gardens')
    .replace(/href="mwariki-c\.html/g, 'href="/mwariki-c')
    .replace(/href="buy-safely\.html/g, 'href="/buy-safely')
    .replace(/href="abroad\.html/g, 'href="/buying-from-abroad')
    .replace(/"plots\.html/g, '"/plots-for-sale')
    .replace(/"mwariki\.html/g, '"/mwariki-c')
    .replace(/(src|poster)="media\//g, '$1="/v2/media/')
    .replace(/srcset="([^"]*)"/g, (m, v) => 'srcset="' + v.replace(/(^|, )media\//g, '$1/v2/media/') + '"')
    .replace(/url\(media\//g, 'url(/v2/media/')
    .replace(/"media\//g, '"/v2/media/')
    .replace(/"bahati\.html/g, '"/bahati-elevated-gardens')
    .replace(/"projects\.html/g, '"/projects')
    .replace(/"mwariki-c\.html/g, '"/mwariki-c');
}

/* ---------- shared bits */
const MWARIKI_ALT = "Aerial photo of the Mwariki C land in Nakuru, with the plots marked out in yellow beside the access road. Plots shaded red are reserved";
const notifyCard = `
<a class="pcard" href="${wa("Hello Elevated Acres, please tell me first when your next project opens.")}" target="_blank" rel="noopener" style="text-decoration:none;background:var(--night);color:#fff">
  <div class="pcard__body" style="height:100%;align-content:end;padding:2rem">
    <div style="display:grid;gap:.75rem"><h3>Be the first to know</h3><p style="opacity:.9">Get a WhatsApp message when a new project opens. We only message you when a project opens.</p><span class="textlink">${waIcon()}Tell me first ${icon("arrow")}</span></div>
  </div>
</a>`;
const closeFor = (p) => `
<section class="close section on-dark">
  <div class="wrap">
    <h2 data-reveal>Come and stand on it</h2>
    <div style="display:grid;gap:1.5rem" data-reveal>
      <p class="lead">Walk the plots, ask anything, then decide in your own time. We're open Monday to Saturday, 8am to 5pm.</p>
      <div class="btn-row">${btn(p ? waTo(p, `Hello Elevated Acres, I'd like to book a site visit to ${p.name}. The day that suits me is: `) : WA_VISIT, p === P.mwariki ? "Book my site visit" : "Book my free site visit", "btn--light", "wa")}<a class="btn btn--glass" href="tel:+${(p || P.bahati).num}">${icon("phone")}<span>Call ${(p || P.bahati).show}</span></a></div>
    </div>
  </div>
</section>`;
const close = closeFor(null);

const offerSection = `
<section class="offer section on-dark" id="offer" data-offer>
  <div class="wrap offer__in">
    <div class="offer__copy" data-reveal>
      <p class="eyebrow label">${icon("gift")}Christmas offer</p>
      <h2>This Christmas, give your family land</h2>
      <p class="lead">${OFFER_TERMS}</p>
      <p class="offer__end">The offer ends on Thursday 31 December 2026.</p>
    </div>
    <ul class="offer__list" data-reveal>${PROJECTS.flatMap((p) => p.plots.map((x) => `<li><a href="${p.page}"><span><strong>${p.name}</strong><span class="muted">${x.label}</span></span>${price(x.price)}</a></li>`)).join("")}</ul>
    <div class="btn-row" data-reveal>${btn(wa("Hello Elevated Acres, I'd like the 5% Christmas offer on a cash plot. Which plots are still available?"), "Lock in my Christmas price", "btn--light", "wa")}<a class="btn btn--glass" href="plots.html"><span>See all plots</span>${icon("arrow", "arrow")}</a></div>
  </div>
</section>`;

/* ---------- home */
const HL = [
  ["media/photo-14.jpg", "Ready titles", "Plots at Bahati Elevated Gardens come with ready titles. Ask us about the title before you pay anything."],
  ["media/v-27.0.jpg", "Along the Nakuru–Nyahururu Highway", "The plots on the highway touch the tarmac, so you can drive right up to them."],
  ["media/v-8.5.jpg", "Opposite the Affordable Housing Project", "The Affordable Housing Project is directly across the road."],
  ["media/v-15.5.jpg", "50 × 100 ft plots", "Every plot is 50 × 100 ft, with room for a house and a garden."],
  ["media/photo-15.jpg", "Walk it with us", "Free site visits Monday to Saturday, with free transport from our Nakuru office."],
];
const SV = [
  ["map", "Find your plot", "Tell us your budget and what you plan to build. We reply with plots that fit.", "Hello Elevated Acres, I'm looking for a plot. My budget is ... and I plan to build ..."],
  ["walk", "Visit in person or by video", "Visits run Monday to Saturday, with free transport from our Nakuru office. Living far away? We show you the plot live on a WhatsApp video call.", "Hello Elevated Acres, I'd like to visit Bahati Elevated Gardens (in person / by video call). The day that suits me is: "],
  ["wallet", "Prices and paying", "Prices are on every listing. Pay cash or in instalments agreed with our sales team, and we confirm the price in writing before you pay anything.", "Hello Elevated Acres, I'd like to ask about prices and paying in instalments."],
  ["landmark", "Title and transfer", "We guide you through the title and transfer process. Do your own official checks too.", "Hello Elevated Acres, I'd like to ask about the title and transfer process for a plot at Bahati."],
];
/* ---------- home, in the owner's reference style (15 Dec): loader, curtain, split headings,
   framed zig-zag cards, outlined vertical wordmark, project mosaics, a closing panel. */
const dvBtn = (href, text, cls = "") => `<a class="dv-btn ${cls}" href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><span>${text}</span>${icon("ur")}</a>`;
const dvHead = (cap, a, b, id = "") => `
  <header class="dv-head"${id ? ` id="${id}"` : ""}>
    <p class="dv-cap">${cap}</p>
    <h2 class="dv-split"><span class="dv-split__a" data-dv-l>${a}</span><span class="dv-split__b" data-dv-r>${b}</span></h2>
    <img class="dv-head__logo" src="media/logo-sm.png" width="485" height="326" alt="" loading="lazy">
  </header>`;
const DV_HELP = [
  ["media/photo-14.jpg", 1808, 1108, "Aerial photo of a Bahati Elevated Gardens plot outlined in yellow beside the tarmac", "Find your plot", "Tell us your budget and the area you like. We'll show you the plots that fit, plainly, with the price for each.", SV[0][3]],
  ["media/bahati-visit-sign.jpg", 1080, 1920, "Our sales team showing a buyer the land at Bahati Elevated Gardens", "Site visits", "Come and stand on the land, Monday to Saturday. For Bahati, we drive you there free from our Nakuru office. Living far away? We show you the plot live on a WhatsApp video call.", SV[1][3]],
  ["media/office-front.jpg", 1440, 1080, "Lydia Arcade on Kenyatta Avenue, Nakuru, home of our office", "Prices and paying", "Cash prices are on every plot. Paying in instalments? Our sales team agrees the plan with you, and we confirm the price in writing before you pay anything.", SV[2][3]],
  ["media/titles-day-tent.jpg", 1280, 575, "Members seated under a tent on the land at a title handover", "Title and transfer", "Both projects have ready titles. We take you through the transfer, and the title is processed in your full name once you've paid in full. Do your own official title search too.", SV[3][3]],
];
const DV_ABOUT = [
  ["media/titles-day-land.jpg", 720, 1280, "Our team and members on the land on title handover day", "2023", "Transforming lives since", "Helping families in Nakuru buy land they can walk before they pay, since 2023."],
  ["media/office-front.jpg", 1440, 1080, "Lydia Arcade on Kenyatta Avenue, Nakuru", "50+", "Plots sold", "Members who bought with us and now hold their plots."],
  ["media/titles-day-tent.jpg", 1280, 575, "Members at the title handover event on the land", "CS/28660", "Registered co-operative", "Elevated Acres Housing Co-operative Society, registered under CS/28660. Our office is at Lydia Arcade, Kenyatta Avenue, 3rd Floor, Room 306, Nakuru."],
];
const DV_PROJ = [
  { p: P.bahati, low: lowOf(P.bahati), size: "50 × 100 ft", text: "On the tarmac, opposite the Affordable Housing Project. The highway plots touch the Nakuru–Nyahururu Highway, so you drive right up to your plot.",
    tiles: [["media/photo-14.jpg", "Bahati Elevated Gardens from the air, the land outlined in yellow"], ["media/v-27.0.jpg", "The Nakuru–Nyahururu Highway beside the plots"], ["media/v-8.5.jpg", "The Affordable Housing Project across the highway"], ["media/land-people.jpg", "Buyers walking the land at Bahati"], ["media/v-15.5.jpg", "The plots and the highway from the air"], ["media/land-house.jpg", "Open land at Bahati with hills on the horizon"]] },
  { p: P.mwariki, low: lowOf(P.mwariki), size: "50 × 100 ft", text: "Quiet land next to Lake Nakuru National Park. Ready-title plots on 11 acres, 2 km off the tarmac, past Mzee Wanyama.",
    tiles: [["media/mwariki-aerial.jpg", MWARIKI_ALT], ["media/mwariki-hero.jpg", "Drone view of the Mwariki C plots and the murram roads"], ["media/mwariki-13.jpg", "Mwariki from the air, with homes, fields and hills"], ["media/mwariki-21.jpg", "Homes and fenced plots around Mwariki C"], ["media/mwariki-31.jpg", "Plots at Mwariki C with a yellow field and homes behind"], ["media/mwariki-hero.jpg", "The Mwariki C land from above"]] },
];

/* the project reel, second on the homepage. Each card shows one of the four plots and its price (owner's third reference, 15 Dec): the centre card large,
   the others smaller and veiled, a soft glow behind, one card per scroll step. White ground. */
const PORTRAIT = /bahati-(field|sign-road|visit-sign)|photo-1[356]|titles-day-land/;
const REEL = [
  { p: P.bahati, x: P.bahati.plots[1], src: "media/bahati-field-2.jpg", glow: "#8fb069", meta: P.bahati.plots[1].short + " · 50 × 100 ft", alt: "Open land at Bahati under a blue sky, with a house and hills on the horizon" },
  { p: P.mwariki, x: P.mwariki.plots[1], src: "media/mwariki-hero.jpg", pos: "62% 50%", glow: "#d6b25e", meta: P.mwariki.plots[1].short + " · 50 × 100 ft", alt: "The Mwariki C plots from the air" },
  { p: P.bahati, x: P.bahati.plots[0], src: "media/bahati-sign-road.jpg", pos: "70% 50%", glow: "#8fb069", meta: P.bahati.plots[0].short + " · 50 × 100 ft", alt: "The Bahati Elevated Gardens sign beside the highway" },
  { p: P.mwariki, x: P.mwariki.plots[0], src: "media/mwariki-13.jpg", pos: "40% 50%", glow: "#d6b25e", meta: P.mwariki.plots[0].short + " · 50 × 100 ft", alt: "Mwariki from the air, with fields and hills" },
  { p: P.bahati, x: P.bahati.plots[0], src: "media/bahati-field-3.jpg", glow: "#8fb069", meta: P.bahati.plots[0].short + " · 50 × 100 ft", alt: "Buyers walking across the land at Bahati toward the hills" },
  { p: P.mwariki, x: P.mwariki.plots[1], src: "media/mwariki-31.jpg", pos: "55% 50%", glow: "#d6b25e", meta: P.mwariki.plots[1].short + " · 50 × 100 ft", alt: "Plots at Mwariki C with homes behind" },
  { p: P.bahati, x: P.bahati.plots[1], src: "media/bahati-field-1.jpg", glow: "#8fb069", meta: P.bahati.plots[1].short + " · 50 × 100 ft", alt: "Buyers on the open land at Bahati, with a house and hills behind" },
  { p: P.mwariki, x: P.mwariki.plots[0], src: "media/mwariki-visit.jpg", pos: "45% 50%", glow: "#d6b25e", meta: P.mwariki.plots[0].short + " · 50 × 100 ft", alt: "Buyers and our team on the land at Mwariki C" },
];
const reelSection = `
<section class="dv-reel" data-dv-reel aria-label="Our projects">
  <div class="dv-reel__pin">
    <div class="wrap dv-reel__head">
      <p class="dv-cap">Two projects in Nakuru.<br><span class="ph-only">Swipe</span><span class="ph-hide">Scroll</span> to choose yours.</p>
      <h2 class="dv-reel__h"><span>Plots</span><span>on sale</span></h2>
    </div>
    <div class="dv-reel__stage">
      <span class="dv-reel__glow" data-dv-glow style="--g:${REEL[2].glow}" aria-hidden="true"></span>
      <ul class="dv-reel__track" data-dv-track>${REEL.map((c, i) => `
        <li class="dv-rcard${PORTRAIT.test(c.src) ? "" : " dv-rcard--l"}" data-dv-rcard style="--glow:${c.glow}">
          <a href="${c.p.page}" aria-label="${c.p.name}, ${c.meta}. See the project"${i === 2 || i === 3 ? "" : ' tabindex="-1"'}${PORTRAIT.test(c.src) ? "" : ` style="background-image:url(${c.src.replace(/\.jpg$/, "-blur.jpg")})"`}>
            <img src="${c.src}" sizes="(max-width: 760px) 80vw, 400px" alt="${c.alt}" loading="lazy" decoding="async"${c.pos && PORTRAIT.test(c.src) ? ` style="object-position:${c.pos}"` : ""}>
            <span class="dv-rcard__price"><strong>${dual(ksh(c.x.price), ksh(c.x.jan))}</strong><span class="dv-rcard__tag" data-offer>Christmas price</span></span>
            <span class="dv-rcard__txt"><span class="dv-rcard__badge">${c.p.badge}</span><strong>${c.p.name}</strong><span>${c.meta}</span></span>
            <span class="dv-rcard__veil" aria-hidden="true"></span>
          </a>
        </li>`).join("")}
      </ul>
    </div>
  </div>
</section>`;
const FROM = ["l", "u", "r", "d", "l", "r"];
/* welcome intro (Kev, 16 Dec): "Welcome to Elevated Acres", each letter rising out of a mask.
   The letters move in CSS, so they play as soon as the page paints, before the scripts arrive. */
let introI = 0;
const introWords = ["Elevated", "Acres"].map((w) => `<span class="dv-loader__word">${[...w].map((c) => `<span class="dv-loader__ch" style="--i:${introI++}">${c}</span>`).join("")}</span>`).join("");
page({
  file: "index.html", title: "Plots on Sale in Nakuru with Ready Titles | Elevated Acres", key: "home", home: true,
  body: `
<div class="dv" data-dv>
<div class="dv-loader" data-dv-loader data-intro aria-hidden="true">
  <div class="dv-loader__in">
    <img class="dv-loader__logo" src="media/logo-sm.png" width="485" height="326" alt="">
    <p class="dv-loader__hello">Welcome to</p>
    <p class="dv-loader__name">${introWords}</p>
    <span class="dv-loader__rule"><i></i></span>
    <p class="dv-loader__tag">Transforming lives since 2023</p>
  </div>
  <span class="dv-loader__skip"><span class="dv-loader__touch">Tap</span><span class="dv-loader__mouse">Click</span> to skip</span>
</div>
<section class="dv-hero" data-dv-hero>
  <div class="dv-hero__media" data-dv-media><picture><source media="(max-width: 760px) and (orientation: portrait)" type="image/webp" srcset="media/home-keys-portrait-720.webp 720w, media/home-keys-portrait-1080.webp 1080w" sizes="100vw" width="1080" height="1921"><source type="image/webp" srcset="media/home-keys-1280.webp 1280w, media/home-keys-1920.webp 1920w, media/home-keys-2560.webp 2560w, media/home-keys-2880.webp 2880w" sizes="100vw"><img class="dv-hero__keys" src="media/home-keys-1920.jpg" width="1920" height="1280" alt="One person handing house keys to another at sunset" fetchpriority="high"></picture></div>
  <div class="wrap dv-hero__ui">
    <ul class="dv-hero__cats" data-dv-fade><li>Ready-title plots</li><li>Bahati · Mwariki C</li><li>Nakuru County</li></ul>
    <h1 class="dv-hero__mark"><span class="dv-hero__line" data-dv-mark>Elevated</span> <span class="dv-hero__line" data-dv-mark>Acres</span><span class="sr-only">: ready-title plots for sale in Nakuru</span></h1>
    <p class="dv-hero__tagline" data-dv-fade>Your title. Your land. Your Kenya.</p>
    <div data-dv-fade>${MOTTO}</div>
    <div class="dv-hero__foot">
      <p class="dv-hero__sub" data-dv-fade>Ready-title plots<br>you can walk first</p>
      <span class="dv-script" data-dv-fade>since 2023</span>
    </div>
    <div class="dv-hero__acts" data-dv-fade>${dvBtn(WA_VISIT, "Book my free site visit")}<a class="dv-hero__more" href="plots.html">See plots and prices</a></div>
  </div>
</section>
${reelSection}
<section class="dv-sec" id="help">
  <div class="wrap">
    ${dvHead("From your first message<br>to your title deed", "From hello", "to handover")}
    <div class="dv-cards">${DV_HELP.map(([src, w, h, alt, t, d, msg], i) => `
      <article class="dv-card${i % 2 ? " dv-card--flip" : ""}">
        <div class="dv-card__media${h > w ? " dv-card__media--tall" : ""}" data-dv-x="${i % 2 ? 1 : -1}"><span class="dv-frame" aria-hidden="true"></span><span class="dv-num" aria-hidden="true">0${i + 1}</span><img src="${src}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></div>
        <div class="dv-card__txt" data-dv-x="${i % 2 ? -1 : 1}"><h3><span>${t}</span><i class="dv-dash" aria-hidden="true"></i></h3><p>${d}</p><a class="textlink" href="${wa(msg)}" target="_blank" rel="noopener">${waIcon()}Ask on WhatsApp</a></div>
      </article>`).join("")}
    </div>
    <div class="dv-cta">${dvBtn(WA_VISIT, "Book my free site visit")}</div>
  </div>
</section>

<section class="dv-sec dv-about">
  <div class="dv-vert" aria-hidden="true"><span data-dv-vert>Elevated</span></div>
  <div class="wrap">
    ${dvHead("Learn more<br>about the society", "A co-op you", "can walk into")}
    <div class="dv-stats">${DV_ABOUT.map(([src, w, h, alt, n, l, d], i) => `
      <article class="dv-stat">
        <div class="dv-stat__media${h > w ? " dv-stat__media--tall" : ""}" data-dv-x="-1"><span class="dv-frame" aria-hidden="true"></span><img src="${src}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></div>
        <div class="dv-stat__txt" data-dv-x="1"><strong class="dv-stat__n">${n}</strong><h3><span>${l}</span><i class="dv-dash" aria-hidden="true"></i></h3><p>${d}</p></div>
      </article>`).join("")}
    </div>
  </div>
</section>

<section class="dv-sec" id="projects">
  <div class="wrap">
    ${dvHead("Land we own<br>and sell ourselves", "Our", "Projects")}
    ${DV_PROJ.map(({ p, low, size, text, tiles }, i) => `
    <article class="dv-proj">
      <div class="dv-mosaic">
        <div class="dv-proj__head" data-dv-x="1">
          <div class="dv-proj__copy"><h3>${p.name}</h3><p>${text}</p><a class="textlink" href="${p.page}">See the project ${icon("arrow", "arrow")}</a></div>
          <dl class="dv-proj__facts"><dt>location</dt><dd>${p.areaLine}</dd><dt>plot size</dt><dd>${size}</dd><dt>cash price from</dt><dd>${proofPrice(low)}</dd></dl>
          <span class="dv-num" aria-hidden="true">0${i + 1}</span>
        </div>
        ${tiles.map(([src, alt], k) => `<figure class="dv-tile dv-tile--${k}" data-dv-tile="${FROM[k]}"><img src="${src}" sizes="(max-width: 760px) 60vw, 34vw" alt="${alt}" loading="lazy" decoding="async"></figure>`).join("")}
        <span class="dv-frame dv-frame--proj" aria-hidden="true"></span>
      </div>
    </article>`).join("")}
  </div>
</section>
${offerSection}
<section class="dv-sec dv-film" id="film">
  <div class="wrap">
    ${dvHead("31 seconds over the land,<br>the highway and the neighbours", "Fly over", "Bahati")}
    <div class="film film--wide" data-src="media/bahati-film.mp4"><img src="media/v-1.5.jpg" srcset="media/v-1.5-sm.jpg 960w, media/v-1.5.jpg 1920w" sizes="(min-width: 1320px) 1240px, 100vw" width="1920" height="1080" loading="lazy" decoding="async" alt="Drone view over Bahati Elevated Gardens and the highway"><div class="scrim"></div><button class="film__play" type="button" aria-label="Play the film, 31 seconds">${icon("play")}</button><div class="film__meta"><span class="label">Bahati Elevated Gardens</span><strong>The film · 31 s · sound on</strong></div></div>
  </div>
</section>
<section class="dv-close" data-dv-close>
  <div class="dv-close__media" data-dv-close-media><img src="media/land-house.jpg" srcset="media/land-house-sm.jpg 960w, media/land-house.jpg 1920w" sizes="100vw" width="1440" height="810" alt="" loading="lazy" decoding="async"></div>
  <div class="wrap dv-close__in">
    <p class="dv-cap dv-cap--light">Talk to us about<br>your next plot</p>
    <h2 class="dv-close__h"><span data-dv-in>Own land</span><span data-dv-in>you've already</span><span data-dv-in>walked</span></h2>
    <a class="dv-close__tel" href="tel:+254705563546" data-dv-in>0705 563 546</a>
    <div class="dv-close__acts" data-dv-in>${dvBtn(WA_VISIT, "Book my free site visit")}<a class="textlink" style="color:#fff" href="${WA_HELLO}" target="_blank" rel="noopener">${waIcon()}WhatsApp 0705 563 546</a></div>
    <p class="dv-close__note">Visit, ask anything, read the papers, then decide in your own time. We're here Monday to Saturday, 8am to 5pm.</p>
  </div>
</section>
</div>`,
});

/* ---------- product pages: the full-screen card slider (owner's second reference, 15 Dec).
   The first card grows into the background; titles in Oswald. Stand-in photos until the owner's arrive. */
function psSlider({ p, crumbs, slides, acts }) {
  const img = (s, cls, extra = "") => `<img class="${cls}" src="${s.src}"${s.set ? ` srcset="${s.set}" sizes="100vw"` : ""} alt="${s.alt}"${s.pos ? ` style="object-position:${s.pos}"` : ""}${extra}>`;
  // full-screen picture: shown whole (not cropped in) when its shape differs from the screen, over a blurred copy of itself
  const bg = (s, i) => `<div class="ps__bg ps__bg--${PORTRAIT.test(s.src) ? "p" : "l"}${i ? "" : " is-on"}" style="background-image:url(${s.src.replace(/\.jpg$/, "-blur.jpg")})${s.pos ? `;--pos:${s.pos}` : ""}"><img src="${s.src}"${s.set ? ` srcset="${s.set}" sizes="100vw"` : ""} alt="${s.alt}"${i ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}></div>`;
  return `
<section class="ps" data-ps aria-roledescription="carousel" aria-label="${p.name} in pictures">
  <div class="ps__bgs">${slides.map(bg).join("")}</div>
  <div class="ps__scrim"></div>
  <div class="wrap ps__ui">
    <nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>
    <div class="ps__copy">
      <h1 class="ps__name"><i class="ps__dash" aria-hidden="true"></i>${p.name} · ${p.areaLine}</h1>
      <p class="ps__title" data-ps-title aria-live="polite"><span class="ln"><span>${slides[0].t1}</span></span><span class="ln"><span>${slides[0].t2}</span></span></p>
      <p class="ps__text" data-ps-text>${slides[0].text}</p>
      <div class="ps__acts">${acts}</div>
    </div>
  </div>
  <div class="ps__cards" data-ps-cards>${slides.map((s, i) => `<button class="ps__card" type="button" data-ps-go="${i}" aria-label="Show: ${s.t1} ${s.t2}">${img({ ...s, set: s.cardSet || s.set }, "ps__cimg", ' loading="lazy" decoding="async"')}<span class="ps__ctxt"><i class="ps__dash" aria-hidden="true"></i><span class="ps__cplace">${s.place}</span><strong>${s.t1}<br>${s.t2}</strong></span></button>`).join("")}</div>
  <div class="ps__ctrl">
    <button class="ps__arrow" type="button" data-ps-prev aria-label="Previous picture">${icon("arrow")}</button>
    <button class="ps__arrow" type="button" data-ps-next aria-label="Next picture">${icon("arrow")}</button>
    <span class="ps__bar" aria-hidden="true"><i data-ps-bar></i></span>
    <span class="ps__num" data-ps-num aria-hidden="true">1</span>
  </div>
  <script type="application/json" class="ps__data">${JSON.stringify(slides.map(({ t1, t2, text }) => ({ t1, t2, text })))}</script>
</section>`;
}
const PS_BAHATI = [
  { src: "media/bahati-sign-road.jpg", set: "media/bahati-sign-road-sm.jpg 720w, media/bahati-sign-road.jpg 1440w", pos: "50% 58%", alt: "The Bahati Elevated Gardens sign beside the highway, with the Affordable Housing Project behind", place: "Bahati, Nakuru", t1: "Bahati Elevated", t2: "Gardens", text: "Your plot on the Nakuru–Nyahururu Highway. Ready-title 50 × 100 ft plots on the tarmac, opposite the Affordable Housing Project." },
  { src: "media/v-8.5.jpg", alt: "The Affordable Housing Project across the highway from the plots", place: "Across the road", t1: "Opposite affordable", t2: "housing", text: "The Affordable Housing Project is directly across the highway from the plots." },
  { src: "media/photo-14.jpg", set: "media/photo-14-sm.jpg 900w, media/photo-14.jpg 1920w", alt: "Aerial photo of the land outlined in yellow beside the tarmac road", place: "Title deeds", t1: "Ready", t2: "titles", text: "Every plot comes with a ready title. Ask to see the title for your exact plot before you pay anything." },
  { src: "media/v-15.5.jpg", alt: "The plots and the highway from the air", place: "On the tarmac", t1: "Touching", t2: "the tarmac", text: "The plots on the highway touch the tarmac, so you can drive right up to them." },
  { src: "media/bahati-visit-sign.jpg", set: "media/bahati-visit-sign-sm.jpg 720w, media/bahati-visit-sign.jpg 1080w", pos: "50% 62%", alt: "Our sales team showing a buyer the land at Bahati Elevated Gardens, beside the project sign", place: "Site visits", t1: "Walk it", t2: "with us", text: "Free site visits Monday to Saturday, with free transport from our Nakuru office." },
  { src: "media/bahati-house.jpg", set: "media/bahati-house-sm.jpg 960w, media/bahati-house.jpg 1920w", alt: "A two-storey home on farmland at Bahati, with hills behind", place: "50 × 100 ft", t1: "Room to", t2: "build", text: "Every plot is 50 × 100 ft, with room for a house and a garden." },
];
const PS_MWARIKI = [
  { src: "media/mwariki-hero.jpg", set: "media/mwariki-hero-sm.jpg 960w, media/mwariki-hero.jpg 1920w", alt: "Drone view of the Mwariki C plots in Nakuru, with new murram roads between them", place: "Mwariki, Nakuru", t1: "Mwariki", t2: "C", text: "Wake up next to Lake Nakuru National Park. Ready-title 50 × 100 ft plots on 11 acres, 2 km off the tarmac, past Mzee Wanyama." },
  { src: "media/mwariki-aerial.jpg", set: "media/mwariki-aerial-sm.jpg 960w, media/mwariki-aerial.jpg 1920w", alt: MWARIKI_ALT, place: "11 acres", t1: "Plots marked", t2: "out", text: "The plots are marked out on the ground. Walk them with our team and see the beacons for yourself." },
  { src: "media/mwariki-13.jpg", set: "media/mwariki-13-sm.jpg 960w, media/mwariki-13.jpg 1920w", alt: "Mwariki from the air, with homes, green fields and hills on the horizon", place: "Next door", t1: "Lake Nakuru", t2: "National Park", text: "Some plots touch the national park. Ask us which ones are still free." },
  { src: "media/mwariki-21.jpg", set: "media/mwariki-21-sm.jpg 960w, media/mwariki-21.jpg 1920w", alt: "Homes and fenced plots around Mwariki C", place: "Getting there", t1: "2 km off", t2: "the tarmac", text: "Mwariki C is 2 km off the tarmac, past Mzee Wanyama, with homes already built around it." },
  { src: "media/mwariki-31.jpg", set: "media/mwariki-31-sm.jpg 960w, media/mwariki-31.jpg 1920w", alt: "Plots at Mwariki C with a yellow field and homes behind", place: "Title deeds", t1: "Ready", t2: "titles", text: "Every plot comes with a ready title. Ask to see it before you pay anything." },
  { src: "media/mwariki-visit.jpg", set: "media/mwariki-visit-sm.jpg 960w, media/mwariki-visit.jpg 1920w", alt: "Buyers and our team talking on the land at Mwariki C, among young trees", place: "Site visits", t1: "Walk it", t2: "with us", text: "Visits run Monday to Saturday, 8am to 5pm. Tell us the day that suits you and we'll confirm where to meet." },
];

/* tablet "plot file" (768 to 1199px only, Kev's Estate pick, 16 Dec): a big photo beside a panel of
   links to this page's parts, the project card, and three action tiles. Hidden on phones and laptops. */
const pfile = (p, { src, alt, film, visit }) => `
<section class="pfile tab-only" aria-label="${p.name} at a glance">
  <div class="wrap pfile__in">
    <figure class="pfile__photo"><img src="${src}" sizes="(max-width: 1199px) 62vw, 1px" alt="${alt}" loading="lazy" decoding="async"></figure>
    <nav class="pfile__panel" aria-label="${p.name}: jump to">
      <p class="pfile__label">Plot file</p>
      <a href="#prices">${icon("wallet")}<span>Prices</span>${icon("arrow", "arrow")}</a>
      <a href="#${film}">${icon("play")}<span>Film and photos</span>${icon("arrow", "arrow")}</a>
      <a href="#visit">${icon("walk")}<span>Site visits</span>${icon("arrow", "arrow")}</a>
      <a href="buy-safely.html">${icon("landmark")}<span>Check the title</span>${icon("arrow", "arrow")}</a>
    </nav>
    <div class="pfile__card"><h2>${p.name}</h2><p class="muted">${p.areaLine}</p><p class="pfile__facts">50 × 100 ft · Ready titles · From ${proofPrice(lowOf(p))}</p></div>
    <div class="pfile__acts">
      <a class="pfile__tile pfile__tile--wa" href="${waTo(p, enquireMsg(p))}" target="_blank" rel="noopener">${waIcon()}<span>WhatsApp</span></a>
      <a class="pfile__tile" href="tel:+254705563546">${icon("phone")}<span>Call</span></a>
      <a class="pfile__tile" href="${visit}" target="_blank" rel="noopener">${icon("cal")}<span>Book a visit</span></a>
    </div>
  </div>
</section>`;
/* ---------- projects */
page({
  file: "projects.html", title: "Land Projects in Nakuru: Bahati, Mwariki C | Elevated Acres", key: "projects",
  body: `
<section class="page-hero">
  <div class="page-hero__media"><img src="media/v-1.5.jpg" srcset="media/v-1.5-sm.jpg 960w, media/v-1.5.jpg 1920w" sizes="100vw" fetchpriority="high" alt="Drone view over Bahati, Nakuru County"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><span>Projects</span></nav>
    <h1 data-reveal>Our land in Nakuru</h1>
    <p class="lead" data-reveal>Two projects, every fact checked before we list it.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="head head--split" data-reveal><div style="display:grid;gap:1rem"><p class="eyebrow label">Selling now</p><h2>Two projects in Nakuru</h2></div><a class="textlink" href="plots.html">${icon("search")}Search all plots by area and budget</a></div>
    <div class="rail rail--grid" data-reveal-stagger>${PROJECTS.map((p) => lcard(p)).join("")}${notifyCard}</div>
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
  file: "bahati.html", title: "Bahati Elevated Gardens Plots on Sale | Elevated Acres", key: "bahati", project: P.bahati,
  body: `
${psSlider({ p: P.bahati, slides: PS_BAHATI,
  crumbs: `<a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><a href="projects.html">Projects</a><span aria-hidden="true">/</span><span>Bahati Elevated Gardens</span>`,
  acts: `${btn(WA_VISIT, "Book my free site visit", "", "wa")}<a class="ps__pill" href="#prices">See prices</a><a class="ps__pill" href="#film-b">${icon("play")}Watch the film</a>` })}
${pfile(P.bahati, { src: "media/photo-14.jpg", alt: "Bahati Elevated Gardens from the air, the land outlined in yellow beside the tarmac", film: "film-b", visit: WA_VISIT })}
<section class="proof" aria-label="Key facts">
  <div class="wrap" data-reveal-stagger>
    <div class="item"><span class="label">Plot size</span><strong>50 × 100 ft</strong></div>
    <div class="item"><span class="label">Title deeds</span><strong>Ready titles</strong></div>
    <div class="item"><span class="label">Access</span><strong>On the Nakuru–Nyahururu Highway</strong></div>
    <div class="item"><span class="label">Cash price</span><strong><a href="#prices">From ${proofPrice(lowOf(P.bahati))}</a></strong></div>
  </div>
</section>
<section class="section">
  <div class="wrap" style="display:grid;gap:2.5rem">
    <div class="split">
      <div style="display:grid;gap:1.25rem" data-reveal><h2>Drive straight to your plot</h2><p>The highway plots touch the tarmac, so you drive right up to your own plot. Each plot has room for a house and a garden.</p><p class="muted">Want to see it? Book a visit and walk the plots with our team.</p><div class="btn-row">${btn(WA_VISIT, "Book my free site visit", "", "wa")}</div></div>
      <div class="panel" data-reveal><h3>Before you pay, ask us for</h3><ul class="checklist"><li><span class="n">1</span><span>The title for the exact plot you're buying.</span></li><li><span class="n">2</span><span>The survey plan, and the beacons shown to you on the ground.</span></li><li><span class="n">3</span><span>The price and payment terms, in writing.</span></li></ul><p class="muted">Then do your own official title search before you pay anything.</p></div>
    </div>
  </div>
</section>
${buySection(P.bahati)}
${mediaGallery({
  id: "film-b", title: "See Bahati Elevated Gardens from the air", sub: "Drone footage and photos of the plots, the highway and the land on foot.",
  film: { src: "media/bahati-film.mp4", poster: "media/v-1.5.jpg", posterSet: "media/v-1.5-sm.jpg 960w, media/v-1.5.jpg 1920w", alt: "Drone view over Bahati Elevated Gardens and the highway", name: "Bahati Elevated Gardens", secs: 31 },
  photos: [
    { src: "media/photo-14.jpg", srcset: "media/photo-14-sm.jpg 900w, media/photo-14.jpg 1920w", full: "media/photo-14.jpg", w: 1808, h: 1108, alt: "Aerial view of the land outlined in yellow beside the tarmac road" },
    { src: "media/land-people.jpg", srcset: "media/land-people-sm.jpg 960w, media/land-people.jpg 1920w", full: "media/land-people.jpg", w: 1440, h: 810, alt: "People walking the open land at Bahati, with a house and hills behind" },
    { src: "media/land-house.jpg", srcset: "media/land-house-sm.jpg 960w, media/land-house.jpg 1920w", full: "media/land-house.jpg", w: 1440, h: 810, alt: "Open land at Bahati under a blue sky, with a house and hills on the horizon" },
    { src: "media/land-block.jpg", srcset: "media/land-block-sm.jpg 960w, media/land-block.jpg 1920w", full: "media/land-block.jpg", w: 1440, h: 810, alt: "Green grass at Bahati with a block building and hills behind" },
  ],
})}
<section class="section" id="visit">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><p class="eyebrow label">Site visits</p><h2>Stand on your plot before you pay</h2><p>Free transport from our Nakuru office, Monday to Saturday. Tell us the day that suits you on WhatsApp. Far away? We'll walk the land with you on a WhatsApp video call.</p><div class="btn-row">${btn(WA_VISIT, "Book my free site visit", "", "wa")}${btn(wa("Hello Elevated Acres, I'd like a video-call visit of Bahati Elevated Gardens."), "Video-call visit", "btn--ghost", "")}</div></div>
    <div class="panel" data-reveal><img class="panel__photo panel__photo--front" src="media/office-front.jpg" alt="Lydia Arcade on Kenyatta Avenue, Nakuru, where our site visits start" width="1440" height="1080" loading="lazy"><p class="label muted">How a visit works</p><ul class="checklist"><li><span class="n">1</span><span>Message us with the day you'd like to come. We run visits Monday to Saturday.</span></li><li><span class="n">2</span><span>Meet our sales team at our office: Lydia Arcade, Kenyatta Avenue, 3rd Floor, Room 306, Nakuru.</span></li><li><span class="n">3</span><span>We drive you to the plots and back, free.</span></li><li><span class="n">4</span><span>Walk the plots and see the beacons with us.</span></li></ul></div>
  </div>
</section>
<section class="section stone">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><h2>Buy from a registered co-op, not a stranger</h2><p>Elevated Acres Housing Co-operative Society is registered under Reg. No. CS/28660, with an office in Nakuru you can walk into.</p></div>
    <div class="panel" data-reveal><dl class="facts"><dt>Registered</dt><dd>Reg. No. CS/28660</dd><dt>Transforming lives since</dt><dd>2023, with 50+ plots sold</dd><dt>Office</dt><dd>Lydia Arcade, Kenyatta Ave, 3rd Floor, Room 306, Nakuru</dd><dt>Open</dt><dd>Monday to Saturday, 8am to 5pm. Closed on Sundays.</dd></dl><a class="textlink" href="${MAPS}" target="_blank" rel="noopener">${icon("pin")}Open in Google Maps</a></div>
  </div>
</section>
${closeFor(P.bahati)}`,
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


/* sheet content for cards and cells, read by site.js */

/* ---------- plots for sale (search) */
const ALL_PLOTS = PROJECTS.flatMap((p) => p.plots.map((x) => ({ p, x })));
page({
  file: "plots.html", title: "Plots on sale in Nakuru | Elevated Acres", key: "plots", light: true,
  body: `
<section class="section search-top">
  <div class="wrap" style="display:grid;gap:1.5rem">
    <nav class="crumbs crumbs--dark" aria-label="Breadcrumb"><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><span>Plots on sale</span></nav>
    <div style="display:grid;gap:.75rem"><h1>Plots on sale</h1><p class="lead muted">Every plot, every price, no surprises. All titles are ready. Pay cash, or ask our sales team for an instalment plan.</p></div>
    <form class="filters panel" data-filters action="plots.html" method="get" role="search" aria-label="Filter plots">
      <label class="field"><span>Area</span><select name="area"><option value="">All areas</option><option value="bahati">Bahati</option><option value="mwariki">Mwariki</option></select></label>
      <label class="field"><span>Budget</span><select name="budget"><option value="">Any budget</option><option value="0-1000000">Under Ksh 1M</option><option value="1000000-1500000">Ksh 1M to 1.5M</option><option value="1500000-2000000">Ksh 1.5M to 2M</option><option value="2000000-">Over Ksh 2M</option></select></label>
      <label class="field"><span>Sort by</span><select name="sort"><option value="">Lowest price first</option><option value="high">Highest price first</option></select></label>
      <div class="filters__acts"><button class="btn" type="submit">${icon("search")}<span>Show plots</span></button><a class="textlink" href="plots.html" data-filters-clear>Clear</a></div>
    </form>
    <p class="results__count" data-count aria-live="polite">${ALL_PLOTS.length} plots</p>
    <div class="rail rail--grid results" data-results>${ALL_PLOTS.sort((a, b) => a.x.price - b.x.price).map(({ p, x }) => lcard(p, x)).join("")}</div>
    <div class="panel empty" data-empty hidden><h2>Nothing in that range yet</h2><p class="muted">Tell us your budget and area on WhatsApp and we'll tell you first when something opens.</p><div class="btn-row">${btn(wa("Hello Elevated Acres, I'm looking for a plot. My budget is ... and the area I want is ..."), "Tell me what fits", "", "wa")}<a class="textlink" href="plots.html">Show all plots</a></div></div>
    <p class="small muted"><span data-offer>Prices updated ${UPDATED}. Cash prices include the 5% Christmas offer, for cash buyers who pay a deposit by 31 December 2026.</span><span data-no-offer hidden>Prices updated ${UPDATED_JAN}.</span></p>
  </div>
</section>
${offerSection}
${close}`,
});

/* ---------- Mwariki C: the drone film and photos, then prices with the enquiry form */
const MW_VISIT = waTo(P.mwariki, "Hello Elevated Acres, I'd like to book a site visit to Mwariki C. The day that suits me is: ");
page({
  file: "mwariki.html", title: "Mwariki C plots on sale, Nakuru | Elevated Acres", key: "mwariki", project: P.mwariki,
  body: `
${psSlider({ p: P.mwariki, slides: PS_MWARIKI,
  crumbs: `<a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><a href="plots.html">Plots on sale</a><span aria-hidden="true">/</span><span>Mwariki C</span>`,
  acts: `<a class="btn btn--wa" href="${waTo(P.mwariki, enquireMsg(P.mwariki))}" target="_blank" rel="noopener">${waIcon()}<span>Enquire on WhatsApp</span></a><a class="ps__pill" href="#prices">From ${proofPrice(lowOf(P.mwariki))}</a><a class="ps__pill" href="#film-m">${icon("play")}Watch the film</a>` })}
${pfile(P.mwariki, { src: "media/mwariki-aerial.jpg", alt: MWARIKI_ALT, film: "film-m", visit: MW_VISIT })}
<section class="proof" aria-label="Key facts">
  <div class="wrap" data-reveal-stagger>
    <div class="item"><span class="label">Plot size</span><strong>50 × 100 ft</strong></div>
    <div class="item"><span class="label">Title deeds</span><strong>Ready titles</strong></div>
    <div class="item"><span class="label">Cash price</span><strong><a href="#prices">From ${proofPrice(lowOf(P.mwariki))}</a></strong></div>
    <div class="item"><span class="label">Next to</span><strong>Lake Nakuru National Park</strong></div>
  </div>
</section>
${mediaGallery({
  id: "film-m", title: "See Mwariki C from the air", sub: "Drone footage and photos of the plots, the roads and the neighbourhood.",
  film: { src: "media/mwariki-c-film.mp4", poster: "media/mwariki-hero.jpg", posterSet: "media/mwariki-hero-sm.jpg 960w, media/mwariki-hero.jpg 1920w", alt: "Drone view over the Mwariki C plots", name: "Mwariki C", secs: 27 },
  photos: [
    { src: "media/mwariki-aerial.jpg", srcset: "media/mwariki-aerial-sm.jpg 960w, media/mwariki-aerial.jpg 1920w", full: "media/mwariki-aerial.jpg", w: 1440, h: 808, pos: "35% 50%", alt: MWARIKI_ALT },
    { src: "media/mwariki-13.jpg", srcset: "media/mwariki-13-sm.jpg 960w, media/mwariki-13.jpg 1920w", full: "media/mwariki-13.jpg", w: 1440, h: 810, alt: "Mwariki from the air, with homes, green fields and hills on the horizon" },
    { src: "media/mwariki-21.jpg", srcset: "media/mwariki-21-sm.jpg 960w, media/mwariki-21.jpg 1920w", full: "media/mwariki-21.jpg", w: 1440, h: 810, alt: "Homes and fenced plots around Mwariki C" },
    { src: "media/mwariki-31.jpg", srcset: "media/mwariki-31-sm.jpg 960w, media/mwariki-31.jpg 1920w", full: "media/mwariki-31.jpg", w: 1440, h: 810, alt: "Plots at Mwariki C with a yellow field and homes behind" },
  ],
})}
${buySection(P.mwariki)}
<section class="section stone" id="visit">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><p class="eyebrow label">Site visits</p><h2>Walk Mwariki C before you pay</h2><p>Visits run Monday to Saturday, 8am to 5pm. Tell us the day that suits you on WhatsApp and we'll confirm where to meet. Far away? We'll show you the land on a video call.</p><div class="btn-row">${btn(MW_VISIT, "Book my site visit", "", "wa")}${btn(waTo(P.mwariki, "Hello Elevated Acres, I'd like a video-call visit of Mwariki C."), "Video-call visit", "btn--ghost", "")}</div></div>
    <div class="panel" data-reveal><h3>Before you pay, ask us for</h3><ul class="checklist"><li><span class="n">1</span><span>The title for the exact plot you're buying.</span></li><li><span class="n">2</span><span>The survey plan, and the beacons shown to you on the ground.</span></li><li><span class="n">3</span><span>The price and payment terms, in writing.</span></li></ul><p class="muted">Then do your own official title search before you pay anything. <a class="textlink" href="buy-safely.html">How to buy safely</a></p></div>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem" data-reveal><h2>Buy from a registered co-op, not a stranger</h2><p>Elevated Acres Housing Co-operative Society is registered under Reg. No. CS/28660, with an office in Nakuru you can walk into.</p>${shareBtn(P.mwariki, "/mwariki-c")}</div>
    <div class="panel" data-reveal><dl class="facts"><dt>Registered</dt><dd>Reg. No. CS/28660</dd><dt>Transforming lives since</dt><dd>2023, with 50+ plots sold</dd><dt>Office</dt><dd>Lydia Arcade, Kenyatta Ave, 3rd Floor, Room 306, Nakuru</dd><dt>Open</dt><dd>Monday to Saturday, 8am to 5pm. Closed on Sundays.</dd><dt>Mwariki C sales</dt><dd><a class="textlink" href="tel:+${P.mwariki.num}">${P.mwariki.show}</a></dd></dl><a class="textlink" href="${MAPS}" target="_blank" rel="noopener">${icon("pin")}Open in Google Maps</a></div>
  </div>
</section>
${closeFor(P.mwariki)}`,
});

/* ---------- buy safely */
page({
  file: "buy-safely.html", title: "How to Buy Land Safely in Kenya | Elevated Acres", key: "safe",
  body: `
<section class="page-hero">
  <div class="page-hero__media"><img src="media/photo-14.jpg" srcset="media/photo-14-sm.jpg 900w, media/photo-14.jpg 1920w" sizes="100vw" fetchpriority="high" alt="Aerial view of Bahati Elevated Gardens, outlined in yellow beside the tarmac road"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><span>Buy safely</span></nav>
    <h1 data-reveal>Buy land the safe way</h1>
    <p class="lead" data-reveal>Land fraud is real in Kenya, so we'd rather you check us than trust us. Here's what to ask, what to check yourself, and when to walk away, whoever you buy from.</p>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div style="display:grid;gap:1.25rem;align-content:start" data-reveal><h2>Before you pay, ask us for</h2><p>We expect you to check everything. Ask for these on WhatsApp or at our office, and take your time with them.</p><div class="btn-row">${btn(WA_DOCS, "Send me the documents", "", "wa")}</div></div>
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
  file: "abroad.html", title: "Buy Land in Kenya from Abroad | Elevated Acres", key: "abroad",
  body: `
<section class="page-hero">
  <div class="page-hero__media"><img src="media/v-27.0.jpg" srcset="media/v-27.0-sm.jpg 960w, media/v-27.0.jpg 1920w" sizes="100vw" fetchpriority="high" alt="Drone view of the Nakuru–Nyahururu Highway beside Bahati Elevated Gardens"><div class="scrim"></div></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="index.html">${icon("home")}Home</a><span aria-hidden="true">/</span><span>Buying from abroad</span></nav>
    <h1 data-reveal>Own a piece of home, wherever you live</h1>
    <p class="lead" data-reveal>See your plot live on video, send someone you trust to walk it, and check every paper before you pay.</p>
    <div class="btn-row" data-reveal>${btn(WA_ABROAD, "Book my video-call visit", "", "wa")}</div>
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
    </ol>
  </div>
</section>
<section class="section stone">
  <div class="wrap" style="display:grid;gap:2rem">
    <div class="head" data-reveal style="margin:0"><h2>The land your visitor will walk</h2></div>
    <div class="trio" data-reveal-stagger>
      <figure><img src="media/land-people.jpg" srcset="media/land-people-sm.jpg 960w, media/land-people.jpg 1920w" sizes="(max-width: 760px) 100vw, 33vw" alt="People walking the open land at Bahati, with a house and hills behind" width="1440" height="810" loading="lazy" decoding="async"></figure>
      <figure><img src="media/land-house.jpg" srcset="media/land-house-sm.jpg 960w, media/land-house.jpg 1920w" sizes="(max-width: 760px) 100vw, 33vw" alt="Open land at Bahati under a blue sky, with a house and hills on the horizon" width="1440" height="810" loading="lazy" decoding="async"></figure>
      <figure><img src="media/land-block.jpg" srcset="media/land-block-sm.jpg 960w, media/land-block.jpg 1920w" sizes="(max-width: 760px) 100vw, 33vw" alt="Green grass at Bahati with a block building and hills behind" width="1440" height="810" loading="lazy" decoding="async"></figure>
    </div>
  </div>
</section>
${close}`,
});

writeFileSync(new URL("js/sheets.js", out), "window.EA_SHEETS=" + JSON.stringify({
  bahati: { img: "media/photo-14-w1200.webp", alt: "Aerial view of Bahati Elevated Gardens", label: "Bahati · Nakuru County", title: "Bahati Elevated Gardens",
    facts: [["Plot size", "50 × 100 ft"], ["Title deeds", "Ready titles"], ["Access", "Along the Nakuru–Nyahururu Highway"], ["Neighbours", "Opposite the Affordable Housing Project"], ["On the highway", `${ksh(P.bahati.plots[0].price)} cash`], ["Further from the highway", `${ksh(P.bahati.plots[1].price)} cash`], ["Christmas offer", "These cash prices include 5% off, for a deposit paid by 31 Dec 2026"]],
    factsJan: [["Plot size", "50 × 100 ft"], ["Title deeds", "Ready titles"], ["Access", "Along the Nakuru–Nyahururu Highway"], ["Neighbours", "Opposite the Affordable Housing Project"], ["On the highway", `${ksh(P.bahati.plots[0].jan)} cash`], ["Further from the highway", `${ksh(P.bahati.plots[1].jan)} cash`]],
    cta: WA_VISIT, ctaText: "Book my free site visit", more: "bahati.html" },
  mwariki: { img: "media/mwariki-c-720.jpg", alt: MWARIKI_ALT, label: "Mwariki C · Nakuru", title: "Mwariki C",
    facts: [["Location", "Mwariki, past Mzee Wanyama"], ["Access", "2 km off the tarmac"], ["Land", "11 acres, subdivided into plots"], ["Plots close to the national park", `${ksh(P.mwariki.plots[0].price)} cash`], ["Plots further from the park", `${ksh(P.mwariki.plots[1].price)} cash`], ["Christmas offer", "These cash prices include 5% off, for a deposit paid by 31 Dec 2026"]],
    factsJan: [["Location", "Mwariki, past Mzee Wanyama"], ["Access", "2 km off the tarmac"], ["Land", "11 acres, subdivided into plots"], ["Plots close to the national park", `${ksh(P.mwariki.plots[0].jan)} cash`], ["Plots further from the park", `${ksh(P.mwariki.plots[1].jan)} cash`]],
    cta: "https://wa.me/254705563546?text=" + encodeURIComponent("Hello Elevated Acres, I'm interested in a plot at Mwariki C in Nakuru. Please tell me which plots are still available."), ctaText: "Ask on WhatsApp",
    call: "tel:+254705563546", callText: "Call 0705 563 546", more: "mwariki.html" },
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
