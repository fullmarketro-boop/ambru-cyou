# 04-website-build-rules.md

# Product landing website rules

Before doing anything, read:

1. brand-kit.md
2. landing-copy.md — finished page copy, to be used verbatim
3. image-prompts.md if present
4. video-prompts.md if present — despite the name, this is the CSS motion spec

Also check whether these files exist in the current working folder:

- brand-hero-reference.png
- brand-material-reference.png
- brand-workspace-reference.png
- brand-secondary-reference.png
- brand-banner-reference.png
- the web derivatives of the above: `<asset>-<width>.webp` and `<asset>-<width>.avif`

Use the brand kit as the single source of truth for:
- brand name
- product or service name
- slogan
- brand positioning
- target audience
- website goal
- visual mood
- color palette
- typography direction
- content direction

The site must follow the brand kit exactly.
If the brand kit defines a dark, cinematic, minimal, premium direction, follow it.
If it defines another direction, follow that instead.

## Stack

Use:
- Vite
- Vanilla JavaScript ES modules, unless explicitly requested otherwise
- GSAP + ScrollTrigger
- Lenis for smooth scroll
- CSS variables for brand tokens

## Build philosophy

- Build a motion-driven landing page, not a generic static page.
- Preserve readability at all times.
- Use motion as a support layer, not as decoration without purpose.
- Start from structure and content, then add motion and polish.
- Keep the implementation elegant and maintainable.

## Media usage

**This project ships with no background video. Do not add one.**

Any `brand-scroll-background*.mp4` still present in the folder is **superseded and must be ignored.** Those clips were generated, measured and rejected: first-to-last-frame differences of 7–28% meant none of them could loop, the camera moved in all of them so overlaid type appeared to slide, and one weighed more than the entire rest of the page. Scroll-scrubbing an `.mp4` by setting `currentTime` is also not frame-accurate on Safari or mid-range Android, so "smooth seeking" is not achievable in the first place.

Instead:

- Use `brand-banner-reference` as the main full-screen fixed background layer.
- Make the content scroll over it.
- Produce ambient motion **in CSS over the still**, exactly as specified in `video-prompts.md`: a slow scale drift on the image, a slow teal radial glow, and a scroll-linked scrim. Cycle lengths must stay coprime so no rhythm becomes perceptible.
- The content layer never animates relative to its background.
- Add tint, overlays or gradients where needed for readability.

If a scroll-driven frame sequence is genuinely wanted on one section, use a preloaded WebP/AVIF image sequence drawn to a `<canvas>` — never `currentTime` seeking on a video element. Budget it honestly and use it on at most one section.

## Reference images

Use:
- brand-hero-reference.png as the main hero composition and visual identity reference. **Its negative space is on the right, so the hero is portrait left / copy right.** Never mirror it.
- brand-banner-reference.png as the primary dark background plate — full-screen fixed layer, final CTA band, page headers
- brand-material-reference.png as the materials, finishes, and surface detail reference, and as the only light-section asset
- brand-workspace-reference.png as the coaching and 1-1 environment reference
- brand-secondary-reference.png as the corporate training environment reference. Never caption it with a specific event, date or client name.

**Always serve the `.webp` / `.avif` derivatives via `<picture>` and `srcset`. Never reference the `.png` masters — they are 6–14 MB archive files.**

## Suggested sections

Use the brand kit section list first.
If the brand kit does not define a custom structure, build:

1. Hero
2. Intro / Impact Statement
3. Product or Service Showcase
4. Key Features
5. Design / Materials
6. Audience / Use Cases
7. Specs / Performance or Proof
8. CTA / Pre-order / Contact
9. Footer

## Design rules

- Derive all color tokens from the brand kit
- Derive typography from the brand kit
- Keep layouts spacious, premium, and readable
- Use glass panels or cards only where they improve readability and hierarchy
- Avoid clutter
- Avoid unnecessary UI noise
- Keep the accent color controlled and intentional
- Make the site responsive
- Maintain strong contrast over media backgrounds

## Motion rules

- Motion must feel elegant, slow, and controlled
- Ambient background motion is CSS over stills — drift, glow, scrim. See video-prompts.md
- The content layer never animates relative to its background
- At most three moving background plates on the whole page; leave the rest flat on purpose
- Use pinned sections sparingly
- Add subtle text reveals, card transitions, and parallax only where they improve the story
- Do not over-animate
- Keep the experience premium and deliberate

## Layer logic

Maintain this general relationship:
- background media layer
- readability overlay layer
- optional subtle motion accent layer
- content layer
- optional cursor layer

The content must always remain visually dominant over decorative motion layers.

## Mobile behavior

- The CSS motion system needs no mobile fallback — it is already cheap. Optionally drop the glow layer under 768px to save a compositor layer on low-end devices
- Reduce or remove pinned sections on smaller screens when necessary
- Convert complex galleries to simpler stacked layouts on mobile
- Prioritize performance, readability, and touch usability
- Convert the hero to a stacked layout on mobile: portrait first, then copy, with the CTA above the fold

## Content rules

- **All website copy comes from `landing-copy.md`, used verbatim.** Do not rewrite, shorten or "improve" it
- Placeholders in that file are marked `⟦LIKE THIS⟧`. Leave them visible in the build rather than inventing a value — they are facts the client still owes
- Do not invent testimonials, client names, metrics or results under any circumstances
- Do not invent random messaging unrelated to the established identity
- Do not bake text into images or video
- Text must be rendered in HTML/CSS
- CTA strategy must match the website goal from the brand kit

## Deliverables

Create everything needed to run the site locally.
Include a README with setup and preview instructions.
Verify that the project runs correctly.
Do not generate new media.
Use the provided brand kit and supplied media assets only.
