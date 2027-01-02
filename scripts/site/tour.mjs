// The scroll introduction on the home page: one chapter for each thing a buyer can open, in order.
// Look and motion: src/app/(site)/tour.css. Only facts and photos already approved for this site.
//
// Photos sit on a 100 x 70 canvas that scales to the screen: x and y are the photo's centre measured
// from the middle, w and h its size, r its tilt. Later photos lie on top of earlier ones.
// bubble is where the "Tap here" tag points, on the same canvas.

const chapters = ({ P, ksh, low, visit }) => [
  {
    title: "Plots on sale",
    text: "50 × 100 ft plots with ready titles. Pick the cash price that suits you.",
    href: "plots.html", button: "Tap to see all plots", bubble: [37, -37],
    photos: [
      { src: "bahati-sign-road", alt: "The Bahati Elevated Gardens sign beside the highway", plot: [P.bahati, 0], pos: "50% 62%", x: -25.25, y: -17.75, w: 49, h: 34 },
      { src: "bahati-field-2", alt: "Open land at Bahati under a blue sky, with a house and hills on the horizon", plot: [P.bahati, 1], pos: "50% 46%", x: 25.25, y: -17.75, w: 49, h: 34 },
      { src: "mwariki-13", alt: "Mwariki from the air, with fields and hills", plot: [P.mwariki, 0], x: -25.25, y: 17.75, w: 49, h: 34 },
      { src: "mwariki-31", alt: "Plots at Mwariki C with homes behind", plot: [P.mwariki, 1], x: 25.25, y: 17.75, w: 49, h: 34 },
    ],
  },
  {
    title: P.bahati.name,
    text: `Ready-title plots opposite the Affordable Housing Project, with room for a house and a garden. From ${ksh(low(P.bahati))} cash.`,
    href: P.bahati.page, button: "Tap to see Bahati", bubble: [24, -4],
    photos: [
      { src: "v-15.5", alt: "The plots and the highway from the air", x: -28, y: -17.5, w: 44, h: 32 },
      { src: "v-8.5", alt: "The Affordable Housing Project across the highway", x: -10, y: -7, w: 44, h: 32 },
      { src: "v-27.0", alt: "The Nakuru–Nyahururu Highway beside the plots", pos: "22% 50%", x: 8, y: 4, w: 44, h: 32 },
      { src: "photo-14", alt: "Bahati Elevated Gardens from the air, the land outlined in yellow", pos: "80% 50%", x: 26, y: 17, w: 48, h: 35 },
    ],
  },
  {
    title: P.mwariki.name,
    text: `Wake up next to Lake Nakuru National Park. Ready-title plots, 2 km off the tarmac, from ${ksh(low(P.mwariki))} cash.`,
    href: P.mwariki.page, button: "Tap to see Mwariki C", bubble: [22, -9],
    photos: [
      { src: "mwariki-hero", alt: "Drone view of the Mwariki C plots and the murram roads", x: -24, y: -17, r: -4, w: 50, h: 31 },
      { src: "mwariki-21", alt: "Homes and fenced plots around Mwariki C", x: 24, y: -17, r: 4, w: 50, h: 31 },
      { src: "mwariki-aerial", alt: "Aerial photo of the Mwariki C land in Nakuru, with the plots marked out in yellow beside the access road. Plots shaded red are reserved", note: "Red plots are reserved", x: 0, y: 13, w: 72, h: 42 },
    ],
  },
  {
    title: "Visit the land",
    text: "Stand on the plot before you pay. Visits run Monday to Saturday, with free transport from our Nakuru office to Bahati only.",
    href: visit, button: "Tap to book a visit", bubble: [20, -23],
    photos: [
      { src: "bahati-field-3", alt: "Buyers walking across the land at Bahati toward the hills", pos: "50% 52%", x: -32, y: 3, r: -5, w: 32, h: 56 },
      { src: "bahati-field-1", alt: "Buyers on the open land at Bahati, with a house and hills behind", pos: "50% 45%", x: 32, y: 3, r: 5, w: 32, h: 56 },
      { src: "mwariki-visit", alt: "Buyers and our team on the land at Mwariki C", pos: "42% 50%", x: 0, y: -1, w: 42, h: 60 },
    ],
  },
  {
    title: "Buy safely",
    text: "We want you to check us first. See what to ask for, what to check yourself and when to walk away.",
    href: "buy-safely.html", button: "Tap to see what to check", bubble: [28, -9],
    photos: [
      { src: "office-door", alt: "The door of our office, Room 306, with the Elevated Acres sign", x: -26, y: -15, r: -3, w: 48, h: 36 },
      { src: "titles-day-tent", alt: "Members seated under a tent on the land at a title handover", x: 24, y: 12, r: 3, w: 52, h: 38 },
      { src: "titles-day-land", alt: "Our team and members on the land on title handover day", pos: "50% 62%", x: -12, y: 7, w: 34, h: 52 },
    ],
  },
  {
    title: "Buying from abroad",
    text: "See your plot live on a WhatsApp video call, send someone you trust to walk it, and check every paper before you pay.",
    href: "abroad.html", button: "Tap to see how it works", bubble: [24, -23],
    photos: [
      { src: "photo-15", alt: "Open land at Bahati on a clear day", pos: "50% 48%", x: -34, y: 4, r: -7, w: 29, h: 46 },
      { src: "v-20.5", alt: "The highway and the Affordable Housing Project at Bahati from the air", pos: "80% 50%", x: -11.5, y: -3, r: -2.5, w: 31, h: 50 },
      { src: "land-people", alt: "Buyers walking the land at Bahati", pos: "97% 50%", x: 11.5, y: -3, r: 2.5, w: 31, h: 50 },
      { src: "photo-16", alt: "Open grassland at Bahati under a blue sky", pos: "50% 62%", x: 34, y: 4, r: 7, w: 29, h: 46 },
    ],
  },
];

const words = (title) => title.split(" ").map((w, i) => `<span class="tour__word" style="--i:${i}">${w}</span>`).join(" ");

export function tourSection({ P, ksh, low, visit, button, downIcon }) {
  const list = chapters({ P, ksh, low, visit });
  const photo = (c, first) => (p, i) => {
    const [project, n] = p.plot || [];
    const style = `--i:${i};--x:${p.x};--y:${p.y};--r:${p.r || 0}deg;--w:${p.w};--h:${p.h}`;
    const caption = project
      ? `<span class="tour__cap"><b>${ksh(project.plots[n].price)}</b><span>${project.name.split(" Elevated")[0]}</span><span>${project.plots[n].short}</span></span>`
      : p.note ? `<span class="tour__note">${p.note}</span>` : "";
    return `<span class="tour__card" style="${style}"><img src="media/${p.src}.jpg" sizes="(max-width: 899px) ${Math.round(p.w * .92)}vw, ${Math.round(p.w * .52)}vw" width="${p.w * 20}" height="${p.h * 20}" alt="${p.alt}" ${first ? 'fetchpriority="low"' : 'loading="lazy"'} decoding="async"${p.pos ? ` style="object-position:${p.pos}"` : ""}>${caption}</span>`;
  };
  return `
<div class="tour" id="projects">${list.map((c, n) => `
  <section class="tour__ch${n % 2 ? " tour__ch--flip" : ""}" aria-labelledby="tour-${n + 1}">
    <div class="tour__stage">
      <div class="wrap tour__in">
        <div class="tour__copy">
          <p class="tour__meta"><span>${n + 1} of ${list.length}</span><span class="tour__line" aria-hidden="true"><i style="--from:${(n / list.length).toFixed(3)};--to:${((n + 1) / list.length).toFixed(3)}"></i></span><span class="tour__more">Keep scrolling ${downIcon}</span></p>
          <h2 id="tour-${n + 1}">${words(c.title)}</h2>
          <p class="tour__text">${c.text.replace(/Ksh /g, "Ksh&nbsp;")}</p>
        </div>
        <a class="tour__deck" href="${c.href}"${c.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} tabindex="-1"><span class="tour__canvas">${c.photos.map(photo(c, n === 0)).join("")}<span class="tour__tap" style="--x:${c.bubble[0]};--y:${c.bubble[1]}" aria-hidden="true">Tap here</span></span></a>
        <div class="tour__act">${button(c.href, c.button)}</div>
      </div>
    </div>
  </section>`).join("")}
</div>`;
}
