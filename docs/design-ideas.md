# Design ideas saved by the owner

Tips the owner saved for future builds, nineteen lists so far (from David Feldman's posts, December 2026). On 19 Dec the owner asked for every tip that fits to be built; anything still marked "could add" waits on facts or photos from the owner. Ask before adding new ones, and add motion only where it helps a buyer, following the `animate` and `animation-performance` skills.

Fit is marked as:
- **Have:** the site already does this.
- **Could add:** it would help this site.
- **Doesn't fit:** a land-sales site with WhatsApp enquiries has no use for it.

## 1. Friction cutters (e-commerce conversion)

| Tip | Fit for Elevated Acres |
|---|---|
| Sticky action bar | **Have.** Phones show a WhatsApp + Call bar at the bottom of every page. |
| One primary button per screen | **Have, mostly.** Each screen leads with "Book my free site visit". Check new sections keep one main button. |
| Total price upfront | **Could add.** Show the full cost of a plot, including title transfer, survey and legal fees. This needs the owner's real figures; never estimate them. |
| Live preview while editing | Doesn't fit. |
| Forgiving search | Doesn't fit for now. The plot search uses filters, not typed words. |
| Icons need labels | **Have** (19 Dec). "Sound" and "Menu" sit under the round header buttons. |
| Inline validation | **Have** (19 Dec). The enquiry form checks the name when it's finished, shows a green tick, and gives one gentle nudge if it's empty (a second tap sends anyway). |
| Address autocomplete | Doesn't fit. Buyers don't type addresses. |
| Smart defaults | **Have.** Forms on a project page pick that project, its first plot and cash. A visit day is left unchosen on purpose: the buyer picks it. |
| Recently viewed | Doesn't fit yet. There are only two projects. Revisit when there are more. |

## 2. High-craft micro-interactions

| Transition | Fit |
|---|---|
| Dark-mode wipe from the toggle | Doesn't fit. The site has no dark mode. |
| Number odometer | **Have** (19 Dec) on the plot search count, which rolls when filters change. Prices switch on page load, so an odometer there would never be seen. |
| Text decode headline | Doesn't fit. Scrambled text works against the calm, trustworthy voice. |
| Drag lift | Doesn't fit. Nothing on the site is dragged. |
| Avatar fan-out | **Could add** once team photos arrive. |
| Toast stack | Doesn't fit. The site has no notifications. |
| Swipe actions | Doesn't fit. |
| Checkmark draw | **Have** (19 Dec). The send buttons draw a circle, then a tick, and say "Opening WhatsApp" or "Opening messages". |
| Carousel depth | **Have.** The homepage project reel has a sharp centre card and smaller side cards. |
| Delete collapse | Doesn't fit. |

## 3. Subtle premium transitions

| Transition | Fit |
|---|---|
| Filter reflow | **Have** (19 Dec). Plot cards glide to their new places; newly shown cards fade in. |
| Spotlight border following the cursor | **Have** (19 Dec), on laptop project cards only: a maroon light traces the edge under the pointer. |
| Bottom sheet spring | **Have** (19 Dec). The menu overshoots slightly as it grows out of its button, then settles. |
| Floating label | **Have** (19 Dec) on the enquiry form's name field. The label stays visible above the text, so it never disappears like a placeholder. |
| Sticky header shrink | **Have** (19 Dec). On laptops the header turns solid and compacts by 12px, with a slightly smaller logo. Phones and tablets keep their height: the button labels need the room. |
| Accordion glide | Not yet: the site has no accordions. Use it if the FAQ page is built. |
| Badge pop | Doesn't fit. |
| Scroll reveal stagger | **Have.** Sections and cards fade up in turn. |
| OTP auto-advance | Doesn't fit. There's no login. |
| Underline sweep between tabs | **Have** (19 Dec). On the laptop page bar a highlight glides to the link under the pointer. |

## 4. Feedback and spatial continuity

| Transition | Fit |
|---|---|
| Toggle squash | **Have** (19 Dec). The sound button squashes as it toggles, then settles round. |
| Hold to confirm | Doesn't fit. Nothing on the site is deleted. |
| Magnetic button | **Have** (19 Dec), on the laptop "Book a visit" button only: it leans up to 6px toward the pointer, the label a little less. |
| Tab pill glide (front edge first) | **Have** (19 Dec). The page bar highlight's leading edge moves first, the trailing edge catches up. |
| Skeleton handoff | Doesn't fit. Pages are static and arrive complete. |
| Button to progress | Doesn't fit. The site has no uploads. |
| Origin-aware menu | **Have** (19 Dec). The iOS menu grows out of the menu button. |
| Search expand | Doesn't fit. There is no search box in the header. |
| Velocity tilt on a slider tooltip | Doesn't fit. The plot search uses dropdowns, not sliders. |
| Liquid heart | Doesn't fit yet. Revisit if a "save this plot" feature is built. |

## 5. Show-off effects

| Effect | Fit |
|---|---|
| Exploded view | Doesn't fit. Land has no layers to pull apart. |
| Before/after hero with a drag divider | **Could add** later: drag between the plain drone photo and the marked-up plot map of the same land. Needs an unmarked and a marked version of one photo. |
| Liquid distortion | Doesn't fit. Heavy on mid-range phones, and it blurs the photos buyers need to see clearly. |
| Particle portrait | Doesn't fit. Tech-showcase effect; too heavy for buyers on mobile data. |
| Dither explosion | Doesn't fit, for the same reason. |
| Magnetic type | Doesn't fit. Headlines must stay readable. |
| Spotlight reveal | **Could add** with the before/after idea above (laptops only). |
| Gravity headline | Doesn't fit. Playful in a way that works against trust. |
| Infinite zoom | Doesn't fit. It hides the simple path to "Book a visit". |
| Split-flap headline | Possible: flip between "Bahati" and "Mwariki C". Low priority. |

## 6. Clarity and accessibility

| Tip | Fit |
|---|---|
| Text before assets | **Have.** Pages are pre-built HTML: names, prices and buttons show before the photos load. |
| Undo, don't confirm | Doesn't fit. Nothing on the site is deleted or changed. |
| Highlight differences only | Use it if a project comparison table is built (Bahati vs Mwariki C). |
| Show password rules | Doesn't fit. There's no login. |
| Mark optional fields | **Have.** "(optional)" on the visit day and where you live. |
| Descriptive button text | **Have.** "Book my free site visit", "Send on WhatsApp", "See plots and prices". |
| Format hints upfront | Doesn't fit yet. No phone, date or postcode fields. |
| Visible keyboard focus | **Have.** Maroon focus rings on fields, links and buttons. Recheck on new parts. |
| Contrast every state | **Check regularly.** Run the accessibility audit (`/accessibility-audit`) after design changes, including text over photos. |
| Readable mobile tables | **Have.** Facts are shown as stacked cards on phones, not wide tables. |

## 7. Friction and navigation (part 2)

| Tip | Fit |
|---|---|
| Keep the main button in one spot | **Have.** "Book a visit" sits in the same place in the header on every page, and phones keep WhatsApp + Call at the bottom. |
| Labels above inputs | **Have.** Every field has a visible label; the floating name label stays visible while typing. |
| Errors explain the fix | **Have** (19 Dec). "Add your name so our team knows who to greet, or tap Send again to send without it." |
| Preserve scroll position | **Have.** Pages are ordinary links, so Back returns to the same spot; plot filters live in the address. |
| Progress in multi-step flows | Doesn't fit. Every form is one step. |
| Make selected states obvious | **Have** (19 Dec). Selected pills show a tick as well as the dark fill. |
| Separate destructive actions | Doesn't fit. No destructive actions. |
| Empty states that teach | **Have.** "No plots match those filters" offers to ask the sales team on WhatsApp. |
| Explain disabled buttons | Doesn't fit. No disabled buttons. |
| Readable line length | **Have.** Paragraphs are capped at about 68 characters. |

## 8. Psychology and motion

| Tip | Fit |
|---|---|
| Pulse to confirm | **Have** (19 Dec). The Send button pulses once as WhatsApp opens. |
| Expand the same element | **Have.** The menu grows out of its own button. |
| Crossfade icons with blur | **Have** (19 Dec). The sound on and off icons blur into each other. |
| Rubber band at the edges | **Have.** Phones give the reel their own native stretch at each end. |
| Reveal with masks | Could add later. The welcome curtain already wipes. |
| Stage the focus | **Have** (19 Dec). The page dims behind the open menu. |
| Frequency of use | **Have.** Things used often (menu, filters) move little and fast; the welcome is the only big moment. |
| Fitts's law | **Have.** Buttons are 42 to 56px tall, and the phone bar sits under the thumb. |
| Hick's law | Could trim. The menu has a few links that could be grouped. |
| Doherty threshold (under 0.4 s) | **Have.** A static site; every tap answers at once. |

## 9. Motion design

| Tip | Fit |
|---|---|
| Stagger list rows (about 50ms) | **Have.** Cards and rows rise in turn as they scroll in. |
| Dropdowns in 150 to 250ms | **Have** (19 Dec). The menu now opens in about 220ms. |
| Exits shorter than entrances | **Have.** The menu closes at once. |
| Popovers start at 0.95 scale | **Have** (19 Dec). The menu used to start at 0.86. |
| Squash and stretch | **Have.** The sound button squashes when tapped. |
| Anticipation | Doesn't fit. Nothing flies across the screen. |
| Follow-through | Tried and removed on 19 Dec: the owner's taste test says that when a whole panel slides in, its links should not also animate. |
| Move in arcs | Doesn't fit. No travelling objects. |
| Ease in-out for moves | **Have** (19 Dec). Plot cards glide to new places with ease in-out. |
| No bounce on everyday UI | **Have** (19 Dec). The menu's spring bounce was removed. |

## 10. CSS details

| Tip | Fit |
|---|---|
| Tabular numbers | **Have** (19 Dec). Prices and the plot count use fixed-width digits. |
| Optical centring | **Have.** The film play icon sits 5px right of centre. |
| Concentric radius | Could check card by card. |
| Alpha borders | Could add. Some borders are a solid grey. |
| Layered shadows | **Have** on the glass buttons and the menu. |
| Balanced headlines | **Have.** Every heading uses `text-wrap: balance`. |
| Origin-aware popovers | **Have.** The menu grows from its button. |
| Strong ease-out | **Have.** One shared ease-out curve. |
| Masked scroll edges | **Have** (19 Dec). The phone reel fades at its right edge. |
| Tactile buttons | **Have** (19 Dec). Buttons shrink on press and carry a light top edge. |

## 11. Polish before publishing (17 tips, Charles Liu)

| Tip | Fit |
|---|---|
| Fewer alignment lines | Could review page by page. |
| Meta tags and preview image | **Have.** Every page has a title, description and a 1200 × 630 preview image. |
| 24+ fps animations | **Have.** Only transform, opacity and clip-path move. |
| All shades, same hue | Kept. The owner set the text colour (#1a1a1a on white); the page greys are warm. |
| Buttons on one line | **Have** (19 Dec). Buttons do not wrap; below 340px they may. |
| Eased gradients | **Have** (19 Dec). The photo scrims fade in smooth steps, not one straight ramp. |
| Slashed zeros | **Have** (19 Dec) on the registration number line. |
| Fade overlaps as a group | Doesn't fit. No stacked avatars. |
| Highlights stick out | **Have.** The page bar highlight is larger than its text. |
| Use a design system | **Have.** One set of tokens and button styles. |
| Keep the focus ring | **Have.** No focus outline is removed. |
| Nothing scrolls sideways | **Have.** Checked at 320, 360, 390, 768 and 1440 on every page. |
| No thin small text | **Have.** Light weights only on very large display words. |
| Urgency in words | **Have.** "Christmas price" and "Ends Thu 31 Dec" are words. |
| Full screens in svh | **Have** (19 Dec). Every vh became svh. |
| Tint shadows | **Have** (19 Dec). Shadows on light surfaces are warm brown, not grey. |
| Hang the quote marks | Waits on testimonials. |

## 12. Dark mode layers

**Have** (19 Dec) on the dark bands: page #111, cards a step lighter, hovered or pressed cards lightest. The site has no dark theme.

## 13. Orphans and text wrap

**Have** (19 Dec). Headlines use `text-wrap: balance` and paragraphs and lists use `pretty`.

## 14. Unslop (10 tips, Charles Liu)

| Tip | Fit |
|---|---|
| Remove redundant eyebrows | Could review. |
| Remove unnecessary borders | Could review. |
| Ditch pulsing green dots | **Have.** The site has none. |
| Enlarge the main CTA | Could review. |
| More leading and spacing | Could review. |
| Gradients, not glows | The reel glow is the owner's reference look. |
| Grain on gradients | **Have** (19 Dec) on the dark bands. |
| Animate dashboard data | Doesn't fit. No charts. |
| Stagger loading | **Have.** The welcome intro staggers. |
| Hero parallax | **Have** (19 Dec). On laptops the wordmark and lines drift a few pixels against each other; the photo stays still. |

## 15. Twenty high-craft transitions (video)

| Effect | Fit |
|---|---|
| 3D tilt with glare | **Have** (19 Dec) on project and plot cards, laptops only. |
| Number pop-in | **Have** (19 Dec). Price digits stagger in when scrolled into view. |
| Text state swaps | **Have** (19 Dec). The Send label blurs between states. |
| Confetti burst | **Have** (19 Dec) when a message is sent. |
| Gooey plus reveal | Doesn't fit. |
| Icon swap | **Have.** The sound icons blur into each other. |
| Success check | **Have** (19 Dec). The tick comes out of a blur. |
| Avatar group hover, card stack hover | Wait on team photos. |
| Error shake, getting smaller | **Have** (19 Dec). |
| Input clear, skeleton, text reveal, organic shimmer | Don't fit a static site. |
| Shimmer text | **Have** (19 Dec). A soft sweep crosses the offer tags. |
| Dropdown morph | **Have.** The menu grows from its button. |
| Toast, like button | Wait on a saved-plots feature. |
| Learn more hover | Could add. |
| Checkbox check draws | **Have** (19 Dec) on filter pills. |

## 16. Paywall ladder (0 to 10, Charles Liu)

For a land site the ladder is the enquiry path.

| Step | Fit |
|---|---|
| Outcome messaging | **Have.** "Your title. Your land. Your Kenya." Could sharpen per page. |
| Price anchoring | **Partly.** Prices already show the 5% Christmas discount against the January price. Per-day comparisons would be invented. |
| Social proof | **Waiting on the owner.** Needs real testimonials or numbers. |
| Objection handling | **Waiting on the owner.** An FAQ needs real answers (reservation, refund, payment plan, title timing). |
| Fitts's law, repeated CTA | **Have** on phones (WhatsApp and Call bar) and laptops (WhatsApp button). |

## 17. Taste test (timing, stagger, hover)

| Rule | Fit |
|---|---|
| Ease-out for entering and leaving | **Have** (19 Dec). The text swap now leaves on an ease-out too. |
| Don't also animate links inside a sliding panel | **Have** (19 Dec). The menu rows no longer animate on their own. |
| Hover: 2% over about 150ms | **Have** (19 Dec). Photo zooms were 3 to 5% over up to 1.2s; now 2% over 200ms. |

## 18. Twenty animation tips (video, 19 Dec)

| Tip | Fit |
|---|---|
| Press scale 0.97 | **Have** on buttons; cards 0.985. |
| Never scale from 0 | **Have.** Nothing starts below 0.95. |
| Origin-aware popovers | **Have.** The menu grows from its button. |
| Under 300ms for UI | **Have.** Longer motion is only the welcome, the reel and delight moments. |
| Don't animate keyboard actions | **Have.** Escape and Tab act at once. |
| 44px tap targets | **Have** (19 Dec). Header buttons are 44px; small links and breadcrumbs have a larger invisible hit area. |
| Hover only on hover devices | **Have.** Hover styles sit inside `(hover: hover)`. |
| Blur between icons | **Have.** The sound icons. |
| Odometer numbers | **Have.** The plot count rolls and prices pop in digit by digit. |
| Arcs, mid-air scale, tooltips, AnimatePresence | Don't fit. |

## 19. Twenty niche UI/UX details (Aidan Murphy, 19 Dec)

| Tip | Fit |
| --- | --- |
| Prefetch / pre-render the next page | **Have** (new). Speculation rules prefetch internal links on hover or tap (moderate eagerness). |
| Placeholder colour while images load (BlurHash idea) | **Have** (new). Photo frames carry a stone colour until the image arrives. BlurHash itself is not worth it on a static site. |
| Continuous (squircle) corners | **Have** (new, progressive). Used where the browser supports `corner-shape`; others keep round corners. |
| View transitions between pages | **Have.** Page change is a soft fade and rise. |
| Tabular numbers | **Have.** Prices and counts use fixed-width digits. |
| Balanced headlines | **Have.** `text-wrap: balance` on headings and card titles. |
| Hit slop (bigger invisible tap area) | **Have.** Small links and breadcrumbs have an invisible 44px area. |
| Safe-area inset for bottom bar | **Have** for the bottom bar. Top inset not handled; would need `viewport-fit=cover`. |
| Swipe-to-dismiss sheets | Not built. The details sheet has no trigger on any live page, so there is nothing to test it on. Revisit if the sheet comes back. |
| Skeleton loaders, optimistic updates, SWR | Don't fit. Static pages with no data fetching. |
| Cmd+K palette, shortcut hints | Don't fit. Buyers are on phones; the site is small. |
| Undo toasts | Don't fit. Nothing is deleted. |
| OTP autofill, predictive back, idempotency keys | Don't fit. No login, no forms that submit. The Send button already ignores a second tap. |
| Safe triangle for submenus | Don't fit. No submenus. |
| Interruptible animations | **Have.** Hover and menu motion use CSS transitions that retarget. |

## The shortlist (highest value first)

1. Total price upfront, once the owner gives the fees.
2. ~~Labels under the icon-only buttons.~~ Done 19 Dec: "Sound" and "Menu".
3. ~~Inline validation and floating labels on the enquiry forms.~~ Done 19 Dec.
4. ~~Filter reflow on the plot search.~~ Done 19 Dec.
5. ~~Price odometer on 1 January.~~ Built on the plot count instead (prices switch on load).
7. Team avatars with fan-out, once the team photos arrive.
8. Before/after drone photo with a drag divider, once there's an unmarked and a marked version of one photo.
6. ~~Menu grows out of the menu button (origin-aware).~~ Done 19 Dec.
