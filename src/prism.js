import { CATS } from './cats.js'

// Hero: a beam of prompt characters enters a glass prism and disperses into the 13 domain rays.
export function initPrism(canvas, labelsEl, onPick) {
  const ctx = canvas.getContext('2d')
  const DPR = Math.min(window.devicePixelRatio || 1, 2)
  const N = CATS.length
  const TEXT = 'You are a senior creative director. # Role # Context # Task # Constraints # Output Format {{subject}} cinematic lighting, 85mm, f/1.8 --ar 16:9 Think step by step. Return JSON. 你是一名资深工程师，请先给出方案再写代码。 '
  let w = 0, h = 0, cx = 0, cy = 0, size = 0
  let mx = 0.5, my = 0.5, tmx = 0.5, tmy = 0.5
  let hot = -1, running = true, t0 = performance.now()
  const chars = []
  const sparks = []
  const labels = CATS.map((c, i) => {
    const el = document.createElement('button')
    el.className = 'ray-label'
    el.style.setProperty('--c', c.c)
    el.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b>${c.zh}`
    el.addEventListener('mouseenter', () => (hot = i))
    el.addEventListener('mouseleave', () => (hot = -1))
    el.addEventListener('click', () => onPick(c.id))
    labelsEl.appendChild(el)
    return el
  })

  function resize() {
    const r = canvas.getBoundingClientRect()
    w = r.width; h = r.height
    canvas.width = w * DPR; canvas.height = h * DPR
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    const mobile = w < 760
    size = mobile ? Math.min(w * 0.42, 200) : Math.min(w * 0.2, h * 0.42, 340)
    cx = mobile ? w * 0.5 : w * 0.6
    cy = mobile ? h * 0.8 : h * 0.52
  }

  function geom() {
    const a = (mx - 0.5) * 0.18
    const rot = (x, y) => {
      const dx = x - cx, dy = y - cy
      return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)]
    }
    const top = rot(cx, cy - size * 0.62)
    const bl = rot(cx - size * 0.56, cy + size * 0.36)
    const br = rot(cx + size * 0.56, cy + size * 0.36)
    const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    const pin = lerp(top, bl, 0.56)
    const spread = 0.42 + mx * 0.55 // dispersion fan (radians)
    const base = -0.05 + (my - 0.5) * 0.35
    const rays = CATS.map((c, i) => {
      const k = N === 1 ? 0.5 : i / (N - 1)
      const e = lerp(top, br, 0.3 + k * 0.5)
      const ang = base + (k - 0.5) * spread
      return { c: c.c, e, ang, dx: Math.cos(ang), dy: Math.sin(ang) }
    })
    return { top, bl, br, pin, rays }
  }

  function rayEnd(r) {
    // distance until it leaves the canvas
    const tx = r.dx > 0 ? (w - r.e[0]) / r.dx : 1e5
    const ty = r.dy > 0 ? (h - r.e[1]) / r.dy : r.dy < 0 ? (0 - r.e[1]) / r.dy : 1e5
    return Math.max(40, Math.min(tx, ty))
  }

  function draw(now) {
    if (!running) return
    const t = (now - t0) / 1000
    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06
    ctx.clearRect(0, 0, w, h)
    const g = geom()
    ctx.globalCompositeOperation = 'lighter'

    // incoming beam
    const y0 = g.pin[1] + (g.pin[0]) * 0.08
    const beam = ctx.createLinearGradient(0, 0, g.pin[0], 0)
    beam.addColorStop(0, 'rgba(255,255,255,0)')
    beam.addColorStop(1, 'rgba(255,255,255,0.95)')
    for (const [lw, al] of [[14, 0.05], [6, 0.12], [1.6, 1]]) {
      ctx.strokeStyle = beam; ctx.globalAlpha = al; ctx.lineWidth = lw
      ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(g.pin[0], g.pin[1]); ctx.stroke()
    }
    ctx.globalAlpha = 1

    // flowing characters on the beam
    if (chars.length < 70 && Math.random() < 0.9) {
      chars.push({ k: 0, ch: TEXT[(Math.random() * TEXT.length) | 0], v: 0.0025 + Math.random() * 0.003, o: (Math.random() - 0.5) * 10 })
    }
    ctx.font = '11px "JetBrains Mono Variable", monospace'
    for (let i = chars.length - 1; i >= 0; i--) {
      const p = chars[i]; p.k += p.v
      if (p.k >= 1) { chars.splice(i, 1); continue }
      const x = p.k * g.pin[0], y = y0 + (g.pin[1] - y0) * p.k + p.o * (1 - p.k)
      ctx.fillStyle = `rgba(255,255,255,${Math.min(1, p.k * 1.6) * 0.85})`
      ctx.fillText(p.ch, x, y)
    }

    // internal fan
    for (const r of g.rays) {
      const gi = ctx.createLinearGradient(g.pin[0], g.pin[1], r.e[0], r.e[1])
      gi.addColorStop(0, 'rgba(255,255,255,0.35)'); gi.addColorStop(1, r.c)
      ctx.strokeStyle = gi; ctx.globalAlpha = 0.28; ctx.lineWidth = 1
      ctx.beginPath(); ctx.moveTo(g.pin[0], g.pin[1]); ctx.lineTo(r.e[0], r.e[1]); ctx.stroke()
    }
    ctx.globalAlpha = 1

    // outgoing rays
    g.rays.forEach((r, i) => {
      const L = rayEnd(r)
      const far = [r.e[0] + r.dx * L, r.e[1] + r.dy * L]
      const nx = -r.dy, ny = r.dx
      const isHot = i === hot
      const spread = (isHot ? 34 : 18) + Math.sin(t * 1.3 + i) * 3
      const grad = ctx.createLinearGradient(r.e[0], r.e[1], far[0], far[1])
      grad.addColorStop(0, hexA(r.c, isHot ? 0.55 : 0.28))
      grad.addColorStop(1, hexA(r.c, 0))
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.moveTo(r.e[0], r.e[1])
      ctx.lineTo(far[0] + nx * spread, far[1] + ny * spread)
      ctx.lineTo(far[0] - nx * spread, far[1] - ny * spread)
      ctx.closePath(); ctx.fill()
      const core = ctx.createLinearGradient(r.e[0], r.e[1], far[0], far[1])
      core.addColorStop(0, hexA(r.c, 1)); core.addColorStop(0.7, hexA(r.c, isHot ? 0.6 : 0.25)); core.addColorStop(1, hexA(r.c, 0))
      ctx.strokeStyle = core; ctx.lineWidth = isHot ? 2.4 : 1.3
      ctx.beginPath(); ctx.moveTo(r.e[0], r.e[1]); ctx.lineTo(far[0], far[1]); ctx.stroke()

      // sparks
      if (Math.random() < (isHot ? 0.6 : 0.16)) sparks.push({ i, k: 0, v: 0.004 + Math.random() * 0.006, o: (Math.random() - 0.5) * spread * 0.8 })

      // label position: ~78% along visible ray, clamped
      const lk = Math.min(L * 0.92, Math.max(L * 0.55, w - r.e[0] - 30))
      let lx = r.e[0] + r.dx * lk, ly = r.e[1] + r.dy * lk
      lx = Math.min(w - 12, Math.max(160, lx)); ly = Math.min(h - 18, Math.max(80, ly))
      const el = labels[i]
      el.style.left = lx + 'px'; el.style.top = ly + 'px'
      el.classList.toggle('hot', isHot)
    })
    for (let s = sparks.length - 1; s >= 0; s--) {
      const p = sparks[s]; p.k += p.v
      const r = g.rays[p.i]
      if (p.k >= 1 || !r) { sparks.splice(s, 1); continue }
      const L = rayEnd(r) * p.k
      const x = r.e[0] + r.dx * L - r.dy * p.o * p.k, y = r.e[1] + r.dy * L + r.dx * p.o * p.k
      ctx.fillStyle = hexA(r.c, (1 - p.k) * 0.9)
      ctx.beginPath(); ctx.arc(x, y, 1.4, 0, 6.283); ctx.fill()
    }

    // prism body
    ctx.globalCompositeOperation = 'source-over'
    const pg = ctx.createLinearGradient(g.bl[0], g.top[1], g.br[0], g.bl[1])
    pg.addColorStop(0, 'rgba(255,255,255,0.10)')
    pg.addColorStop(0.5, 'rgba(255,255,255,0.03)')
    pg.addColorStop(1, 'rgba(160,200,255,0.10)')
    ctx.fillStyle = pg
    ctx.beginPath(); ctx.moveTo(...g.top); ctx.lineTo(...g.br); ctx.lineTo(...g.bl); ctx.closePath(); ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.2; ctx.stroke()
    // edge highlight
    const eh = ctx.createLinearGradient(...g.top, ...g.bl)
    eh.addColorStop(0, 'rgba(255,255,255,0.9)'); eh.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.strokeStyle = eh; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(...g.top); ctx.lineTo(...g.bl); ctx.stroke()
    // entry flare
    const fl = ctx.createRadialGradient(g.pin[0], g.pin[1], 0, g.pin[0], g.pin[1], 26)
    fl.addColorStop(0, 'rgba(255,255,255,0.9)'); fl.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = fl; ctx.beginPath(); ctx.arc(g.pin[0], g.pin[1], 26, 0, 6.283); ctx.fill()

    requestAnimationFrame(draw)
  }

  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16)
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`
  }

  function pickRay(x, y) {
    const g = geom()
    let best = -1, bd = 22
    g.rays.forEach((r, i) => {
      const px = x - r.e[0], py = y - r.e[1]
      const along = px * r.dx + py * r.dy
      if (along < 10) return
      const d = Math.abs(px * -r.dy + py * r.dx)
      if (d < bd) { bd = d; best = i }
    })
    return best
  }

  const hero = canvas.parentElement
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return
    const r = canvas.getBoundingClientRect()
    tmx = (e.clientX - r.left) / r.width; tmy = (e.clientY - r.top) / r.height
    if (!e.target.closest('.ray-label')) hot = pickRay(e.clientX - r.left, e.clientY - r.top)
    canvas.style.cursor = hot >= 0 ? 'pointer' : ''
  })
  hero.addEventListener('pointerleave', () => { hot = -1; tmx = 0.5; tmy = 0.5 })
  canvas.addEventListener('click', () => { if (hot >= 0) onPick(CATS[hot].id) })
  window.addEventListener('resize', resize)
  new IntersectionObserver(([en]) => {
    const was = running; running = en.isIntersecting
    if (running && !was) requestAnimationFrame(draw)
  }).observe(canvas)
  resize()
  requestAnimationFrame(draw)
}
