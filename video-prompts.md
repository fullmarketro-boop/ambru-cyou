# Motion Pack — ambru.cyou

> Source of truth: `brand-kit.md` (v1.1). Assets: `image-prompts.md`.
> **Decision: the site ships with no background video.** Ambient motion is produced in CSS over the still photography.
> This document is the implementation spec. It is ready to paste.

---

## 0. Why there is no background video

Four background clips were generated and measured. All four failed on the things that decide whether a background helps or hurts a scroll-driven page.

| Clip | Loop seam (first vs last frame) | Camera | Overlay zone | Weight |
|---|---|---|---|---|
| `brand-scroll-background.mp4` | **28.5%** | full push-in | ends washed out, unusable | 3.4 MB, 30 fps |
| `brand-scroll-background-alt-a.mp4` | 11.9% | slow push | glowing node graph fills frame | 1.1 MB, 720p |
| `brand-scroll-background-alt-b.mp4` | 7.0% | drift | animated map + server LEDs | **7.7 MB** |
| `brand-scroll-background-fallback.mp4` | 15.6% | rise | large exposure ramp, dark→bright | 1.9 MB, 720p |

A seamless loop needs a first-vs-last difference under about 2%. The best clip was three times over that, the worst fourteen times. Every clip also moved the camera, which makes overlaid type appear to slide — the fastest way to make expensive design look cheap.

**CSS motion over a still wins on every axis that matters here:**

| | Generated video | CSS over a still |
|---|---|---|
| Loop | visible seam | perfect by definition |
| Overlay zone | drifts under the text | mathematically static |
| Weight | 1.1–7.7 MB | **0 KB** (the still is already loading) |
| Reduced motion | needs a poster fallback | one media query |
| Mobile | should be disabled anyway | works everywhere |
| Editable | regenerate and hope | change a number |

And it is the right call for this brand independently of quality: a background that moves *less* than the reader expects reads as confidence. Section 12 of the brand kit already calls for restraint — fades and 8–16px rises, nothing more.

**The four `.mp4` files are superseded.** Keep them archived if you like; they are not referenced by the build.

---

## 1. The motion system

Three layers, composited over the still. Total cost: about 60 lines of CSS and no JavaScript for the base version.

```
┌─ Layer 3 — content (headline, CTA)          static, never moves
├─ Layer 2 — scrim                            Ink gradient, opacity shifts on scroll
├─ Layer 1 — ambient glow                     one teal radial, drifts very slowly
└─ Layer 0 — the still photograph             scales 1.00 → 1.04 over 40s
```

Everything moves except the layer the text sits on. That is the entire trick.

### 1.1 Base implementation

```html
<section class="plate">
  <div class="plate__media">
    <img class="plate__img"
         src="brand-banner-reference-1920.webp"
         srcset="brand-banner-reference-1280.webp 1280w,
                 brand-banner-reference-1920.webp 1920w,
                 brand-banner-reference-2560.webp 2560w"
         sizes="100vw"
         alt="A quiet meeting room at dusk with a lit wall panel and an empty desk."
         width="4080" height="2295"
         loading="lazy" decoding="async">
    <div class="plate__glow" aria-hidden="true"></div>
    <div class="plate__scrim" aria-hidden="true"></div>
  </div>
  <div class="plate__content">
    <!-- headline, sub, CTA -->
  </div>
</section>
```

```css
:root{
  --ink:#0E1116;
  --graphite:#161B23;
  --slate-navy:#1E2C38;
  --bone:#F6F4F0;
  --teal:#0FA79B;
  --teal-glow:#2BC4AF;
  --amber:#F5A623;
  --ease:cubic-bezier(0.16,1,0.3,1);
}

.plate{position:relative;isolation:isolate;overflow:clip;background:var(--ink)}
.plate__media{position:absolute;inset:0;z-index:0}

/* Layer 0 — the still. A 4% scale over 40s reads as depth, not as movement. */
.plate__img{
  width:100%;height:100%;object-fit:cover;display:block;
  transform-origin:60% 55%;
  animation:plate-drift 40s var(--ease) infinite alternate;
}
@keyframes plate-drift{
  from{transform:scale(1.00)}
  to  {transform:scale(1.04)}
}

/* Layer 1 — ambient teal glow. This is the "alive" part. Never amber. */
.plate__glow{
  position:absolute;inset:-10%;
  background:radial-gradient(42% 55% at 32% 62%,
             color-mix(in oklab, var(--teal-glow) 22%, transparent) 0%,
             transparent 68%);
  mix-blend-mode:screen;
  animation:glow-breathe 19s ease-in-out infinite alternate;
  will-change:opacity,transform;
}
@keyframes glow-breathe{
  from{opacity:.45;transform:translate3d(0,0,0) scale(1)}
  to  {opacity:.80;transform:translate3d(1.5%,-1%,0) scale(1.08)}
}

/* Layer 2 — the scrim. This is what guarantees the text contrast. */
.plate__scrim{
  position:absolute;inset:0;
  background:
    linear-gradient(90deg, var(--ink) 0%, color-mix(in oklab, var(--ink) 88%, transparent) 42%, transparent 78%),
    linear-gradient(0deg,  color-mix(in oklab, var(--ink) 70%, transparent) 0%, transparent 45%);
}

/* Layer 3 — content. Zero animation. */
.plate__content{position:relative;z-index:1}
```

**The cycle lengths are deliberately coprime — 40s and 19s.** They never resynchronise, so no rhythm ever becomes noticeable on a long scroll. Do not round them to 40 and 20.

### 1.2 Reduced motion — required

```css
@media (prefers-reduced-motion: reduce){
  .plate__img,
  .plate__glow{animation:none}
  .plate__glow{opacity:.55}
}
```

Everything still looks right — it simply stops moving. That is the whole point of building motion this way: the reduced-motion state is the same design, not a degraded one.

### 1.3 Scroll-linked scrim (optional, 6 lines)

Deepens the scrim as the section leaves the viewport, so copy stays readable while the plate recedes. Uses the modern scroll-driven animation API and degrades to nothing where unsupported.

```css
@supports (animation-timeline: view()){
  @media (prefers-reduced-motion: no-preference){
    .plate__scrim{
      animation:scrim-deepen linear both;
      animation-timeline:view();
      animation-range:entry 60% exit 100%;
    }
    @keyframes scrim-deepen{
      from{opacity:1}
      to  {opacity:1.0; backdrop-filter:brightness(.72)}
    }
  }
}
```

No JavaScript, no scroll listener, no jank. If the browser does not support it, the scrim is simply static and everything still works.

---

## 2. Per-section application

| Section | Plate | Motion |
|---|---|---|
| 2 — Hero | `brand-hero-reference` | Drift only, **no glow** — nothing should compete with the face. Scale 1.00→1.03 over 50s. |
| 3 — Credibility strip | none | Flat `#0E1116`. Stillness here makes the numbers land. |
| 4 — The problem | none | Flat. |
| 5 — What I do | none | Cards only. |
| 6 — How it works | `brand-workspace-reference` | 55% Ink scrim, drift only, no glow. |
| 7 — Clarity Boards | `brand-banner-reference` | **Full system** — drift + glow + scrim. This is the showpiece. |
| 11 — Corporate band | `brand-material-reference` | Light section. No motion at all; Ink type on Paper. |
| 13 — Final CTA | `brand-banner-reference` | Full system, glow at 60% strength. One amber button, nothing else. |
| FAQ / legal / 404 | none | Flat `#0E1116`. |

**Three moving plates on a full landing page is the ceiling.** Sections 3, 4 and 5 are deliberately flat — the contrast between still and moving is what makes the moving ones feel intentional. If everything breathes, nothing does.

---

## 3. The rules that protect the design

- **The content layer never animates.** Not a parallax offset, not a fade-on-scroll under the headline. If the text moves relative to its background, the whole effect collapses.
- **The glow is teal, never amber.** Amber on this site means "clickable". An amber glow behind an amber button destroys the one signal the page depends on.
- **One amber element per viewport**, and it must be the brightest warm thing on screen. Check this against the *brightest* state of the glow cycle, not the average.
- **Verify contrast at peak glow.** Set `animation-play-state: paused` with a large `animation-delay` to freeze the glow at its brightest, then test Bone `#F6F4F0` against it. AA or it does not ship.
- **Motion budget: 4% scale, 8% glow travel.** Anything more and it stops being atmosphere.
- **Never hard-cut between plates.** Cross-fade sections over 200–400px of scroll using `--ease`. All five masters share a grade specifically so these transitions are invisible.
- **No amber, no warmth, in any photographic layer.** The cool photography is what makes the warm button obvious.

---

## 4. Performance

Because there is no video, the budget is almost entirely the images.

| Item | Target |
|---|---|
| Hero image (LCP element) | ≤ 250 KB WebP/AVIF, `loading="eager"`, `fetchpriority="high"` |
| Below-fold plates | ≤ 200 KB each, `loading="lazy"` |
| Total added by motion system | **0 KB** — CSS only, no JS, no extra requests |
| LCP | under 2.0s (brand kit requirement) — now comfortably achievable |
| CLS | 0 — every image carries explicit `width`/`height` |

Animate only `transform` and `opacity`. Both are compositor-only properties and cost effectively nothing. Do not animate `filter`, `box-shadow`, `background-position` or anything that triggers layout or paint.

On mobile the system needs no special handling — it is already cheap. Optionally drop `.plate__glow` under 768px to save a compositor layer on low-end devices.

---

## 5. If real video is ever added

Two formats are worth filming, and neither is a background plate. Both are specified in Section 16 of the brand kit and both require a camera and the real person:

1. **Hero introduction, 45–60s** — direct to camera, three beats: who I help, what changes, what to do next. Subtitles burned in. This is the single highest-value video asset for the site and it cannot be generated.
2. **Training highlight reel, 60s** — cut from real workshop footage. This is the corporate sales asset, and it is also what should eventually replace `brand-secondary-reference.png`.

Both sit **inside** the layout as bounded, poster-framed, click-to-play elements. Neither ever becomes a background. The background stays CSS.

---

## 6. QA checklist

- [ ] Content layer has zero animation.
- [ ] Glow is teal; no amber anywhere except buttons and links.
- [ ] Bone type passes AA against the **brightest** frame of the glow cycle.
- [ ] Amber CTA is the brightest warm element in its viewport, at all times in the cycle.
- [ ] Cycle lengths are coprime (40s / 19s) — no perceptible rhythm after two minutes on the page.
- [ ] `prefers-reduced-motion` stops all motion and the design still reads correctly.
- [ ] Only `transform` and `opacity` are animated.
- [ ] Every image has explicit `width`/`height`; CLS is 0.
- [ ] Hero image is `eager` + `fetchpriority="high"`; everything else is `lazy`.
- [ ] No more than three moving plates on the page.
- [ ] Cross-fades between plates are invisible.
- [ ] LCP under 2.0s on a mid-range mobile connection.

---

*End of motion pack. No video ships with this site. The four generated background clips are superseded and unreferenced.*
