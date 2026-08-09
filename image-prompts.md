# Image Pack — ambru.cyou

> Source of truth: `brand-kit.md` (v1.1).
> **Status: the image set is delivered and locked.** Five masters exist in this folder.
> This document is now the asset map, the crop and delivery spec, and the rules for anything generated later.

---

## 0. What changed, and why

The first version of this file was a generation brief. The images now exist, so it has been rewritten as documentation of what shipped.

Two things were decided during review and are now brand law:

**1. Teal stays.** The turquoise architectural accent in the photography is deliberate and approved. Sampled from the delivered files, it is `#0FA79B` (wall block, hero) and `#2BC4AF` (glow line, banner). The brand kit palette was updated to match the photography exactly, rather than the photography being regraded to match a palette.

**2. Amber and teal have separate jobs.**

| Colour | Job | Where it may appear |
|---|---|---|
| **Signal Teal `#0FA79B`** | Environment | Photography, lit architectural detail, data visuals, credential badges |
| **Amber Signal `#F5A623`** | Interaction | Buttons, links, focus rings, the logo dot — **and nothing else** |

There is **no amber in any photograph.** That is not an oversight, it is the mechanism: because the imagery is entirely cool, every amber pixel on the page is unambiguously something you can click. A visitor learns that in about three seconds and never unlearns it. This is a stronger conversion system than the original "amber everywhere" plan.

**One-line rule:** *Cool photography, dark interface, warm buttons.*

---

## 1. The five masters

All files are in this folder. Do not rename them — `video-prompts.md` and the build spec reference these exact names.

### 1.1 `brand-hero-reference.png` — 3561×2000 (16:9)

**Shows:** Portrait, standing, three-quarter to camera. Large soft window light from the left, deep navy wall filling the right of frame, small Signal Teal architectural block low right. Dark suit over dark shirt. Subject positioned left of centre.

**Placement:** Hero (Section 2), About page, LinkedIn header, speaker one-sheet.

**Layout consequence — important.** The negative space in this frame is on the **right**, not the left. The hero layout must therefore be **portrait left, copy right** — the reverse of the original wireframe. Do not flip the image to "fix" this: mirroring a portrait is immediately visible in a face and reads as a mistake. Build the hero around the photograph.

**Overlay zone:** the right 35–40% of frame is clean deep navy and holds Bone `#F6F4F0` type at AA without a scrim. Keep the H1 clear of the teal block in the lower right.

**Alt text:** `Ambru Cosmin Claudiu, marketing and AI specialist, standing in a meeting room in Timișoara.`

---

### 1.2 `brand-banner-reference.png` — 4080×2295 (16:9)

**Shows:** A dark room at dusk. A large wall-mounted glass panel, softly lit, with a teal glow line along its lower edge. Pale desk surface across the lower third, a closed laptop, a window to the right. The darkest asset in the set — 28% mean luminance.

**Placement:** Final CTA band (Section 13), page headers for About and Insights, background plate for the CSS ambient motion (see `video-prompts.md`), email header.

**Why it matters:** this is the only master dark enough to carry a full-width headline plus an amber button with a light scrim. It does the job the background video was supposed to do.

**Overlay zone:** the right third (beyond the panel) and the upper band. Apply a left-to-right Ink scrim when overlaying copy across the panel.

**Alt text:** `A quiet meeting room at dusk with a lit wall panel and an empty desk.`

---

### 1.3 `brand-workspace-reference.png` — 4080×2295 (16:9)

**Shows:** Two people in conversation across a light wood table, daylight from a window right, wall board behind, deep navy wall. Calm, attentive, mid-conversation.

**Placement:** Strategy 1-1 and The Founder's Edge offer cards, "How it works" (Section 6), coaching pages.

**Note:** this reads as a coaching or advisory conversation, which is exactly what Strategy 1-1 is. Use it there, not for corporate training.

**Overlay zone:** limited. This is a bright, busy frame — treat it as an inline image inside a card or a section, not as a full-bleed background with text on top. If it must go full-bleed, a 45–55% Ink scrim is required.

**Alt text:** `A one-to-one marketing strategy session across a meeting table.`

---

### 1.4 `brand-secondary-reference.png` — 4608×3456 (4:3)

**Shows:** Presenting to a seated group of three in a meeting room, whiteboard behind, daylight, laptops on the table.

**Placement:** Corporate band (Section 11), AI Ops for Teams offer card.

**Two rules attached to this file, and they are not optional:**

1. **Never caption it as a specific event.** It may carry a generic label — "Corporate training", "AI Ops for Teams" — but never "Workshop at [company]", never a date, never a client name, never a participant count. As atmosphere it is fine; as documentary evidence it is not, and a corporate buyer who asks "where was this?" must not catch the site out.
2. **Replace it the first chance you get.** You genuinely deliver trainings and have lectured at the West University of Timișoara since 2018. One real photograph from one real session outranks this frame completely for the corporate offer — the brand kit already says workshop imagery sells that offer more than any copy. Ask someone to take three photos at the next session; that is a ten-minute job that upgrades the most commercially important image on the site.

**Overlay zone:** none. Use inline, never with text on top.

**Alt text:** `Delivering an AI adoption training session to a small team.`

---

### 1.5 `brand-material-reference.png` — 2880×2880 (1:1)

**Shows:** Bright overhead flat-lay on a pale surface: black hardcover notebook, matte pen, frosted glass block, a sheet with a printed process diagram, a brushed metal bar, a small teal disc. 61% mean luminance — the only light asset in the set.

**Placement:** Paper-background sections, Insights article headers and cards, card thumbnails, the corporate band if it is built light, email and social.

**Why it earns its place:** the site needs light sections for long-form reading, and this is the only asset that can sit in one. Its restraint and its single teal dot make it read as part of the same system despite the inverted tonality.

**Overlay zone:** none — it is a light image and Bone type fails on it. Use it as a bounded image, or overlay **Ink `#0E1116`** type on the pale upper-left area only.

**Alt text:** `A notebook, pen and a printed process map on a work surface.`

---

## 2. Crop and delivery spec

Generate crops from the masters — do not re-generate images.

| Master | Master ratio | Crops needed | For |
|---|---|---|---|
| hero | 16:9 | 4:5, 1:1 | Mobile hero, social avatar |
| banner | 16:9 | 21:9, 3:1 | Full-width band, email header |
| workspace | 16:9 | 3:2, 4:5 | Card, mobile |
| secondary | 4:3 | 16:9, 1:1 | Band, card thumbnail |
| material | 1:1 | 3:2, 21:9 | Article header, divider strip |

**When cropping the hero to 4:5 for mobile:** keep the subject and sacrifice the window, not the navy wall — the wall is where the mobile headline goes.

### Delivery — done

The web derivatives are generated and sitting in this folder. **34 files, 0.91 MB total**, replacing 46 MB of PNG. WebP at quality 82, AVIF at CRF 32, Lanczos downscale, verified free of banding on the navy gradients.

| Asset | Widths | AVIF | WebP |
|---|---|---|---|
| `brand-hero-reference` | 768 / 1280 / 1920 / 2560 | 4–14 KB | 10–50 KB |
| `brand-banner-reference` | 768 / 1280 / 1920 / 2560 | 6–27 KB | 14–95 KB |
| `brand-workspace-reference` | 640 / 1280 / 1920 | 7–31 KB | 17–87 KB |
| `brand-secondary-reference` | 640 / 1280 / 1920 | 7–22 KB | 17–68 KB |
| `brand-material-reference` | 400 / 800 / 1440 | 4–20 KB | 10–83 KB |

Naming pattern: `<asset>-<width>.<ext>`, e.g. `brand-hero-reference-1920.webp`.

Every file is far inside budget — the hero at 1920 is **35 KB WebP / 10 KB AVIF** against a 250 KB target. LCP under 2.0s is no longer a constraint worth thinking about.

**Ready-to-paste hero markup** (AVIF first, WebP fallback, PNG never served):

```html
<picture>
  <source type="image/avif"
          srcset="brand-hero-reference-768.avif   768w,
                  brand-hero-reference-1280.avif 1280w,
                  brand-hero-reference-1920.avif 1920w,
                  brand-hero-reference-2560.avif 2560w"
          sizes="(max-width: 768px) 100vw, 60vw">
  <source type="image/webp"
          srcset="brand-hero-reference-768.webp   768w,
                  brand-hero-reference-1280.webp 1280w,
                  brand-hero-reference-1920.webp 1920w,
                  brand-hero-reference-2560.webp 2560w"
          sizes="(max-width: 768px) 100vw, 60vw">
  <img src="brand-hero-reference-1280.webp"
       alt="Ambru Cosmin Claudiu, marketing and AI specialist, standing in a meeting room in Timișoara."
       width="3561" height="2000"
       loading="eager" fetchpriority="high" decoding="async">
</picture>
```

Repeat the pattern for the other four, changing only the asset name, widths, `sizes`, and the intrinsic `width`/`height`.

**Remaining delivery rules**

- Keep `width` and `height` at the **master's** intrinsic dimensions on every `<img>` — that is what makes CLS zero, regardless of which srcset candidate loads.
- The hero is the LCP element: `loading="eager"` + `fetchpriority="high"`. Everything else: `loading="lazy"`.
- Alt text as drafted above, verbatim. Required by the brand kit for accessibility and AIO.
- The PNG masters stay in this folder as the archive and are never referenced by the site.
- If crops are ever needed (mobile 4:5 hero, 21:9 banner), cut them from the PNG masters and re-run the same conversion — never upscale a derivative.

---

## 3. If more images are ever generated

The delivered set was produced across nine attempts, and every attempt drifted the same way: cool turquoise dominant, amber absent, tech clichés inserted. Measured, the images came back at 0–2% amber and 0.2–37% teal against a target of 1–5% amber and under 1% teal. That drift is now absorbed into the brand rather than fought — but if you generate anything new, it must match the five masters, and these three changes are what make a prompt hold.

**1. Palette in the first sentence.** Generators weight the opening of a prompt far more heavily than the middle. Lead with it:

```
Cool architectural photography, deep navy #1E2C38 walls, soft diffused daylight, warm off-white #F6F4F0 surfaces, one single turquoise #0FA79B architectural accent, no orange, no amber, no warm light.
```

**2. Name the clichés in the negative field.** Generic negatives did not stop them; specific ones do.

```
glowing node network, connected dots graphic, constellation graphic, animated world map, server rack, blinking LEDs, circuit board, holographic panel, floating UI, data visualisation overlay, neon glow, purple blue AI glow, text, letters, numbers, watermark, logo, brand mark, readable screen text, whiteboard covered in diagrams, stock business handshake, bright flat even lighting with no shadow side
```

**3. Delete the words that summon the clichés.** "Data", "dashboard", "AI", "network", "screen glow", "boards" pull the model straight toward glowing node graphs. Describe the physical room instead: *a lit glass panel*, *a pale desk*, *a painted navy wall*.

**Then verify with numbers, not impressions.** For any new image, measure the share of teal pixels and mean luminance and compare against the masters: teal 0.2–37%, luminance 28–61%, amber under 1%. An image outside that envelope will visibly not belong, however good it looks alone.

---

## 4. QA checklist for any new image

- [ ] Grade matches the five masters — cool, navy-dominant, soft daylight.
- [ ] **Zero amber.** Amber belongs to buttons only.
- [ ] Teal is a lit architectural surface, not a glowing graphic.
- [ ] No node networks, world maps, server racks, circuit patterns, holograms.
- [ ] No legible text anywhere — check at 200%.
- [ ] No logos or recognisable branded hardware.
- [ ] Any face is the real person. No synthetic strangers presented as clients, students or colleagues.
- [ ] Nothing is captioned as a specific real event that was not photographed.
- [ ] Hands anatomically correct where visible.
- [ ] A clear light side and a clear shadow side — never flat.
- [ ] Overlay zone, if the image needs one, is genuinely clear and passes AA for Bone type.
- [ ] Sits beside the five masters on one screen without visible drift.

---

*End of image pack. The five masters are delivered. `brand-secondary-reference.png` should be replaced with real workshop photography when it exists.*
