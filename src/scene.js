/* ============================================================
   Hero object - "Control Room"

   One precise polyhedron: matte dark faces, fine teal edges,
   a single key light and a teal rim. It rotates with scroll
   position rather than on its own clock, so the visitor is
   driving it. That is the whole idea of the direction - calm,
   precise, under control.

   Deliberately no transmission/refraction material: a frosted
   glass shader needs a second render target every frame and
   costs roughly ten times this for the same read.
   ============================================================ */

import {
  Scene, PerspectiveCamera, WebGLRenderer, Group,
  IcosahedronGeometry, OctahedronGeometry, TorusGeometry,
  EdgesGeometry, LineSegments, LineBasicMaterial,
  Mesh, MeshStandardMaterial, DirectionalLight, PointLight, AmbientLight,
  Color, MathUtils
} from 'three'

const SHAPES = {
  icosa: () => new IcosahedronGeometry(1.72, 0),
  octa:  () => new OctahedronGeometry(1.85, 0),
  torus: () => new TorusGeometry(1.28, 0.44, 8, 22)
}

/* Runs the layered hero object: idle drift, pointer lean, scroll rotation,
   and a click that pulls the four shells apart to expose what they stand for. */
function runLayered ({ renderer, scene, camera, container, group, shells, core, scale, spin, onToggle }) {
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container
    if (!w || !h) return
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  let target = 0, current = 0
  const readScroll = () => {
    const max = document.body.scrollHeight - window.innerHeight
    target = max > 0 ? window.scrollY / max : 0
  }
  readScroll()
  window.addEventListener('scroll', readScroll, { passive: true })

  const pointer = { x: 0, y: 0, ex: 0, ey: 0 }
  window.addEventListener('pointermove', e => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1
  }, { passive: true })

  let open = 0          // eased 0..1
  let wantOpen = 0
  let hovered = -1

  const toggle = () => {
    wantOpen = wantOpen ? 0 : 1
    onToggle?.(!!wantOpen)
  }
  container.style.pointerEvents = 'auto'
  container.style.cursor = 'pointer'
  container.addEventListener('click', toggle)

  let visible = true
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
  io.observe(container)

  let t = 0, raf = 0
  const tick = () => {
    raf = requestAnimationFrame(tick)
    if (!visible) return
    t += 0.0016 * spin
    current += (target - current) * 0.06
    pointer.ex += (pointer.x - pointer.ex) * 0.05
    pointer.ey += (pointer.y - pointer.ey) * 0.05
    open += (wantOpen - open) * 0.09

    group.rotation.y = 0.6 + current * Math.PI * 2.4 + t + pointer.ex * 0.34
    group.rotation.x = 0.42 + Math.sin(t * 0.6) * 0.09 + current * 0.5 + pointer.ey * 0.22

    shells.forEach(s => {
      const [dx, dy, dz] = s.userData.dir
      const push = open * 2.15
      s.position.set(dx * push, dy * push, dz * push)
      s.rotation.y = open * (0.5 + s.userData.index * 0.2)
      const lit = hovered === s.userData.index
      s.material.opacity = (0.34 + s.userData.index * 0.16) * (1 - open * 0.35) + (lit ? 0.5 : 0)
    })
    core.scale.setScalar(1 - open * 0.35)
    camera.position.z = 7.4 + current * 2.2 + open * 1.6

    renderer.render(scene, camera)
  }
  tick()

  return {
    highlight (i) { hovered = i },
    close () { wantOpen = 0; onToggle?.(false) },
    destroy () {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      container.removeEventListener('click', toggle)
      renderer.dispose()
    }
  }
}

const INK = 0x0B1F2A
const SLATE = 0x1F3A4A
const TEAL = 0x1FA6A0

export function mountHeroObject (container, {
  reduced = false, shape = 'icosa', scale = 1, spin = 1, wireOnly = false,
  layered = false, onToggle = null
} = {}) {
  if (!container) return null

  let renderer
  try {
    renderer = new WebGLRenderer({
      antialias: true, alpha: true, powerPreference: 'low-power',
      // Lets the rendered frame be read back for verification. Without it a
      // WebGL canvas reads as fully transparent the moment the frame is
      // presented, which makes "is anything actually drawn?" unanswerable.
      preserveDrawingBuffer: true
    })
  } catch {
    return null                       // no WebGL: caller keeps the static fallback
  }

  const scene = new Scene()
  const camera = new PerspectiveCamera(34, 1, 0.1, 100)
  // At fov 34 the visible height is 2*z*tan(17deg). The object is 3.44 across,
  // so anything under z=7 pushes it past the frame edges.
  camera.position.set(0, 0, 7.4)

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  renderer.setClearColor(new Color(INK), 0)
  container.appendChild(renderer.domElement)

  // --- the object -------------------------------------------------
  // --- layered build: the object is four nested shells around a core.
  // Closed it reads as one solid form; opened, each shell is one of the four
  // ways of working. That is what makes the click mean something instead of
  // being a toy that spins.
  const shells = []
  if (layered) {
    const group = new Group()
    const core = new Mesh(new IcosahedronGeometry(0.62, 0), new MeshStandardMaterial({
      color: 0x2E5568, roughness: 0.4, metalness: 0.34, flatShading: true,
      emissive: 0x0C3A3A, emissiveIntensity: 0.8
    }))
    group.add(core)

    const radii = [0.95, 1.2, 1.45, 1.72]
    const dirs = [[-1, .55, .3], [-.35, -.9, .2], [.35, .9, -.2], [1, -.55, -.3]]
    radii.forEach((r, i) => {
      const g = new IcosahedronGeometry(r, 0)
      const shell = new LineSegments(new EdgesGeometry(g), new LineBasicMaterial({
        color: 0x5FE0D8, transparent: true, opacity: 0.34 + i * 0.16
      }))
      shell.userData.dir = dirs[i]
      shell.userData.index = i
      shells.push(shell)
      group.add(shell)
    })

    group.scale.setScalar(scale)
    group.rotation.set(0.42, 0.6, 0)
    scene.add(group)

    const key = new DirectionalLight(0xE8EEF1, 3.2); key.position.set(-3.4, 3.2, 3.6)
    const rim = new PointLight(TEAL, 90, 16); rim.position.set(3.4, -1.4, -3.2)
    scene.add(key, rim, new AmbientLight(0xE8EEF1, 0.35))

    return runLayered({ renderer, scene, camera, container, group, shells, core, scale, spin, onToggle })
  }

  const group = new Group()
  const geometry = (SHAPES[shape] || SHAPES.icosa)()

  // Slate faces on an ink background is a ~2:1 luminance difference - the object
  // was technically rendering and visually absent. Lifted well clear of the page,
  // with the teal carried in the emissive so the edges read at any angle.
  const faces = new Mesh(geometry, new MeshStandardMaterial({
    color: 0x2E5568, roughness: 0.42, metalness: 0.32, flatShading: true,
    emissive: 0x0C3A3A, emissiveIntensity: 0.55,
    transparent: wireOnly, opacity: wireOnly ? 0.18 : 1
  }))

  const edges = new LineSegments(
    new EdgesGeometry(geometry),
    new LineBasicMaterial({ color: 0x5FE0D8, transparent: true, opacity: 0.95 })
  )

  group.add(faces, edges)
  group.scale.setScalar(scale)
  group.rotation.set(0.42, 0.6, 0)
  scene.add(group)

  // --- light: one key, one teal rim, almost no fill ----------------
  const key = new DirectionalLight(0xE8EEF1, 3.2)
  key.position.set(-3.4, 3.2, 3.6)
  const rim = new PointLight(TEAL, 90, 16)
  rim.position.set(3.4, -1.4, -3.2)
  scene.add(key, rim, new AmbientLight(0xE8EEF1, 0.35))

  // --- sizing ------------------------------------------------------
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container
    if (!w || !h) return
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  // --- scroll drives the rotation ----------------------------------
  let target = 0
  let current = 0
  const readScroll = () => {
    const max = document.body.scrollHeight - window.innerHeight
    target = max > 0 ? window.scrollY / max : 0
  }
  readScroll()

  if (reduced) {
    renderer.render(scene, camera)
    return {
      destroy () { ro.disconnect(); renderer.dispose(); geometry.dispose() }
    }
  }

  // --- loop, paused whenever the hero is off screen ----------------
  let visible = true
  let raf = 0
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
  io.observe(container)

  // --- pointer parallax: the object leans toward the cursor ---------
  const pointer = { x: 0, y: 0, ex: 0, ey: 0 }
  const onPointer = e => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  // --- click gives the object a shove -----------------------------
  let impulse = 0
  let pulse = 0
  const onClick = () => { impulse += 2.6; pulse = 1 }
  window.addEventListener('pointerdown', onClick, { passive: true })

  let t = 0
  const tick = () => {
    raf = requestAnimationFrame(tick)
    if (!visible) return
    t += 0.0016 * spin
    current = MathUtils.lerp(current, target, 0.06)   // easing keeps scroll from feeling twitchy
    pointer.ex = MathUtils.lerp(pointer.ex, pointer.x, 0.05)
    pointer.ey = MathUtils.lerp(pointer.ey, pointer.y, 0.05)
    impulse *= 0.94                                    // spin decays back to the idle drift
    pulse *= 0.92

    group.rotation.y = 0.6 + current * Math.PI * 2.4 + t + pointer.ex * 0.34 + impulse
    group.rotation.x = 0.42 + Math.sin(t * 0.6) * 0.09 + current * 0.5 + pointer.ey * 0.22
    group.scale.setScalar(scale * (1 + pulse * 0.06))
    edges.material.opacity = 0.95 - pulse * 0.4
    // scroll also pulls the camera back, so the object recedes as the page moves on
    camera.position.z = 7.4 + current * 2.2
    renderer.render(scene, camera)
  }
  tick()

  window.addEventListener('scroll', readScroll, { passive: true })

  return {
    destroy () {
      cancelAnimationFrame(raf)
      io.disconnect(); ro.disconnect()
      window.removeEventListener('scroll', readScroll)
      renderer.dispose(); geometry.dispose()
    }
  }
}
