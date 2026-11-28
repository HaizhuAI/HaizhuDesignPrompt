// Capture README screenshots with the locally installed Chrome (puppeteer-core).
// usage: node scripts/screenshots.mjs [url]
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'

const URL = process.argv[2] || 'http://127.0.0.1:4190/HaizhuDesignPrompt/'
const OUT = path.resolve('docs/screenshots')
fs.mkdirSync(OUT, { recursive: true })
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--hide-scrollbars', '--force-color-profile=srgb'] })
const page = await browser.newPage()
page.on('console', (m) => { if (m.type() === 'error') console.log('console error:', m.text()) })
page.on('pageerror', (e) => console.log('page error:', e.message))
await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1 })
await page.goto(URL, { waitUntil: 'load', timeout: 120000 })
await sleep(3500)
await page.addStyleTag({ content: '.cursor{display:none!important}' })
const shot = async (name) => { await page.screenshot({ path: path.join(OUT, name + '.png'), captureBeyondViewport: false }); console.log('saved', name) }
const scrollTo = async (sel, extra = 0) => {
  await page.evaluate((sel, extra) => {
    const el = document.querySelector(sel)
    const y = el.getBoundingClientRect().top + window.scrollY + extra
    window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y)
  }, sel, extra)
  await sleep(1800)
}

// hero with a hovered ray
await page.mouse.move(1180, 470)
await sleep(1200)
await shot('01-hero')
await scrollTo('#anatomy', 1000); await shot('02-anatomy')
await scrollTo('#spectrum', 40); await shot('03-spectrum')
await scrollTo('#library', 60); await shot('04-library')
// composer
await page.evaluate(() => document.querySelector('.card[data-id="show-portrait"]')?.click() || document.querySelector('.card')?.click())
await sleep(1200); await shot('05-composer')
await page.keyboard.press('Escape'); await sleep(600)
// search filter
await page.evaluate(() => { const i = document.querySelector('#search'); i.value = 'Ghidra'; i.dispatchEvent(new Event('input')) })
await sleep(900); await scrollTo('#library', 60); await shot('06-search')
await page.evaluate(() => { const i = document.querySelector('#search'); i.value = ''; i.dispatchEvent(new Event('input')) })
await sleep(600)
const gTop = await page.evaluate(() => document.querySelector('#gallery').getBoundingClientRect().top + scrollY)
await page.evaluate((y) => (window.__lenis ? window.__lenis.scrollTo(y + 900, { immediate: true, force: true }) : scrollTo(0, y + 900)), gTop)
await sleep(2200); await shot('07-gallery')
await scrollTo('#academy', 40); await shot('08-academy')
await scrollTo('#signals', 40); await shot('09-signals')
await scrollTo('#observatory', 40)
await page.mouse.move(560, 640); await sleep(800)
await shot('10-observatory')
await scrollTo('#radar', 120); await sleep(1200); await shot('14-radar')
await page.evaluate(() => document.querySelector('#srcSeg button[data-v="web"]')?.click())
await sleep(800); await scrollTo('#library', -10); await shot('15-design-templates')
await page.evaluate(() => document.querySelector('#srcSeg button[data-v="all"]')?.click())
await sleep(400)
await page.keyboard.down('Control'); await page.keyboard.press('KeyK'); await page.keyboard.up('Control')
await sleep(1200); await page.type('#paletteInput', 'veo', { delay: 80 }); await sleep(1000)
await shot('11-palette')
await page.keyboard.press('Escape')

// mobile
const m = await browser.newPage()
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
await m.goto(URL, { waitUntil: 'load', timeout: 120000 })
await sleep(3500)
await m.screenshot({ path: path.join(OUT, '12-mobile-hero.png') }); console.log('saved mobile hero')
await m.evaluate(() => window.scrollTo(0, document.querySelector('#library').offsetTop))
await sleep(1500)
await m.screenshot({ path: path.join(OUT, '13-mobile-library.png') }); console.log('saved mobile library')
await browser.close()
