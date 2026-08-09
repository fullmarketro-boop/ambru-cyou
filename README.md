# ambru.cyou

Landing page for **Ambru Cosmin Claudiu** — marketing specialist, accredited trainer and coach.

Built from `brand-kit.md` (v1.1), `landing-copy.md`, `image-prompts.md` and `video-prompts.md`. Those four documents are the source of truth; this codebase implements them and should not diverge from them.

---

## Run it

```bash
npm install
```

```bash
npm run dev
```

Opens on **http://localhost:5173**.

```bash
npm run build
```

Outputs to `dist/`. Preview the production build with:

```bash
npm run preview
```

Requires Node 18+. Built and verified on Node 24.16.0, npm 11.13.0.

---

## Before this can go live

Three things are missing, and they are facts rather than code. The build surfaces all of them in the dev console on every load.

| # | What | Where to change it |
|---|---|---|
| 1 | **Booking calendar link** | `BOOKING_URL` at the top of `src/main.js` |
| 2 | **Proposal form link** | `PROPOSAL_URL` at the top of `src/main.js` |
| 3 | **Email address + LinkedIn URL** | `index.html`, footer — search for `class="todo"` |

Until `BOOKING_URL` is set, every **Book a call** button scrolls to the final CTA and logs a warning instead of linking nowhere silently. Set one constant and all seven CTAs on the page go live at once.

Also unresolved, marked inline with `⟦…⟧` in `landing-copy.md`:

- Whether corporate training includes follow-up sessions, and at what interval (FAQ)
- Pricing, or "from" pricing, for the four offers
- Client results — one hard number, one sentence, attribution, ×3
- Company legal details for the footer and legal pages

The email signup form validates on the front end but has no backend. Wire it to your provider in the `.signup` submit handler in `src/main.js`.

---

## Structure

```
index.html          all markup and JSON-LD schema
src/main.js         motion, nav, CTAs, form
src/style.css       brand tokens and all styling
public/             34 optimised images (webp + avif, 3–4 widths each)
*.png               image masters — archive only, never served
*.md                brand documents
```

Flat by design. `src/` and `public/` are the two folders Vite requires.

---

## How it is built

**Stack:** Vite · vanilla JS ES modules · GSAP + ScrollTrigger · Lenis · CSS custom properties.

**Direction: editorial-technical.** A field guide, not a landing page. The page commits to it rather than hedging: an exposed seven-column grid running behind the content, hanging `§ 01` section indices, hairline rules instead of card boxes, square corners, and a serif display face. There are no rounded cards, no pill tags and no chevron circles anywhere — those are the vocabulary that makes a site read as templated.

**Typography: Instrument Serif · Archivo · JetBrains Mono.** Serif for statements, grotesque for text, mono for every number and label. Deliberately **not** Inter, Roboto or Space Grotesk — the first two are the default of every template on the internet, and the third has become the default of AI-built sites specifically. The scale is eight tokens and every rule in the stylesheet uses one; there are no loose pixel values.

**Fonts are self-hosted** via `@fontsource` rather than loaded from Google's CDN. The CDN sends visitor IP addresses to a third country, which is a live GDPR problem for an EU-facing site. Bundling them costs about 40 KB and removes the issue.

**Motion is differentiated by content type.** One fade-up applied to everything is the tell of a template, so each kind of element gets the treatment that suits it: headings are uncovered baseline-up with a mask wipe; rules draw in from the left, arriving just before the copy they introduce; body text fades on opacity alone with no travel, so it never competes with the heading; images use the same wipe gesture as the headings, so the page has one idea about how things arrive; numbers count up once; the nav changes state without moving.

**Mobile is designed, not shrunk.** Different decisions, not a squeezed desktop: the exposed grid is removed entirely, section indices drop from the margin to an inline caption, the hero photograph becomes a bleed band the headline climbs over by 14px, hanging numbers move inline ahead of their titles, the capability list turns from an editorial run-on line into a ruled two-column index, and the FAQ rules break the container to run edge to edge.

**No background video.** Four generated clips were tested and rejected — none could loop (7–28% difference between first and last frame), all moved the camera under the overlay text, and one weighed more than the rest of the page combined. Ambient motion is produced in CSS instead: a 40s scale drift on the still, a 19s teal glow, and a scrim. The two cycle lengths are coprime so they never resynchronise into a perceptible rhythm. Full reasoning in `video-prompts.md`.

**Colour discipline.** Amber `#F5A623` is used for interaction and nothing else — buttons, links, focus rings, the logo dot. Teal `#0FA79B` is the environment colour and never appears on a control. Because the photography is entirely cool, every amber pixel on the page is something you can click.

**One amber CTA per viewport.** The nav button stays a ghost while the hero's amber CTA is on screen and only becomes amber once that CTA scrolls away — handled by a ScrollTrigger in `src/main.js`. Two amber buttons in one viewport halve the value of both.

---

## Verified

Measured in the browser, not assumed.

- Production build compiles clean, no console errors
- All 5 images load across breakpoints; AVIF with WebP fallback via `<picture>`
- Zero horizontal overflow at 375px, 800px and 1440px; nothing wider than the viewport
- All tap targets ≥ 44px on mobile
- **Type scale is exactly 8 sizes** — no loose values anywhere in the stylesheet
- Every reveal fires; **0 elements left stuck** hidden after a full-page scroll
- Contrast: Bone on Ink **17.2:1**, Ink on Amber **9.3:1**, Ash body on Ink **7.5:1**, light-band body on Paper **7.1:1**, light-band caption **6.6:1** — all past WCAG AA
- Explicit `width`/`height` plus `height:auto` on every image, so CLS is 0 and nothing renders at its intrinsic pixel height
- `prefers-reduced-motion` stops all motion; the design still reads correctly
- Mobile menu opens, closes and reports `aria-expanded` correctly

**Bundle:** 48.2 KB app JS (19.9 KB gzip) + 90.4 KB motion vendor (33.4 KB gzip) + 28.7 KB CSS (6.0 KB gzip). Hero image is 35 KB WebP / 10 KB AVIF at 1920px.

---

## Two notes on the assets

`brand-secondary-reference.png` (the training room) may carry a generic label such as "Corporate training", but must **never** be captioned with a specific event, date, client name or participant count. Replace it with real workshop photography when you have it — it is the most commercially important image on the page and the easiest to upgrade.

The `.png` files are 6–14 MB archive masters. Always serve the `public/` derivatives.

---

## Deployment

`npm run build` produces a fully static `dist/`. Any static host works — Netlify, Vercel, Cloudflare Pages, or plain nginx. No server runtime, no environment variables, no database.

Before deploying: add the privacy policy, cookie policy and terms pages the footer links to. The brand kit lists these as non-negotiable for the EU market.
