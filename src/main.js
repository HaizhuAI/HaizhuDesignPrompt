import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/instrument-serif/400-italic.css'
import './styles.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { marked } from 'marked'
import { CATS, catColor, catName, MODELS } from './cats.js'
import { $, $$, esc, debounce, fmt, copy, hl, img, BASE } from './util.js'
import { initPrism } from './prism.js'
import { initStarMap } from './starmap.js'

gsap.registerPlugin(ScrollTrigger)
window.gsap = gsap
// Motion is on by default (many Windows/RDP setups report reduced-motion unintentionally);
// users can switch it off with the nav toggle, which is remembered.
const reduce = localStorage.getItem('spectra-motion') === 'off'
if (reduce) document.documentElement.classList.add('no-motion')
const isTouch = matchMedia('(hover: none)').matches

const S = { core: [], community: [], all: [], projects: [], signals: [], tutorials: {}, meta: {}, design: [] }
let lenis

/* ------------------------------------------------------------ boot */
async function boot() {
  const pct = $('#loaderPct')
  const files = ['library-core', 'tutorials', 'projects', 'signals', 'meta', 'design']
  let done = 0
  const results = await Promise.all(files.map((f) => fetch(`${BASE}data/${f}.json`).then((r) => r.json()).then((j) => { done++; pct.textContent = Math.round((done / files.length) * 100); return j })))
  ;[S.core, S.tutorials, S.projects, S.signals, S.meta, S.design] = results
  S.all = prep(S.core)

  initSmooth()
  initNav()
  initCursor()
  initPrism($('#prismCanvas'), $('#rayLabels'), (cat) => { setCat(cat); scrollToEl('#library') })
  initMarquee()
  initAnatomy()
  initSpectrum()
  initLibrary()
  initGallery()
  initAcademy()
  initSignals()
  initObservatory()
  initRadar()
  initPalette()
  initModal()

  // community prompts load lazily (larger file)
  fetch(`${BASE}data/library-community.json`).then((r) => r.json()).then((c) => {
    S.community = c
    S.all = S.all.concat(prep(c))
    renderChips(); applyFilter()
    $$('.spec-card__n').forEach((el) => { el.textContent = countCat(el.dataset.cat) + ' 模板' })
  })

  intro()
  const q = new URLSearchParams(location.search).get('p')
  if (q) setTimeout(() => { const it = findItem(q); if (it) openComposer(it) }, 900)
}

function prep(list) {
  for (const t of list) t._h = [t.t, t.te, t.d, t.sub, (t.tg || []).join(' '), (t.m || []).join(' '), t.s?.name, t.p.slice(0, 1500)].join(' ').toLowerCase()
  return list
}
const findItem = (id) => S.all.find((t) => t.id === id)
const countCat = (c) => S.all.filter((t) => t.c === c).length

/* ------------------------------------------------------------ smooth scroll + nav */
function initSmooth() {
  if (reduce) return
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
  window.__lenis = lenis
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
function scrollToEl(sel) {
  const el = typeof sel === 'string' ? $(sel) : sel
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
function lock(on) { document.body.classList.toggle('locked', on); if (lenis) on ? lenis.stop() : lenis.start() }

function initNav() {
  const nav = $('#nav')
  let last = 0
  window.addEventListener('scroll', () => {
    const y = scrollY
    nav.classList.toggle('scrolled', y > 40)
    nav.classList.toggle('hide', y > last && y > 600 && !document.body.classList.contains('menu-open'))
    last = y
  }, { passive: true })
  $$('[data-link]').forEach((a) => a.addEventListener('click', (e) => {
    const href = a.getAttribute('href')
    if (!href?.startsWith('#')) return
    e.preventDefault(); document.body.classList.remove('menu-open')
    scrollToEl(href === '#top' ? document.body : href)
  }))
  $('#burger').addEventListener('click', () => document.body.classList.toggle('menu-open'))
  const mb = $('#motionBtn')
  mb.classList.toggle('off', reduce)
  mb.title = reduce ? '开启动效' : '关闭动效（减少动态）'
  mb.addEventListener('click', () => { localStorage.setItem('spectra-motion', reduce ? 'on' : 'off'); location.reload() })
  $$('.nav__links a').forEach((a) => {
    const sec = $(a.getAttribute('href'))
    if (!sec) return
    ScrollTrigger.create({ trigger: sec, start: 'top 40%', end: 'bottom 40%', onToggle: (s) => a.classList.toggle('active', s.isActive) })
  })
}

function initCursor() {
  if (isTouch || reduce) return
  const c = $('.cursor')
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y
  addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY })
  gsap.ticker.add(() => { x += (tx - x) * 0.22; y += (ty - y) * 0.22; c.style.transform = `translate(${x}px,${y}px)` })
  document.addEventListener('pointerover', (e) => c.classList.toggle('is-hover', !!e.target.closest('a,button,.card,.spec-card,.g-item,.pj,.sig,input,textarea')))
}

/* ------------------------------------------------------------ intro */
function intro() {
  const counts = { templates: S.meta.templates, projects: S.meta.projects_researched, posts: S.meta.posts, cats: S.meta.cats }
  $('#heroBg').style.setProperty('--img', `url(${img('hero-prism')})`)
  const tl = gsap.timeline()
  tl.to('#loader', { autoAlpha: 0, duration: 0.6, delay: 0.2 })
    .fromTo('.hero__title .line > span', { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out' }, '-=0.2')
    .fromTo('.hero__content .eyebrow, .hero__sub, .hero__cta, .hero__stats', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, '-=0.8')
    .fromTo('.ray-label', { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.04, duration: 0.5 }, '-=0.6')
  $$('[data-count]').forEach((el) => {
    const o = { v: 0 }
    gsap.to(o, { v: counts[el.dataset.count] || 0, duration: 2.2, delay: 0.8, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString()) })
  })
  if (!reduce) {
    gsap.to('.hero__content', { yPercent: -18, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.hero__bg', { scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
  }
  // generic reveals
  $$('.section-head').forEach((el) => reveal(el.children, el, 40))
}

// robust scroll reveal: explicit start + end states (survives ScrollTrigger.refresh reverts)
function reveal(targets, trigger, y = 40, stagger = 0.08) {
  if (reduce) return
  gsap.set(targets, { y, autoAlpha: 0 })
  ScrollTrigger.create({
    trigger, start: 'top 88%', once: true,
    onEnter: () => gsap.to(targets, { y: 0, autoAlpha: 1, stagger, duration: 1, ease: 'power3.out', overwrite: true }),
  })
}

function initMarquee() {
  const items = MODELS.concat(['prompts.chat', 'awesome-cursorrules', 'AGENTS.md', 'CLAUDE.md', '.cursorrules'])
  const html = items.map((m) => `<span>${esc(m)}</span>`).join('')
  $('#marquee').innerHTML = html + html
}

/* ------------------------------------------------------------ anatomy */
const ANAT = [
  { k: '角色 Role', c: '#ff4d6d', d: '给模型一个专业身份与视角，决定它的知识边界与语气。', t: '# Role\n你是一名拥有 10 年经验的资深前端架构师，擅长 React 性能优化与设计系统。\n' },
  { k: '上下文 Context', c: '#ffb03d', d: '交代背景、现状、受众与已知信息，减少模型的猜测。', t: '\n# Context\n我们的电商后台使用 Next.js 15 + Zustand，商品列表页在 5000 条数据时出现明显卡顿。\n' },
  { k: '任务 Task', c: '#d6f23d', d: '用动词明确要做什么，可拆成编号步骤，一次只解决一个核心问题。', t: '\n# Task\n1. 定位列表页渲染瓶颈的 3 个最可能原因\n2. 给出虚拟列表 + memo 的重构方案并写出核心代码\n' },
  { k: '约束 Constraints', c: '#3df2a0', d: '写清边界：技术栈、禁止事项、性能指标、安全与合规要求。', t: '\n# Constraints\n- 不引入新的状态库；保持 TypeScript 严格模式\n- 首屏渲染 < 100ms，滚动保持 60fps\n' },
  { k: '输出格式 Format', c: '#3db8ff', d: '规定结构、长度与格式（Markdown / JSON / 代码块），方便直接使用。', t: '\n# Output Format\n先输出「问题诊断」表格，再输出「重构代码」与「验证清单」。\n' },
  { k: '示例/风格 Examples', c: '#a05cff', d: '给出 few-shot 示例或风格参照，让结果稳定可复现。', t: '\n# Example\n诊断表格式：| 原因 | 证据 | 影响 | 修复优先级 |' },
]
function initAnatomy() {
  $('#anatomyPrompt').innerHTML = ANAT.map((a, i) => `<span class="seg-txt" data-i="${i}" style="--c:${a.c}">${esc(a.t)}</span>`).join('')
  $('#anatomyLegend').innerHTML = ANAT.map((a, i) => `<li data-i="${i}" style="--c:${a.c}"><h4><i></i>${a.k}<small>0${i + 1}</small></h4><p>${a.d}</p></li>`).join('')
  const segs = $$('.seg-txt'), lis = $$('#anatomyLegend li')
  const light = (n) => { segs.forEach((s, i) => s.classList.toggle('lit', i < n)); lis.forEach((l, i) => l.classList.toggle('lit', i === n - 1 || (n >= ANAT.length && i === ANAT.length - 1))) }
  if (reduce || innerWidth < 900) {
    ScrollTrigger.create({ trigger: '#anatomy', start: 'top 70%', end: 'bottom 30%', onUpdate: (s) => light(Math.ceil(s.progress * ANAT.length)) })
    return
  }
  ScrollTrigger.create({
    trigger: '#anatomy', start: 'top top', end: '+=1600', pin: true, scrub: true,
    onUpdate: (s) => light(Math.min(ANAT.length, Math.floor(s.progress * (ANAT.length + 0.6)))),
  })
  lis.forEach((li) => li.addEventListener('mouseenter', () => light(+li.dataset.i + 1)))
}

/* ------------------------------------------------------------ spectrum */
function initSpectrum() {
  const grid = $('#spectrumGrid')
  const coverOf = (id) => (id === 'general' ? 'hero-prism' : 'cover-' + id)
  grid.innerHTML = CATS.map((c) => `
    <article class="spec-card" style="--c:${c.c}" data-cat="${c.id}" tabindex="0">
      <img src="${img(coverOf(c.id))}" alt="${c.zh}" loading="lazy" />
      <span class="spec-card__n" data-cat="${c.id}">${countCat(c.id)} 模板</span>
      <div class="spec-card__in"><div class="spec-card__bar"></div><h3>${c.zh}<small>${c.en.toUpperCase()}</small></h3><p>${c.desc}</p></div>
    </article>`).join('')
  $$('.spec-card', grid).forEach((card) => {
    card.addEventListener('pointermove', (e) => { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', e.clientX - r.left + 'px'); card.style.setProperty('--my', e.clientY - r.top + 'px') })
    const go = () => { setCat(card.dataset.cat); scrollToEl('#library') }
    card.addEventListener('click', go)
    card.addEventListener('keydown', (e) => e.key === 'Enter' && go())
  })
  reveal('.spec-card', grid, 60, 0.05)
}

/* ------------------------------------------------------------ library */
const F = { q: '', cat: 'all', src: 'all', lvl: 'all' }
let results = [], shown = 0
const PAGE = 30

function initLibrary() {
  renderChips()
  const input = $('#search')
  input.addEventListener('input', debounce(() => { F.q = input.value.trim(); applyFilter() }, 140))
  segBind('#srcSeg', (v) => { F.src = v; applyFilter() })
  segBind('#lvlSeg', (v) => { F.lvl = v; applyFilter() })
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); scrollToEl('#library'); setTimeout(() => input.focus(), 500) }
  })
  $('#cardsMore').innerHTML = '<button class="btn btn--ghost" type="button"></button>'
  $('#cardsMore button').addEventListener('click', () => { renderMore(); ScrollTrigger.refresh() })
  applyFilter()
}
function segBind(sel, fn) {
  $$(sel + ' button').forEach((b) => b.addEventListener('click', () => { $$(sel + ' button').forEach((x) => x.classList.remove('on')); b.classList.add('on'); fn(b.dataset.v) }))
}
function renderChips() {
  const chips = [{ id: 'all', zh: '全部', c: '#ffffff' }].concat(CATS)
  $('#catChips').innerHTML = chips.map((c) => `<button class="chip ${F.cat === c.id ? 'on' : ''}" data-c="${c.id}" style="--c:${c.c}"><i></i>${c.zh}<small>${c.id === 'all' ? S.all.length : countCat(c.id)}</small></button>`).join('')
  $$('#catChips .chip').forEach((b) => b.addEventListener('click', () => setCat(b.dataset.c)))
}
function setCat(c) {
  F.cat = c
  $$('#catChips .chip').forEach((b) => b.classList.toggle('on', b.dataset.c === c))
  const on = $(`#catChips .chip[data-c="${c}"]`)
  if (on) { const box = $('#catChips'); box.scrollTo({ left: on.offsetLeft - box.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' }) }
  applyFilter()
}
function applyFilter() {
  const terms = F.q.toLowerCase().split(/\s+/).filter(Boolean)
  const srcRank = { original: 0, web: 1, x: 2, github: 3 }
  const match = (t, q) => q.startsWith('site:') ? (t.s?.name || '').toLowerCase() === q.slice(5) : t._h.includes(q)
  results = S.all.filter((t) =>
    (F.cat === 'all' || t.c === F.cat) &&
    (F.src === 'all' || t.s?.type === F.src) &&
    (F.lvl === 'all' || t.l === F.lvl) &&
    terms.every((q) => match(t, q)))
  if (terms.length) {
    const score = (t) => terms.reduce((s, q) => s + (t.t.toLowerCase().includes(q) ? 5 : 0) + ((t.tg || []).join(' ').toLowerCase().includes(q) ? 2 : 0) + (t.d.toLowerCase().includes(q) ? 1 : 0), 0)
    results.sort((a, b) => score(b) - score(a))
  } else results.sort((a, b) => (srcRank[a.s?.type] ?? 3) - (srcRank[b.s?.type] ?? 3))
  $('#libCount').textContent = results.length.toLocaleString()
  $('#libEmpty').hidden = results.length > 0
  $('#cards').innerHTML = ''
  shown = 0
  renderMore()
}
function cardHTML(t) {
  const c = catColor(t.c)
  const src = t.s?.type === 'x' ? '<span class="src x">X</span>' : t.s?.type === 'github' ? '<span class="src gh">GitHub</span>' : t.s?.type === 'web' ? `<span class="src web">${esc(t.s.name)}</span>` : '<span class="src">原创</span>'
  return `<button class="card" style="--c:${c}" data-id="${t.id}">
    ${t.img ? `<div class="card__thumb"><img src="${img(t.img)}" alt="" loading="lazy"/></div>` : ''}
    <div class="card__meta"><span class="cat">● ${catName(t.c)}</span><span>${esc(t.sub)}</span>${src}</div>
    <h3>${hl(t.t, F.q)}</h3>
    <p>${hl(t.d, F.q)}</p>
    ${t.img ? '' : `<pre>${esc(t.p.slice(0, 220))}</pre>`}
    <div class="card__tags"><span class="lvl">${t.l}</span>${(t.m || []).slice(0, 2).map((m) => `<span>${esc(m)}</span>`).join('')}${t.v?.length ? `<span>${t.v.length} 变量</span>` : ''}</div>
  </button>`
}
function renderMore() {
  if (shown >= results.length) { $('#cardsMore').classList.add('done'); return }
  const slice = results.slice(shown, shown + PAGE)
  const wrap = document.createElement('div')
  wrap.innerHTML = slice.map(cardHTML).join('')
  const nodes = [...wrap.children]
  nodes.forEach((n) => { n.addEventListener('click', () => openComposer(findItem(n.dataset.id))); $('#cards').appendChild(n) })
  if (!reduce) gsap.fromTo(nodes, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.025, ease: 'power3.out', clearProps: 'transform,opacity' })
  shown += slice.length
  const left = results.length - shown
  $('#cardsMore').classList.toggle('done', left <= 0)
  const btn = $('#cardsMore button')
  if (btn && left > 0) btn.textContent = `加载更多模板（已显示 ${shown.toLocaleString()} / ${results.length.toLocaleString()}）`
}

/* ------------------------------------------------------------ composer modal */
let current = null
function initModal() {
  $$('#modal [data-close]').forEach((b) => b.addEventListener('click', closeComposer))
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeComposer(); closePalette() } })
  $('.modal__panel').setAttribute('data-lenis-prevent', '')
}
function fill(t, vals, html) {
  const body = html ? esc(t.p) : t.p
  return body.replace(/\{\{\s*([\w\u4e00-\u9fa5-]+)\s*\}\}/g, (_, k) => {
    const v = vals[k]
    if (!html) return v || `{{${k}}}`
    return v ? `<span class="v">${esc(v)}</span>` : `<span class="v empty">{{${k}}}</span>`
  })
}
function decorate(html) {
  return html.replace(/^(#{1,3} [^\n]+)/gm, '<span class="h">$1</span>').replace(/^(\[[^\]\n]{2,40}\])/gm, '<span class="h">$1</span>')
}
function openComposer(t) {
  if (!t) return
  current = t
  const c = catColor(t.c)
  const vals = Object.fromEntries((t.v || []).map((v) => [v.key, v.default || '']))
  const rel = S.all.filter((x) => x.c === t.c && x.id !== t.id && (x.sub === t.sub || x.s?.type === t.s?.type)).slice(0, 5)
  const srcName = t.s?.type === 'x' ? `X · ${t.s.name}` : t.s?.type === 'github' ? `GitHub · ${t.s.name}` : t.s?.type === 'web' ? `设计站灵感 · ${t.s.name}` : t.s?.name || 'Spectra Lab'
  $('#modalBody').innerHTML = `
    <div style="--c:${c}">
      <div class="cmp__hero">
        <div class="card__meta"><span class="cat">● ${catName(t.c)}</span><span>${esc(t.sub)}</span><span>${t.l}</span><span>#${t.id}</span></div>
        <h2>${esc(t.t)}${t.te && t.te !== t.t ? `<small>${esc(t.te)}</small>` : ''}</h2>
        <p>${esc(t.d)}</p>
        <div class="cmp__pills">${(t.m || []).map((m) => `<span>${esc(m)}</span>`).join('')}${(t.tg || []).map((m) => `<span>#${esc(m)}</span>`).join('')}</div>
      </div>
      ${t.img ? `<figure class="cmp__img"><img src="${img(t.img)}" alt="${esc(t.t)}"/></figure>` : ''}
      <div class="cmp__grid">
        <div class="cmp__out">
          <div class="cmp__out-head"><h4>PROMPT 预览</h4>
            <button class="cmp__btn" data-act="raw">复制模板</button>
            <button class="cmp__btn" data-act="md">复制 Markdown</button>
            <button class="cmp__btn cmp__btn--main" data-act="fill">复制已填充 ⌘C</button>
          </div>
          <pre class="cmp__prompt" id="cmpPrompt"></pre>
        </div>
        <aside class="cmp__side">
          ${t.v?.length ? `<div><h4>变量调制台</h4><div style="display:grid;gap:12px">${t.v.map((v) => `<div class="field"><label>${esc(v.label || v.key)}<code>{{${esc(v.key)}}}</code></label><textarea rows="1" data-k="${esc(v.key)}">${esc(v.default || '')}</textarea></div>`).join('')}</div></div>` : '<div><h4>变量调制台</h4><p style="color:var(--muted);font-size:13px">该模板无变量，可直接复制使用。</p></div>'}
          ${t.tip ? `<div><h4>使用技巧</h4><div class="tip">${esc(t.tip)}</div></div>` : ''}
          <div><h4>来源</h4>${t.s?.url ? `<a class="src-link" href="${esc(t.s.url)}" target="_blank" rel="noopener">${esc(srcName)} ↗</a>` : `<span class="src-link" style="color:var(--text)">${esc(srcName)}</span>`}</div>
          <div><h4>分享</h4><button class="cmp__btn" data-act="link" style="width:100%">复制本模板链接</button></div>
          ${rel.length ? `<div><h4>相关模板</h4><div class="related">${rel.map((r) => `<button data-id="${r.id}">${esc(r.t)}</button>`).join('')}</div></div>` : ''}
        </aside>
      </div>
    </div>`
  const pre = $('#cmpPrompt')
  const update = () => { pre.innerHTML = decorate(fill(t, vals, true)) }
  update()
  $$('#modalBody textarea').forEach((ta) => {
    const auto = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px' }
    ta.addEventListener('input', () => { vals[ta.dataset.k] = ta.value; update(); auto() })
    requestAnimationFrame(auto)
  })
  $$('#modalBody [data-act]').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.act
    if (a === 'raw') copy(t.p, '已复制原始模板')
    if (a === 'fill') copy(fill(t, vals, false), '已复制填充后的提示词')
    if (a === 'md') copy(`## ${t.t}\n\n> ${t.d}\n\n\`\`\`\n${fill(t, vals, false)}\n\`\`\`\n\n来源：${srcName}${t.s?.url ? ' ' + t.s.url : ''}`, '已复制为 Markdown')
    if (a === 'link') copy(location.origin + location.pathname + '?p=' + t.id, '已复制分享链接')
  }))
  $$('#modalBody .related button').forEach((b) => b.addEventListener('click', () => openComposer(findItem(b.dataset.id))))
  $('#modal').classList.add('open'); $('#modal').setAttribute('aria-hidden', 'false')
  $('.modal__panel').scrollTop = 0
  lock(true)
  history.replaceState(null, '', '?p=' + t.id + location.hash)
}
function closeComposer() {
  if (!$('#modal').classList.contains('open')) return
  $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden', 'true')
  lock(false); current = null
  history.replaceState(null, '', location.pathname + location.hash)
}
document.addEventListener('keydown', (e) => {
  if (current && (e.metaKey || e.ctrlKey) && e.key === 'c' && !getSelection().toString() && !/TEXTAREA|INPUT/.test(document.activeElement.tagName)) {
    e.preventDefault(); $('#modalBody [data-act="fill"]').click()
  }
})

/* ------------------------------------------------------------ gallery */
function initGallery() {
  const items = S.core.filter((t) => t.img)
  const track = $('#galleryTrack')
  track.innerHTML = items.map((t, i) => `<figure class="g-item" data-id="${t.id}"><img src="${img(t.img)}" alt="${esc(t.t)}"/><span class="g-item__idx">${String(i + 1).padStart(2, '0')} · ${catName(t.c)}</span><figcaption class="g-item__cap"><b>${esc(t.t)}</b><span>${esc(t.p)}</span></figcaption></figure>`).join('')
  $$('.g-item', track).forEach((g) => g.addEventListener('click', () => openComposer(findItem(g.dataset.id))))
  if (reduce || innerWidth < 680) return
  const dist = () => Math.max(0, track.scrollWidth - innerWidth)
  gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: '#gallery', start: 'top top', end: () => '+=' + dist(), pin: '.gallery__pin', scrub: 1, invalidateOnRefresh: true },
  })
  // image widths are known only after load → refresh measurements
  const imgs = $$('img', track)
  let loaded = 0
  const ready = () => { if (++loaded === imgs.length) ScrollTrigger.refresh() }
  imgs.forEach((im) => (im.complete ? ready() : im.addEventListener('load', ready, { once: true })))
}

/* ------------------------------------------------------------ academy */
function initAcademy() {
  const tabs = $('#academyTabs')
  const ids = CATS.filter((c) => S.tutorials[c.id])
  tabs.innerHTML = ids.map((c, i) => `<button data-c="${c.id}" style="--c:${c.c}" class="${i === 0 ? 'on' : ''}"><i></i>${c.zh}<small>${String(i + 1).padStart(2, '0')}</small></button>`).join('')
  const show = (id) => {
    $$('button', tabs).forEach((b) => b.classList.toggle('on', b.dataset.c === id))
    const doc = $('#academyDoc')
    doc.innerHTML = marked.parse(S.tutorials[id] || '')
    doc.style.setProperty('--c', catColor(id))
    $$('a', doc).forEach((a) => { a.target = '_blank'; a.rel = 'noopener' })
    $$('pre', doc).forEach((pre) => {
      const b = document.createElement('button'); b.className = 'copy-code'; b.textContent = '复制'
      b.onclick = () => copy(pre.querySelector('code')?.innerText || pre.innerText); pre.appendChild(b)
    })
    if (!reduce) gsap.fromTo(doc.children, { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.02, duration: 0.5, ease: 'power2.out', clearProps: 'transform,opacity' })
    ScrollTrigger.refresh()
  }
  $$('button', tabs).forEach((b) => b.addEventListener('click', () => { show(b.dataset.c); if (innerWidth < 1100) scrollToEl('#academyDoc') }))
  if (ids[0]) show(ids[0].id)
}

/* ------------------------------------------------------------ signals */
function initSignals() {
  $('#sigCount').textContent = S.signals.length
  const areas = ['all', ...new Set(S.signals.map((s) => s.c))]
  let cur = 'all'
  const chips = $('#sigChips')
  chips.innerHTML = areas.map((a) => `<button class="chip ${a === 'all' ? 'on' : ''}" data-a="${a}" style="--c:${a === 'all' ? '#fff' : catColor(a)}"><i></i>${a === 'all' ? '全部' : catName(a)}<small>${a === 'all' ? S.signals.length : S.signals.filter((s) => s.c === a).length}</small></button>`).join('')
  const xIcon = '<svg viewBox="0 0 24 24"><path d="M18.9 2H22l-7.6 8.7L23.3 22h-7l-5.5-7.2L4.5 22H1.4l8.1-9.3L1 2h7.2l5 6.6L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z"/></svg>'
  const render = () => {
    const list = S.signals.filter((s) => cur === 'all' || s.c === cur)
    $('#signalWall').innerHTML = list.map((s) => `<a class="sig" href="${esc(s.u)}" target="_blank" rel="noopener" style="--c:${catColor(s.c)}">
      <div class="sig__head"><span class="sig__av">${esc((s.a || '?').replace('@', '').slice(0, 1).toUpperCase())}</span><div><b>${esc(s.a)}</b><small>${catName(s.c)}</small></div>${xIcon}</div>
      <p>${esc(s.s)}</p>${s.p ? `<pre>${esc(s.p)}</pre>` : ''}
      ${s.l?.length ? `<div class="sig__links">${s.l.map((l) => `<span>${esc(l.replace(/^https?:\/\//, ''))}</span>`).join('')}</div>` : ''}</a>`).join('')
    ScrollTrigger.refresh()
  }
  $$('.chip', chips).forEach((b) => b.addEventListener('click', () => { cur = b.dataset.a; $$('.chip', chips).forEach((x) => x.classList.toggle('on', x === b)); render() }))
  render()
}

/* ------------------------------------------------------------ observatory */
function initObservatory() {
  const P = S.projects
  $('#projCount').textContent = (S.meta.projects_researched || P.length).toLocaleString()
  const map = initStarMap($('#starMap'), $('#starTip'), P)
  const totalStars = P.reduce((a, p) => a + p.stars, 0)
  const byCat = CATS.map((c) => ({ c, n: P.filter((p) => p.cat === c.id).length })).sort((a, b) => b.n - a.n)
  const langs = Object.entries(P.reduce((m, p) => { if (p.lang) m[p.lang] = (m[p.lang] || 0) + 1; return m }, {})).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const maxC = byCat[0]?.n || 1, maxL = langs[0]?.[1] || 1
  $('#obsStats').innerHTML = `
    <div class="stat"><b>${(S.meta.projects_researched || P.length).toLocaleString()}</b><span>调研仓库总数</span></div>
    <div class="stat"><b>${P.length.toLocaleString()}</b><span>入图精选（≥80★）</span></div>
    <div class="stat"><b>${fmt(totalStars)}</b><span>精选仓库 Star 总和</span></div>
    <div class="stat"><b>${(S.meta.templates || 0).toLocaleString()}</b><span>沉淀提示词模板</span></div>
    <div class="stat stat--wide"><span>领域分布（精选仓库）</span><div class="bars">${byCat.slice(0, 8).map(({ c, n }) => `<div style="--c:${c.c}"><span>${c.zh}</span><i data-w="${(n / maxC) * 100}"></i><em>${n}</em></div>`).join('')}</div></div>
    <div class="stat stat--wide"><span>主要语言</span><div class="bars">${langs.map(([l, n]) => `<div style="--c:#8fd3ff"><span>${esc(l)}</span><i data-w="${(n / maxL) * 100}"></i><em>${n}</em></div>`).join('')}</div></div>`
  ScrollTrigger.create({ trigger: '#obsStats', start: 'top 85%', once: true, onEnter: () => $$('#obsStats i[data-w]').forEach((i) => (i.style.width = i.dataset.w + '%')) })

  const PF = { q: '', cat: 'all', sort: 'stars' }
  let list = [], n = 0
  const chips = $('#projChips')
  chips.innerHTML = [{ id: 'all', zh: '全部', c: '#fff' }].concat(CATS).map((c) => `<button class="chip ${c.id === 'all' ? 'on' : ''}" data-c="${c.id}" style="--c:${c.c}"><i></i>${c.zh}<small>${c.id === 'all' ? P.length : P.filter((p) => p.cat === c.id).length}</small></button>`).join('')
  $$('.chip', chips).forEach((b) => b.addEventListener('click', () => { PF.cat = b.dataset.c; $$('.chip', chips).forEach((x) => x.classList.toggle('on', x === b)); map.setFilter(PF.cat); run() }))
  segBind('#projSort', (v) => { PF.sort = v; run() })
  $('#projSearch').addEventListener('input', debounce((e) => { PF.q = e.target.value.trim().toLowerCase(); run() }, 150))
  const more = () => {
    const slice = list.slice(n, n + 48)
    $('#projList').insertAdjacentHTML('beforeend', slice.map((p) => `<a class="pj" href="${esc(p.url)}" target="_blank" rel="noopener" style="--c:${catColor(p.cat)}">
      <b><em>${esc(p.name.split('/')[0])}/</em>${esc(p.name.split('/')[1] || '')}</b><span class="st">★ ${fmt(p.stars)}</span>
      <p>${esc(p.desc || '—')}</p>
      <div class="meta"><span class="c">● ${catName(p.cat)}</span>${p.lang ? `<span>${esc(p.lang)}</span>` : ''}${p.license && p.license !== 'NOASSERTION' ? `<span>${esc(p.license)}</span>` : ''}<span>更新 ${esc(p.updated || '')}</span></div></a>`).join(''))
    n += slice.length
    const left = list.length - n
    $('#projMore').classList.toggle('done', left <= 0)
    const btn = $('#projMore button')
    if (btn && left > 0) btn.textContent = `加载更多项目（已显示 ${n.toLocaleString()} / ${list.length.toLocaleString()}）`
  }
  const run = () => {
    list = P.filter((p) => (PF.cat === 'all' || p.cat === PF.cat) && (!PF.q || (p.name + ' ' + p.desc + ' ' + (p.topics || []).join(' ')).toLowerCase().includes(PF.q)))
    list.sort(PF.sort === 'stars' ? (a, b) => b.stars - a.stars : (a, b) => (b.updated || '').localeCompare(a.updated || ''))
    $('#projList').innerHTML = ''; n = 0; more()
  }
  $('#projMore').innerHTML = '<button class="btn btn--ghost" type="button"></button>'
  $('#projMore button').addEventListener('click', () => { more(); ScrollTrigger.refresh() })
  run()
}

/* ------------------------------------------------------------ design radar */
const VOCAB_LABEL = {
  capabilities: '能力', template_names: '模板名', categories: '分类', colors: '颜色', tags: '标签', fonts: '字体', industries: '行业',
  feeds: '频道', interaction_glossary: '交互术语', shot_examples: '真实动效', types: '类型', styles: '风格', design_items: '设计母题',
  wallpapers: '壁纸系列', public_prompt_examples: '站内公开提示词', subjects: '主题', motion: '动效组件', blocks: '区块', agents: 'Agent 组件',
  mcp_example_prompt: 'MCP 示例', ui_glossary: 'UI 组件术语', research_posts: '研究报告', logos: 'Logo', words: '热门词条', brand_fonts: '品牌字体',
}
function setSrc(v) {
  F.src = v
  $$('#srcSeg button').forEach((b) => b.classList.toggle('on', b.dataset.v === v))
}
function initRadar() {
  const grid = $('#radarGrid')
  const list = S.design || []
  if (!list.length) { $('#radar').hidden = true; return }
  const term = (x) => (typeof x === 'string' ? x : x.style ? `${x.style} · ${x.prompt}` : x.brand ? `${x.brand}：${x.font}` : JSON.stringify(x))
  grid.innerHTML = list.map((s, i) => {
    const keys = Object.keys(s.vocab || {})
    const fonts = s.vocab?.brand_fonts
    const tabs = keys.filter((k) => k !== 'brand_fonts')
    const first = tabs[0]
    return `<article class="rd" style="--c:${s.c}" data-id="${s.id}">
      <header class="rd__head">
        <span class="rd__mono">${esc(s.name.slice(0, 2))}</span>
        <div><h3>${esc(s.name)}</h3><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.query || s.host)} ↗</a></div>
        <span class="rd__idx">${String(i + 1).padStart(2, '0')}</span>
      </header>
      <p class="rd__tag"><b>${esc(s.tagline)}</b><span>${esc(s.kind)}</span></p>
      <p class="rd__desc">${esc(s.desc)}</p>
      <p class="rd__use"><i>AI 用法</i>${esc(s.use)}</p>
      ${fonts?.length ? `<div class="rd__fonts">${fonts.slice(0, 8).map((f) => `<button class="rd__font" data-copy="${esc(`${f.brand} 的 Logo 字体是 ${f.font}${f.color ? `，品牌主色 ${f.color}` : ''}`)}"><i style="background:${esc(f.color || '#444')}"></i><b>${esc(f.brand)}</b><span>${esc(f.font)}</span></button>`).join('')}</div>` : ''}
      ${tabs.length ? `<div class="rd__tabs">${tabs.map((k) => `<button data-k="${k}" class="${k === first ? 'on' : ''}">${VOCAB_LABEL[k] || k}<small>${s.vocab[k].length}</small></button>`).join('')}</div>
      <div class="rd__vocab" data-active="${first}" data-lenis-prevent>${(s.vocab[first] || []).slice(0, 28).map((x) => `<button class="rd__chip" data-copy="${esc(term(x))}">${esc(term(x))}</button>`).join('')}</div>` : ''}
      <footer class="rd__foot">
        ${s.templates ? `<button class="cmp__btn cmp__btn--main" data-go="site:${esc(s.query || s.host)}">查看 ${s.templates} 条模板</button>` : ''}
        <a class="cmp__btn" href="${esc(s.url)}" target="_blank" rel="noopener">访问站点</a>
        ${Object.entries(s.counts || {}).slice(0, 2).map(([k, v]) => `<span class="rd__count">${v.toLocaleString()} ${({ shots: '动效', apps: '应用', sites: '页脚', icons: '图标', brands: '品牌', items: '条目', designs: '设计稿' })[k] || k}</span>`).join('')}
      </footer>
    </article>`
  }).join('')
  grid.addEventListener('click', (e) => {
    const c = e.target.closest('[data-copy]')
    if (c) return copy(c.dataset.copy, '已复制设计词汇：' + c.dataset.copy.slice(0, 30))
    const tab = e.target.closest('.rd__tabs button')
    if (tab) {
      const card = tab.closest('.rd'), s = list.find((x) => x.id === card.dataset.id)
      $$('.rd__tabs button', card).forEach((b) => b.classList.toggle('on', b === tab))
      $('.rd__vocab', card).innerHTML = (s.vocab[tab.dataset.k] || []).slice(0, 28).map((x) => `<button class="rd__chip" data-copy="${esc(term(x))}">${esc(term(x))}</button>`).join('')
      return
    }
    const go = e.target.closest('[data-go]')
    if (go) {
      setSrc('web'); setCat('all')
      const input = $('#search'); input.value = go.dataset.go; F.q = go.dataset.go; applyFilter()
      scrollToEl('#library')
    }
  })
  reveal('.rd', grid, 40, 0.04)
}

/* ------------------------------------------------------------ palette */
let palSel = 0, palItems = []
function initPalette() {
  const open = () => { $('#palette').classList.add('open'); lock(true); const i = $('#paletteInput'); i.value = ''; renderPal(''); setTimeout(() => i.focus(), 50) }
  $('#openPalette').addEventListener('click', open)
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#palette').classList.contains('open') ? closePalette() : open() } })
  $$('#palette [data-close]').forEach((b) => b.addEventListener('click', closePalette))
  $('#paletteInput').addEventListener('input', debounce((e) => renderPal(e.target.value), 80))
  $('#paletteInput').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { palSel = Math.min(palItems.length - 1, palSel + 1); markSel(); e.preventDefault() }
    if (e.key === 'ArrowUp') { palSel = Math.max(0, palSel - 1); markSel(); e.preventDefault() }
    if (e.key === 'Enter') palItems[palSel]?.go()
  })
  $('#paletteList').setAttribute('data-lenis-prevent', '')
}
function closePalette() { if (!$('#palette').classList.contains('open')) return; $('#palette').classList.remove('open'); if (!$('#modal').classList.contains('open')) lock(false) }
function renderPal(q) {
  q = q.trim().toLowerCase()
  const terms = q.split(/\s+/).filter(Boolean)
  const tm = (q ? S.all.filter((t) => terms.every((x) => t._h.includes(x))) : S.core.filter((t) => t.img)).slice(0, 12)
  const rd = q ? (S.design || []).filter((s) => (s.name + ' ' + s.host + ' ' + s.tagline + ' ' + s.kind + ' ' + s.desc).toLowerCase().includes(q)).slice(0, 4) : []
  const pj = q ? S.projects.filter((p) => (p.name + ' ' + p.desc).toLowerCase().includes(q)).slice(0, 5) : []
  const nav = CATS.filter((c) => !q || c.zh.toLowerCase().includes(q) || c.en.toLowerCase().includes(q)).slice(0, q ? 3 : 4)
  palItems = []
  let html = ''
  if (tm.length) { html += '<li class="grp">提示词模板</li>'; tm.forEach((t) => { palItems.push({ go: () => { closePalette(); openComposer(t) } }); html += `<li data-i="${palItems.length - 1}" style="--c:${catColor(t.c)}"><i></i><span>${esc(t.t)}</span><small>${catName(t.c)}</small></li>` }) }
  if (rd.length) { html += '<li class="grp">设计雷达</li>'; rd.forEach((s) => { palItems.push({ go: () => { closePalette(); setSrc('web'); setCat('all'); const i = $('#search'); i.value = 'site:' + (s.query || s.host); F.q = i.value; applyFilter(); scrollToEl('#library') } }); html += `<li data-i="${palItems.length - 1}" style="--c:${s.c}"><i></i><span>${esc(s.name)} · ${esc(s.tagline)}</span><small>${s.templates} 模板</small></li>` }) }
  if (nav.length) { html += '<li class="grp">领域 & 教程</li>'; nav.forEach((c) => { palItems.push({ go: () => { closePalette(); setCat(c.id); scrollToEl('#library') } }); html += `<li data-i="${palItems.length - 1}" style="--c:${c.c}"><i></i><span>浏览「${c.zh}」模板</span><small>${countCat(c.id)}</small></li>` }) }
  if (pj.length) { html += '<li class="grp">开源项目</li>'; pj.forEach((p) => { palItems.push({ go: () => window.open(p.url, '_blank', 'noopener') }); html += `<li data-i="${palItems.length - 1}" style="--c:${catColor(p.cat)}"><i></i><span>${esc(p.name)}</span><small>★ ${fmt(p.stars)}</small></li>` }) }
  if (!palItems.length) html = '<li class="grp">没有结果</li>'
  $('#paletteList').innerHTML = html
  palSel = 0; markSel()
  $$('#paletteList li[data-i]').forEach((li) => { li.addEventListener('click', () => palItems[+li.dataset.i].go()); li.addEventListener('mouseenter', () => { palSel = +li.dataset.i; markSel() }) })
}
function markSel() { $$('#paletteList li[data-i]').forEach((li) => li.classList.toggle('sel', +li.dataset.i === palSel)); $(`#paletteList li[data-i="${palSel}"]`)?.scrollIntoView({ block: 'nearest' }) }

boot().catch((e) => { console.error(e); $('#loaderPct').parentElement.textContent = '数据加载失败：' + e.message })
