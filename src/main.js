/* ============================================================
   ambru.cyou - Direction A "Control Room"

   Motion is a support layer. The content layer never animates
   relative to its background. Reveals are differentiated by
   content type so the page does not read as one preset applied
   sixty times: headings uncover, copy fades, images wipe,
   numbers count.
   ============================================================ */

// Self-hosted. Google's font CDN sends visitor IPs to a third country,
// a live GDPR exposure for an EU-facing site.
import '@fontsource/fraunces/400.css'
import '@fontsource/fraunces/500.css'
import '@fontsource/sora/400.css'
import '@fontsource/sora/500.css'
import '@fontsource/sora/600.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'

import './style.css'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// Unlocks the hidden-before-reveal states in CSS. Nothing above this line can
// leave content invisible.
document.documentElement.classList.add('js')

// Motion is ON by default (same as ?motion=on): video background + GSAP stay
// active. Opt out with ?motion=off. The OS reduced-motion setting alone must
// not strip the header film on production.
const motionParam = new URLSearchParams(location.search).get('motion')
const reduced = motionParam === 'off'
if (!reduced) document.documentElement.classList.add('motion')
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

/* ---- the one value that turns every CTA live --------------- */
const BOOKING_URL = null      // paste the calendar link here
const PROPOSAL_URL = null     // paste the proposal form link here

/* ---- smooth scroll ----------------------------------------- */
let lenis = null
if (!reduced) {
  lenis = new Lenis({ duration: 1.05, easing: t => Math.min(1, 1.001 - 2 ** (-10 * t)) })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}

/* ---- hero object, loaded after first paint ----------------- */
const stage = $('#stage')
const sideStages = $$('[data-stage]')
if (stage || sideStages.length) {
  import('./scene.js')
    .then(({ mountHeroObject }) => {
      const list = $('#stage-list')
      const hint = $('#stage-hint')
      const hero = stage ? mountHeroObject(stage, {
        reduced, layered: true,
        onToggle: openState => {
          list.hidden = false
          hint?.classList.toggle('is-gone', openState)
          gsap.to(list, { autoAlpha: openState ? 1 : 0, duration: 0.5, ease: 'power2.out' })
          gsap.fromTo($$('li', list),
            { x: openState ? 26 : 0, opacity: openState ? 0 : 1 },
            { x: 0, opacity: openState ? 1 : 0, duration: 0.6, stagger: 0.07, ease: 'expo.out' })
        }
      }) : null
      if (stage && !hero) stage.classList.add('is-unsupported')

      // hovering a line lights its shell, so the list and the object are one thing
      $$('#stage-list li').forEach((li, i) => {
        li.addEventListener('pointerenter', () => hero?.highlight(i))
        li.addEventListener('pointerleave', () => hero?.highlight(-1))
      })
      // Secondary objects: wireframe, smaller, slower. 3D as a running thread
      // through the page rather than a single showpiece in the hero.
      sideStages.forEach(el => mountHeroObject(el, {
        reduced, shape: el.dataset.stage, scale: 0.82, spin: 0.6, wireOnly: true
      }))
    })
    .catch(() => stage?.classList.add('is-unsupported'))
}

/* ---- split headings into words so type can stand up in 3D ---
   Walks text nodes only, so <em> and <br> inside a heading survive. */
function splitWords (el) {
  if (el.dataset.split) return
  el.dataset.split = '1'
  const wrap = node => {
    const frag = document.createDocumentFragment()
    node.textContent.split(/(\s+)/).forEach(part => {
      if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return }
      const s = document.createElement('span')
      s.className = 'word'
      s.textContent = part
      frag.appendChild(s)
    })
    node.replaceWith(frag)
  }
  const walk = parent => [...parent.childNodes].forEach(n => {
    if (n.nodeType === 3) wrap(n)
    else if (n.nodeType === 1 && n.tagName !== 'BR') {
      if (n.tagName === 'EM') {
        const s = document.createElement('span')
        s.className = 'word'
        s.appendChild(n.cloneNode(true))
        n.replaceWith(s)
      } else walk(n)
    }
  })
  walk(el)
}

/* ---- reveals ----------------------------------------------- */
if (reduced) {
  gsap.set('[data-mask], [data-wipe] > *', { clipPath: 'none' })
  gsap.set('[data-fade]', { opacity: 1 })
} else {
  // Headings rise word by word out of the plane of the page. The rotation is
  // large enough to read as depth and short enough not to become a performance.
  $$('[data-mask]').forEach(el => {
    splitWords(el)
    const words = $$('.word', el)
    if (!words.length) return
    gsap.set(el, { clipPath: 'none' })
    // gsap.from with immediateRender:false — the resting state is visible, and
    // the words are only pushed back to animate forward once the trigger fires.
    gsap.from(words, {
      rotateX: -82, y: '0.42em', opacity: 0, transformOrigin: '50% 100%',
      duration: 1.05, ease: 'expo.out', stagger: 0.045, immediateRender: false,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    })
  })

  // Copy fades on opacity alone. Travel here would compete with the heading.
  $$('[data-fade]').forEach(el => gsap.to(el, {
    opacity: 1, duration: 0.75, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 92%', once: true }
  }))

  // Lists stagger so a run reads as a run.
  $$('.ticks, .caps, .facts, .timeline, .band__points, .strip__list').forEach(group => {
    const kids = $$('[data-fade]', group)
    if (kids.length < 2) return
    gsap.killTweensOf(kids)
    gsap.set(kids, { opacity: 0 })
    ScrollTrigger.create({
      trigger: group, start: 'top 90%', once: true,
      onEnter: () => gsap.to(kids, { opacity: 1, duration: 0.65, stagger: 0.06, ease: 'power2.out' })
    })
  })

  // Images use the same gesture as the headings, so the page has one idea.
  $$('[data-wipe]').forEach(el => gsap.to(el.children, {
    clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'expo.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true }
  }))
}

/* ---- fixed background film --------------------------------
   Scroll position drives currentTime, eased so seeking never looks
   like stepping. Seeking an mp4 is not frame-accurate, which is
   exactly why the motion in the clip is slow: at this speed the
   imprecision is invisible, and we get a genuinely scroll-linked
   background instead of a clip playing on its own clock. */
const clips = $$('.bgv__v')
if (clips.length && !reduced) {
  // Four clips across the scroll. Each is fetched only as its band approaches,
  // so the page starts on 0.31 MB rather than all four at once. They cross-fade
  // rather than cut, which is also what hides each clip's loop seam.
  let active = -1

  const load = i => {
    const v = clips[i]
    if (!v || v.src) return
    if (v.dataset.src) { v.src = v.dataset.src; v.load() }
  }

  const show = i => {
    if (i === active) return
    active = i
    clips.forEach((v, n) => {
      const on = n === i
      v.classList.toggle('is-on', on)
      if (on) { load(n); v.play().catch(() => {}) }
      else setTimeout(() => { if (!v.classList.contains('is-on')) v.pause() }, 1300)
    })
    load(i + 1)                                   // pre-fetch the next one
  }

  clips[0].play().catch(() => {})
  show(0)

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const p = max > 0 ? Math.min(0.999, Math.max(0, window.scrollY / max)) : 0
    show(Math.floor(p * clips.length))
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
} else {
  $('.bgv')?.remove()   // reduced motion keeps a still page
}

/* ---- custom cursor ---------------------------------------- */
const cursor = $('.cursor')
if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
  const pos = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 }
  window.addEventListener('pointermove', e => {
    pos.tx = e.clientX; pos.ty = e.clientY
    cursor.classList.add('is-on')
  }, { passive: true })

  gsap.ticker.add(() => {
    pos.x += (pos.tx - pos.x) * 0.18      // trails the pointer instead of sticking to it
    pos.y += (pos.ty - pos.y) * 0.18
    cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
  })

  const hot = 'a, button, summary, input'
  document.addEventListener('pointerover', e => {
    if (e.target.closest(hot)) cursor.classList.add('is-hot')
  })
  document.addEventListener('pointerout', e => {
    if (e.target.closest(hot)) cursor.classList.remove('is-hot')
  })

  /* magnetic buttons: they lean toward the pointer within range */
  $$('.btn').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect()
      gsap.to(btn, {
        x: (e.clientX - (r.left + r.width / 2)) * 0.22,
        y: (e.clientY - (r.top + r.height / 2)) * 0.32,
        duration: 0.5, ease: 'power3.out'
      })
    })
    btn.addEventListener('pointerleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)' })
    })
  })

  /* blocks tilt a degree or so - enough to feel alive, not enough to notice */
  $$('.block, .offer').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      gsap.to(card, {
        rotateY: px * 3.4, rotateX: -py * 3.4, transformPerspective: 900,
        duration: 0.6, ease: 'power3.out'
      })
    })
    card.addEventListener('pointerleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'power3.out' })
    })
  })
}

/* ---- marquee: drifts left, and scroll velocity drives it ----
   Base drift is always leftward. Scrolling down adds to it and
   scrolling up overcomes it and pushes the line back to the right,
   so the band reads as connected to your hand on the wheel. */
$$('[data-marquee] ul').forEach(ul => {
  ul.innerHTML += ul.innerHTML          // duplicate run so the wrap is seamless
  ul.style.animation = 'none'
  if (reduced) return

  let x = 0
  let vel = 0
  let last = window.scrollY

  window.addEventListener('scroll', () => {
    const now = window.scrollY
    vel += (now - last) * 0.55
    last = now
  }, { passive: true })

  gsap.ticker.add(() => {
    const half = ul.scrollWidth / 2
    if (!half) return
    vel *= 0.92                          // velocity bleeds off back to the base drift
    x -= 0.65 + vel                      // 0.65px/frame is the resting leftward crawl
    if (x <= -half) x += half            // wrap without a visible jump
    if (x > 0) x -= half
    ul.style.transform = `translate3d(${x}px,0,0)`
  })
})

/* ---- content itself tilts in 3D as it passes through --------
   Each panel enters leaning back and settles flat as it reaches the
   middle of the screen. Small numbers on purpose: at 6 degrees it
   reads as depth, at 15 it reads as a gimmick. */
if (!reduced) {
  $$('.block, .offer, .facts, .timeline, .facts--stack, .band__points > div, .steps').forEach(el => {
    el.classList.add('tilt3d')
    gsap.fromTo(el,
      { rotateX: 6.5, y: 34, z: -90 },
      { rotateX: 0, y: 0, z: 0, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'center 58%', scrub: 0.8 } })
  })

  /* spotlight: every content item now answers the cursor. Two custom properties
     per element, written straight to style so there is no layout work. */
  $$('.spot').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }, { passive: true })
  })

  /* the three steps and the corporate points lean individually rather than
     as one slab, so hovering one does not move its neighbours */
  $$('.steps li, .band__points div').forEach(item => {
    item.addEventListener('pointermove', e => {
      const r = item.getBoundingClientRect()
      gsap.to(item, {
        rotateY: ((e.clientX - r.left) / r.width - 0.5) * 2.6,
        rotateX: -((e.clientY - r.top) / r.height - 0.5) * 2.6,
        transformPerspective: 1000, duration: 0.6, ease: 'power3.out'
      })
    })
    item.addEventListener('pointerleave', () => {
      gsap.to(item, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out' })
    })
  })

  /* the rail beside the steps fills as the section is read */
  const rail = $('[data-rail]')
  if (rail) {
    gsap.fromTo(rail, { height: '0%' }, {
      height: '100%', ease: 'none',
      scrollTrigger: { trigger: rail.closest('.steps'), start: 'top 72%', end: 'bottom 62%', scrub: 0.6 }
    })
  }

  /* items inside these three sections arrive one after another, not together.
     Do not tween opacity here: these nodes also have [data-fade] and a scrubbed
     tilt on `y`, and the conflict was leaving panels stuck at 8–60% opacity
     (readable locally after a lucky scroll, washed out on production). */
  $$('#problem .grid, .steps, .band__points').forEach(group => {
    const kids = $$(':scope > .block, :scope > li, :scope > div', group)
    if (kids.length < 2) return
    gsap.from(kids, {
      y: 42, duration: 0.8, stagger: 0.11, ease: 'expo.out', immediateRender: false,
      scrollTrigger: { trigger: group, start: 'top 84%', once: true }
    })
  })
  // Hard-guarantee the problem trio stays fully opaque after any prior tween.
  gsap.set('#problem .block', { opacity: 1 })

  /* pointer depth on the images, not just the panels */
  $$('.about__fig, .band figure').forEach(fig => {
    fig.addEventListener('pointermove', e => {
      const r = fig.getBoundingClientRect()
      gsap.to(fig.querySelector('img'), {
        rotateY: ((e.clientX - r.left) / r.width - 0.5) * 7,
        rotateX: -((e.clientY - r.top) / r.height - 0.5) * 7,
        transformPerspective: 1100, duration: 0.7, ease: 'power3.out'
      })
    })
    fig.addEventListener('pointerleave', () => {
      gsap.to(fig.querySelector('img'), { rotateX: 0, rotateY: 0, duration: 1, ease: 'power3.out' })
    })
  })

  /* click anywhere: a teal ring expands from the pointer */
  window.addEventListener('pointerdown', e => {
    const ring = document.createElement('span')
    ring.className = 'ripple'
    ring.style.left = e.clientX + 'px'
    ring.style.top = e.clientY + 'px'
    document.body.appendChild(ring)
    gsap.fromTo(ring, { scale: 0, opacity: 0.85 },
      { scale: 1, opacity: 0, duration: 0.85, ease: 'expo.out', onComplete: () => ring.remove() })
  }, { passive: true })
}

/* ---- parallax on the full-bleed images --------------------- */
if (!reduced) {
  // Gentle: at scale 1.14 the parallax was re-cropping the picture on every
  // scroll and undoing the framing decisions above.
  $$('.bleed img').forEach(img => {
    gsap.fromTo(img, { yPercent: -5, scale: 1.1 }, {
      yPercent: 5, ease: 'none',
      scrollTrigger: { trigger: img.closest('.bleed'), start: 'top bottom', end: 'bottom top', scrub: 1 }
    })
  })
  $$('.fig-frame img').forEach(img => {
    gsap.fromTo(img, { yPercent: -3.5, scale: 1.06 }, {
      yPercent: 3.5, ease: 'none',
      scrollTrigger: { trigger: img.closest('figure'), start: 'top bottom', end: 'bottom top', scrub: 1 }
    })
  })
  $$('.plate__img').forEach(img => {
    gsap.fromTo(img, { yPercent: -5 }, {
      yPercent: 5, ease: 'none',
      scrollTrigger: { trigger: img.closest('.plate'), start: 'top bottom', end: 'bottom top', scrub: 1 }
    })
  })
}

/* ---- nav --------------------------------------------------- */
const nav = $('#nav')
ScrollTrigger.create({
  start: 'top -80',
  onUpdate: self => nav.classList.toggle('is-stuck', self.scroll() > 80)
})

/* ---- one teal CTA per viewport ------------------------------
   The nav button stays a ghost while the hero CTA is on screen. */
const heroCta = $('.hero .btn--teal')
const navCta = $('.nav__cta')
if (heroCta && navCta) {
  ScrollTrigger.create({
    trigger: heroCta, start: 'bottom top',
    onToggle: self => navCta.classList.toggle('is-primary', self.isActive)
  })
}

/* ---- numbers count up once --------------------------------- */
if (!reduced) {
  $$('[data-count]').forEach(el => {
    const target = parseInt(el.textContent, 10)
    if (Number.isNaN(target)) return
    const state = { v: target > 100 ? target - 18 : 0 }
    ScrollTrigger.create({
      trigger: el, start: 'top 94%', once: true,
      onEnter: () => gsap.to(state, {
        v: target, duration: 1.2, ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(state.v) }
      })
    })
  })
}

/* ---- mobile menu ------------------------------------------- */
const toggle = $('.nav__toggle')
const mobile = $('#nav-mobile')
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true'
  toggle.setAttribute('aria-expanded', String(!open))
  nav.classList.toggle('is-open', !open)
  mobile.hidden = open
})
$$('#nav-mobile a').forEach(a => a.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false')
  nav.classList.remove('is-open')
  mobile.hidden = true
}))

$$('.faq details').forEach(d => d.addEventListener('toggle', () => ScrollTrigger.refresh()))

/* ---- anchors through Lenis --------------------------------- */
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href')
  if (id === '#' || a.hasAttribute('data-book') || a.hasAttribute('data-proposal')) return
  const el = $(id)
  if (!el) return
  e.preventDefault()
  lenis ? lenis.scrollTo(el, { offset: -78 }) : el.scrollIntoView({ behavior: 'smooth' })
}))

/* ---- CTAs fail loudly, not silently ------------------------ */
function wire (selector, url, label) {
  $$(selector).forEach(el => {
    if (url) { el.href = url; el.target = '_blank'; el.rel = 'noopener'; return }
    el.addEventListener('click', e => {
      e.preventDefault()
      const cta = $('#book')
      lenis ? lenis.scrollTo(cta, { offset: -78 }) : cta.scrollIntoView({ behavior: 'smooth' })
      console.warn(`[ambru.cyou] No ${label} URL set - see BOOKING_URL / PROPOSAL_URL in src/main.js`)
    })
  })
}
wire('[data-book]', BOOKING_URL, 'booking')
wire('[data-proposal]', PROPOSAL_URL, 'proposal')

/* ---- signup (delivered by FormSubmit to the form's action email) ---- */
$('.signup')?.addEventListener('submit', async e => {
  e.preventDefault()
  const form = e.currentTarget
  const input = $('#email')
  const msg = $('.signup__msg')
  const btn = form.querySelector('button[type="submit"]')
  if (!input.checkValidity() || !input.value.includes('@')) {
    msg.textContent = 'That email does not look right.'
    input.focus()
    return
  }
  // FormSubmit's AJAX endpoint keeps the visitor on the page.
  const endpoint = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/')
  btn.disabled = true
  msg.textContent = 'Sending…'
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        email: input.value,
        _honey: form.querySelector('[name="_honey"]')?.value ?? '',
        _subject: 'New signup on ambru.cyou',
        _template: 'table',
        _captcha: 'false'
      })
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    if (String(data.success) !== 'true') throw new Error(data.message || 'rejected')
    form.reset()
    msg.textContent = 'Thanks - you are on the list.'
  } catch (err) {
    console.warn('[ambru.cyou] signup failed', err)
    msg.textContent = 'Something went wrong - please email contact@ambru.cyou instead.'
  } finally {
    btn.disabled = false
  }
})

const year = $('#year')
if (year) year.textContent = String(new Date().getFullYear())

if (import.meta.env.DEV) {
  const missing = []
  if (!BOOKING_URL) missing.push('BOOKING_URL - every "Book a call" button')
  if (!PROPOSAL_URL) missing.push('PROPOSAL_URL - "Request a proposal"')
  if (document.querySelector('.todo')) missing.push('placeholders still in the page')
  if (missing.length) {
    console.warn('%c[ambru.cyou] Launch blockers', 'color:#1FA6A0;font-weight:600')
    missing.forEach(m => console.warn('  - ' + m))
  }
}
