// Arco de Contacto: el borde superior del agujero negro de la portada, en canvas 2D.
// Reutiliza la retícula LED de `shader.js` (bandas, segmentos, color y cian escaso);
// las luces quedan por encima del borde y por debajo solo hay oscuridad.

const TAU = Math.PI * 2
const PORTADA_RH = 266 // radio de la portada en escritorio: fija paso y velocidad

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const fract = (v) => v - Math.floor(v)
const hash = (x, y) => {
  let a = fract(x * 0.1031)
  let b = fract(y * 0.1031)
  let c = fract(x * 0.1031)
  const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33)
  a += d
  b += d
  c += d
  return fract((a + b) * c)
}

const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]

function segmentColor(heat, doppler, h, light) {
  const cyan =
    h >= 1 - 0.075 ? smooth(-0.22, -0.78, doppler) * smooth(0.18, 0.82, heat) * 0.78 : 0
  if (light) {
    let c = mix3([0.24, 0.27, 0.32], [0.05, 0.06, 0.08], smooth(0.14, 0.82, heat))
    c = mix3(c, [0.7, 0.29, 0.08], smooth(0.58, 1, heat) * smooth(-0.1, 0.8, doppler) * 0.85)
    return mix3(c, [0.1, 0.43, 0.5], cyan)
  }
  let c = mix3([0.32, 0.2, 0.12], [0.88, 0.48, 0.19], smooth(0.06, 0.5, heat))
  c = mix3(c, [1, 0.78, 0.44], smooth(0.4, 0.78, heat))
  c = mix3(c, [1, 0.95, 0.84], smooth(0.74, 1.06, heat))
  return mix3(c, [0.38, 0.84, 0.9], cyan)
}

const rgb = (c, a) =>
  `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`

export function createArc(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { setActive() {}, flash() {}, destroy() {} }

  const root = document.documentElement
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let w = 0
  let h = 0
  let spin = 40
  let boost = 0
  let active = false
  let flashT = -1
  let visible = false
  let frame = 0
  let last = 0

  const still = () => reduced.matches || root.hasAttribute('data-paused')
  const onScreen = () => visible && !document.hidden

  function draw() {
    const light = root.getAttribute('data-theme') === 'light'
    ctx.clearRect(0, 0, w, h)
    if (!w || !h) return

    // Círculo muy grande: su cima y la caída en los lados definen la curva.
    const sag = clamp(w * 0.076, 40, Math.min(150, h * 0.4))
    const apex = h - sag - 6
    const R = ((w / 2) * (w / 2)) / (2 * sag) + sag / 2
    const cx = w / 2
    const cy = apex + R
    const kBase = w < 620 ? 19 : 29
    const top = -Math.PI / 2
    const limit = (r) => Math.asin(Math.min(1, (w / 2 + 30) / r))
    const flashAt = flashT < 0 ? 0 : flashT * (w / 2 + 160)
    const flashAmp = flashT < 0 ? 0 : 1 - flashT * flashT
    const flashOn = (x) => flashAmp * Math.exp(-(((Math.abs(x) - flashAt) / 80) ** 2))
    const glowGain = 1 + boost * 0.55

    // Resplandor junto al borde.
    const glow = ctx.createRadialGradient(cx, cy, R, cx, cy, R + 150)
    const tint = light ? [0.5, 0.54, 0.6] : [0.96, 0.56, 0.2]
    const base = (light ? 0.07 : 0.11) * glowGain
    glow.addColorStop(0, rgb(tint, base))
    glow.addColorStop(0.3, rgb(tint, base * 0.34))
    glow.addColorStop(1, rgb(tint, 0))
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.rect(0, 0, w, h)
    ctx.arc(cx, cy, R, 0, TAU)
    ctx.fill('evenodd')

    // Segmentos agrupados por estilo para no trazar uno a uno.
    const buckets = new Map()
    for (let layer = 0; layer < 2; layer++) {
      const k = layer ? kBase * 1.04 : kBase
      const shift = layer ? 0.5 : 0
      const layerSpin = layer ? spin * 0.68 + 310 : spin
      for (let idx = 0; idx < 30; idx++) {
        const d0 = k * (Math.exp(Math.max(idx - shift, 0) / 10.4) - 1)
        const d1 = k * (Math.exp((idx + 1 - shift) / 10.4) - 1)
        const d = (d0 + d1) / 2
        if (d > apex + sag) break
        let keep = 1
        if (idx === 8 || idx === 15 || idx === 23) keep = 0.16
        if (idx === 9 || idx === 24) keep = 0.48
        if (layer) keep *= (1 - smooth(11, 21, idx)) * 0.84
        if (keep <= 0.01) continue

        const hBand = fract(Math.sin((idx * 2.13 + 3.7) * 12.9898) * 43758.5453)
        const thick = Math.min(
          clamp(lerp(1.25, 2.55, clamp(idx / 26)) * (0.76 + 0.36 * hBand), 1.1, 2.9),
          Math.max(d1 - d0, 1) * 0.6,
        )
        const r = R + d
        const rp = PORTADA_RH + d
        const pitch = lerp(10, 22, clamp(idx / 24))
        const speed = 0.032 + 0.12 / (1 + idx * 0.34)
        // Desplazamiento en píxeles: más rápido cerca del borde.
        const off = layerSpin * speed * rp * 0.01 + hash(idx, 41) * 900
        const half = limit(r) * r
        const rNorm = clamp(idx / 36)
        const distFade = lerp(1, 0.28, smooth(0.18, 0.92, rNorm))
        const banks = Math.floor(2 + hBand * 5)

        const end = Math.ceil((half + off) / pitch)
        for (let i = Math.floor((off - half) / pitch); i <= end; i++) {
          const seed = hash(i + 19, idx * 2.9 + 5 + layer * 31)
          if (seed < (idx < 3 ? 0.04 : 0.13)) continue
          const s = (i + 0.5) * pitch - off
          const a = top + s / r
          const x = Math.cos(a) * r
          const y = cy + Math.sin(a) * r
          if (y < 0 || y > h || Math.abs(x) > w / 2 + pitch) continue

          const h2 = hash(i * 0.73 + 7, idx * 4.3 + 13)
          const duty = idx < 3 ? lerp(0.48, 0.84, h2) : lerp(0.26, 0.74, h2)
          const bank = 0.5 + 0.5 * Math.sin(((i * pitch) / rp) * banks + idx * 1.7)
          const doppler = clamp(-x / (w / 2), -1, 1)
          const hit = flashOn(x)
          let energy =
            lerp(0.16, 1, seed ** 1.5) *
            keep *
            lerp(0.48, 1.12, bank) *
            lerp(0.6, 1.38, doppler * 0.5 + 0.5) *
            distFade *
            glowGain
          energy += hit * 1.8
          const heat = clamp(energy * 0.98 + (1 - rNorm) * 0.28, 0, 1.42)
          // La parte alta se desvanece: sin corte contra la sección anterior.
          const fade = smooth(0, apex * 0.45, y)
          const alpha =
            (light ? lerp(0.08, 0.94, clamp(energy * 1.02)) : clamp(energy * 1.15)) * fade
          if (alpha < 0.03) continue

          const c = segmentColor(heat, doppler, seed, light)
          const style = rgb(
            [c[0], c[1], c[2]].map((v) => Math.round(v * 16) / 16),
            Math.round(alpha * 12) / 12,
          )
          const lw = Math.round(thick * 4) / 4
          const key = `${style}|${lw}`
          let list = buckets.get(key)
          if (!list) buckets.set(key, (list = { style, lw, arcs: [] }))
          const da = (duty * pitch) / r / 2
          list.arcs.push(r, a - da, a + da)
        }
      }
    }

    ctx.globalCompositeOperation = light ? 'source-over' : 'lighter'
    for (const { style, lw, arcs } of buckets.values()) {
      ctx.strokeStyle = style
      ctx.lineWidth = lw
      ctx.beginPath()
      for (let i = 0; i < arcs.length; i += 3) {
        const r = arcs[i]
        const a = arcs[i + 1]
        ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
        // A este radio un segmento es recto: lineTo cuesta mucho menos que arc.
        ctx.lineTo(cx + Math.cos(arcs[i + 2]) * r, cy + Math.sin(arcs[i + 2]) * r)
      }
      ctx.stroke()
    }
    ctx.globalCompositeOperation = 'source-over'

    // Debajo del borde solo hay oscuridad (en claro, el mismo fondo).
    if (!light) {
      const core = ctx.createLinearGradient(0, apex, 0, h)
      core.addColorStop(0, 'rgba(2,2,3,1)')
      core.addColorStop(1, 'rgba(2,2,3,0)')
      ctx.fillStyle = core
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, TAU)
      ctx.fill()
    }

    // Anillo de fotones y arco fino de lente.
    const edge = (colors, alpha) => {
      const g = ctx.createLinearGradient(0, 0, w, 0)
      colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), rgb(c, alpha)))
      return g
    }
    const photon = light
      ? [[0.5, 0.22, 0.09], [0.1, 0.12, 0.15], [0.1, 0.12, 0.15]]
      : [[1, 0.96, 0.88], [1, 0.88, 0.62], [0.5, 0.68, 0.72]]
    const lim = limit(R)
    const ring = (radius, lw, style, dash, offset = 0) => {
      ctx.strokeStyle = style
      ctx.lineWidth = lw
      ctx.setLineDash(dash)
      ctx.lineDashOffset = offset
      ctx.beginPath()
      ctx.arc(cx, cy, radius, top - lim, top + lim)
      ctx.stroke()
    }
    if (!light) ring(R + 1, 7, edge(photon, 0.22 * glowGain), [])
    ring(R, 2, edge(photon, clamp(0.8 * glowGain)), [])
    ring(R, 1.6, edge(photon, 0.34), [4.4, 1.6], -spin * 0.2)
    const arcTone = light ? [0.06, 0.07, 0.09] : [1, 0.82, 0.52]
    ring(R + 4.8, 1.8, rgb(arcTone, clamp(0.5 * glowGain)), [27, 8], -spin * 0.35)
    ctx.setLineDash([])

    if (flashAmp > 0) {
      const sides = flashAt / R < lim ? [-1, 1] : []
      for (const side of sides) {
        const a = top + (side * flashAt) / R
        ctx.strokeStyle = light ? rgb([0.7, 0.29, 0.08], flashAmp) : rgb([1, 0.95, 0.84], flashAmp)
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.arc(cx, cy, R + 1, a - 70 / R, a + 70 / R)
        ctx.stroke()
      }
    }
  }

  function tick(now) {
    frame = 0
    if (!onScreen()) return
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016
    last = now
    if (still()) {
      boost = 0
      flashT = -1
    } else {
      boost += ((active ? 1 : 0) - boost) * Math.min(1, dt * 5)
      spin += dt * 100 * (1 + boost * 4)
      if (flashT >= 0) {
        flashT += dt
        if (flashT >= 1) flashT = -1
      }
    }
    draw()
    if (!still()) frame = requestAnimationFrame(tick)
  }

  // Un fotograma si está quieto; bucle si se mueve. Nada fuera de vista.
  function wake() {
    if (!frame && onScreen()) {
      last = 0
      frame = requestAnimationFrame(tick)
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = rect.width
    h = rect.height
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (onScreen()) draw()
    wake()
  }

  const sizes = new ResizeObserver(resize)
  sizes.observe(canvas)
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    wake()
  })
  view.observe(canvas)
  const attrs = new MutationObserver(wake)
  attrs.observe(root, { attributeFilter: ['data-theme', 'data-paused'] })
  document.addEventListener('visibilitychange', wake)
  reduced.addEventListener('change', wake)

  return {
    setActive(value) {
      active = value
      wake()
    },
    flash() {
      if (still()) return
      flashT = 0
      wake()
    },
    destroy() {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      view.disconnect()
      attrs.disconnect()
      document.removeEventListener('visibilitychange', wake)
      reduced.removeEventListener('change', wake)
    },
  }
}
