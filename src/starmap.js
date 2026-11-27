import { CATS, CAT } from './cats.js'
import { fmt, esc } from './util.js'

// Observatory: every repo is a star. angle = category sector, radius = log(stars) (brighter = closer to core)
export function initStarMap(canvas, tip, projects) {
  const ctx = canvas.getContext('2d')
  const DPR = Math.min(window.devicePixelRatio || 1, 2)
  const idx = Object.fromEntries(CATS.map((c, i) => [c.id, i]))
  const N = CATS.length
  const maxS = Math.log10(Math.max(...projects.map((p) => p.stars), 100))
  const minS = Math.log10(80)
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0) / 4294967295 }
  const stars = projects.map((p) => {
    const ci = idx[p.cat] ?? idx.general
    const k = (Math.log10(Math.max(p.stars, 80)) - minS) / (maxS - minS)
    const jitter = hash(p.name) - 0.5
    return {
      p, ci, c: (CAT[p.cat] || CAT.general).c,
      a: ((ci + 0.5 + jitter * 0.86) / N) * Math.PI * 2,
      r: 0.08 + (1 - Math.pow(k, 0.8)) * 0.86 + (hash(p.name + 'r') - 0.5) * 0.05,
      s: 0.6 + k * 3.2, tw: hash(p.name + 't') * 6.28,
    }
  })
  let w, h, R, cx, cy, rot = 0, hover = null, running = false, mx = -1, my = -1, filter = null

  function resize() {
    const r = canvas.getBoundingClientRect()
    w = r.width; h = r.height
    canvas.width = w * DPR; canvas.height = h * DPR
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    cx = w / 2; cy = h / 2; R = Math.min(w, h) * 0.46
  }
  function pos(s) { const a = s.a + rot; return [cx + Math.cos(a) * s.r * R, cy + Math.sin(a) * s.r * R] }

  function draw(now) {
    if (!running) return
    rot += 0.0006
    ctx.clearRect(0, 0, w, h)
    // rings
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1
    for (const k of [0.25, 0.5, 0.75, 1]) { ctx.beginPath(); ctx.arc(cx, cy, R * k, 0, 6.283); ctx.stroke() }
    // sectors + labels
    ctx.font = '10.5px "JetBrains Mono Variable", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    CATS.forEach((c, i) => {
      const a = (i / N) * 6.283 + rot
      ctx.strokeStyle = 'rgba(255,255,255,0.04)'
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke()
      const am = ((i + 0.5) / N) * 6.283 + rot
      ctx.fillStyle = filter && filter !== c.id ? 'rgba(255,255,255,0.18)' : c.c
      ctx.fillText(c.en.toUpperCase(), cx + Math.cos(am) * (R + 14), cy + Math.sin(am) * (R + 14))
    })
    // core glow
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.3)
    cg.addColorStop(0, 'rgba(255,255,255,0.12)'); cg.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, R * 0.3, 0, 6.283); ctx.fill()
    // stars
    ctx.globalCompositeOperation = 'lighter'
    let best = null, bd = 10
    const t = now / 1000
    for (const s of stars) {
      const [x, y] = pos(s)
      const dim = filter && filter !== s.p.cat
      const tw = 0.65 + Math.sin(t * 1.6 + s.tw) * 0.35
      ctx.globalAlpha = dim ? 0.08 : tw
      ctx.fillStyle = s.c
      ctx.beginPath(); ctx.arc(x, y, s.s, 0, 6.283); ctx.fill()
      if (s.s > 2.6 && !dim) { ctx.globalAlpha = 0.12; ctx.beginPath(); ctx.arc(x, y, s.s * 3, 0, 6.283); ctx.fill() }
      if (mx >= 0 && !dim) { const d = Math.hypot(x - mx, y - my); if (d < bd) { bd = d; best = s } }
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'
    hover = best
    if (hover) {
      const [x, y] = pos(hover)
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, hover.s + 5, 0, 6.283); ctx.stroke()
      tip.style.opacity = 1
      tip.style.left = Math.min(x + 14, w - 290) + 'px'; tip.style.top = Math.max(8, y - 20) + 'px'
      tip.innerHTML = `<b>${esc(hover.p.name)}</b><span>★ ${fmt(hover.p.stars)} · ${esc(hover.p.lang || '—')} · ${(CAT[hover.p.cat] || CAT.general).zh}</span><br/><span>${esc((hover.p.desc || '').slice(0, 110))}</span>`
      canvas.style.cursor = 'pointer'
    } else { tip.style.opacity = 0; canvas.style.cursor = '' }
    requestAnimationFrame(draw)
  }
  canvas.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top })
  canvas.addEventListener('pointerleave', () => { mx = my = -1 })
  canvas.addEventListener('click', () => { if (hover) window.open(hover.p.url, '_blank', 'noopener') })
  window.addEventListener('resize', resize)
  new IntersectionObserver(([en]) => { const was = running; running = en.isIntersecting; if (running && !was) requestAnimationFrame(draw) }).observe(canvas)
  resize()
  return { setFilter: (c) => (filter = c === 'all' ? null : c) }
}
