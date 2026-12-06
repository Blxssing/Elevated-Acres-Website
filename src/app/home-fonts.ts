import { Lato, Montserrat } from "next/font/google";

/*
  The homepage's own type, matched to the owner's reference mockup (impeccable font-match,
  .impeccable/build/font-match): Lato Light for the hero headline, Montserrat for headings, cards,
  buttons and text. Self-hosted by next/font and loaded on the homepage only; the inner pages keep
  Fraunces and Instrument Sans.
*/
export const lxDisplay = Lato({
  subsets: ["latin"],
  weight: ["300"],
  display: "swap",
  variable: "--font-lx-display",
});

export const lxSans = Montserrat({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-lx-sans",
});
