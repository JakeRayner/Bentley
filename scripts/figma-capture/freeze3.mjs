// Freeze the design system pages of the built site into self-contained HTML for html_to_figma, in batches.
// Every specimen carries a tiny marker text ("§c|Set name|Variant|w|h") as its first child and every library icon
// is preceded by one ("§i|Icon name|w|h"), so the Figma side can turn them into components and library instances.
// usage: node freeze3.mjs outDir [section filter regex]   (v4: svg specimens, per-stage specimens, glass rings, moves as positions, Light in-car; v3: grids said as flex, rings as borders, nested parts named, wide in-car pages)
import { chromium } from 'playwright-core'
import fs from 'fs'
const [,, outDir, only] = process.argv
const BASE = process.env.BASE || 'http://localhost:4610/'
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-mac-arm64/chrome-headless-shell'
const b = await chromium.launch({ executablePath: exe })
const p = await b.newPage({ viewport: { width: +(process.env.W || 1512), height: 1200 }, deviceScaleFactor: 1 })
const errs = []; p.on('pageerror', e => errs.push(e.message))
await p.goto(BASE, { waitUntil: 'load' }); await p.waitForTimeout(800)
for (const t of await p.locator('.bb-l1 > li.line > button.bb-top').all()) { if ((await t.getAttribute('aria-expanded')) !== 'true') await t.click() }
const nav = await p.evaluate(() => [...document.querySelectorAll('.bb-l1 > li.line')].flatMap(li => { const sec = li.querySelector('button.bb-top span').textContent.trim(); let grp = ''; return [...li.querySelectorAll('.bb-l2 > li')].map(x => { if (x.classList.contains('bb-grp')) { grp = x.textContent.trim(); return null } const a = x.querySelector('a'); return a ? { sec, grp, href: a.getAttribute('href').slice(1), label: a.textContent.trim() } : null }).filter(Boolean) }))
const WIDTH = j => /In-Car/.test(j.grp || '') && j.sec === 'Vehicle Components' ? 2600 : j.sec === 'Brand Components' ? 1900 : /controls\/button|inputs\/input|foundations\/(layout|surfaces)/.test(j.href) ? 2700 : +(process.env.W || 1512)
const RASTER = '.dm-x, .icc-cx, .icc-gauge, .icc-detox, .icc-stream'
const MODES = { Foundations: ['L'], Components: ['L', 'D', 'G'], 'Vehicle Components|In-Car': ['L', 'D', 'G'], 'Vehicle Components|App': ['L', 'D', 'G'], 'Brand Components': ['L', 'D', 'G'] }
const SKIP = /foundations\/(icons|logos)$/
const jobs = process.env.JOBS ? JSON.parse(fs.readFileSync(process.env.JOBS, 'utf8')) : []
if (!process.env.JOBS) for (const n of nav) { if (n.sec === 'Examples' || SKIP.test(n.href)) continue; const key = Object.keys(MODES).find(k => k === n.sec || k === n.sec + '|' + n.grp); if (!key) continue; if (only && !new RegExp(only).test(n.sec + '|' + n.grp + '|' + n.href)) continue; for (const m of MODES[key]) jobs.push({ ...n, mode: m }) }
const frames = []
const SPECKEYS = process.env.SPECKEYS && fs.existsSync(process.env.SPECKEYS) ? JSON.parse(fs.readFileSync(process.env.SPECKEYS, 'utf8')) : {}
const keysOut = {}
for (const j of jobs) {
  await p.setViewportSize({ width: j.w || WIDTH(j), height: 1200 })
  await p.goto(BASE + '#' + j.href, { waitUntil: 'load' }); await p.waitForTimeout(700)
  const lab = { L: 'Light', D: 'Dark', G: '"Bentley Glass"' }[j.mode]
  await p.locator(`button[aria-label=${lab}]:visible`).first().click().catch(() => errs.push('mode ' + j.href))
  await p.waitForTimeout(500)
  if (j.clicks) { await p.locator('button', { hasText: /^Off$/ }).first().click().catch(() => {}); for (const c of j.clicks) await p.locator('.pp-bar button', { hasText: new RegExp('^' + c + '$') }).first().click().catch(() => errs.push('click ' + c)) }
  await p.waitForTimeout(900)
  // lazy images never load while off screen: make them eager, and never wait more than a few seconds for one
  await p.evaluate(() => Promise.all([...document.images].map(i => { i.loading = 'eager'; const src = i.src; if (!i.complete) { i.src = ''; i.src = src } return Promise.race([i.decode ? i.decode().catch(() => {}) : 0, new Promise(r => setTimeout(r, 6000))]) })))
  await p.evaluate(() => document.querySelectorAll('[data-cap-c],[data-cap-n],[data-cap-e],[data-cap-img]').forEach(el => { delete el.dataset.capC; delete el.dataset.capN; delete el.dataset.capE; delete el.dataset.capImg }))
  for (const h of await p.locator(RASTER).all()) { try { if (!(await h.isVisible())) continue; const buf = await h.screenshot({ omitBackground: true, animations: 'disabled' }); await h.evaluate((el, d) => { el.dataset.capImg = d }, 'data:image/png;base64,' + buf.toString('base64')) } catch (e) { errs.push('raster ' + j.href) } }
  const sel = j.sel || await p.evaluate(() => document.querySelector('.pp-ex:not(.sfd-w)') ? '.pp-ex:not(.sfd-w)' : 'main article.bd, main article')
  const got = await p.evaluate(async ([sel, SPECKEYS]) => {
    const PROPS = ['display','position','top','right','bottom','left','width','height','box-sizing','margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left',
      'border-top-width','border-right-width','border-bottom-width','border-left-width','border-top-style','border-right-style','border-bottom-style','border-left-style','border-top-color','border-right-color','border-bottom-color','border-left-color',
      'border-top-left-radius','border-top-right-radius','border-bottom-left-radius','border-bottom-right-radius','background-color','background-image','background-size','background-position','background-repeat','background-clip',
      'color','font-family','font-size','font-weight','font-style','line-height','letter-spacing','text-transform','text-align','text-decoration-line','white-space','opacity','box-shadow','transform','transform-origin',
      'overflow-x','overflow-y','flex-direction','flex-wrap','justify-content','align-items','align-self','align-content','flex-grow','flex-shrink','flex-basis','row-gap','column-gap','grid-template-columns','grid-template-rows',
      'grid-column-start','grid-column-end','grid-row-start','grid-row-end','grid-auto-flow','justify-items','justify-self','order','filter','backdrop-filter','object-fit','object-position','visibility','vertical-align','text-overflow','mix-blend-mode','z-index']
    const SVGP = ['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','stroke-dashoffset','opacity','fill-opacity','stroke-opacity','vector-effect','transform','transform-origin','display','visibility','filter','stop-color','stop-opacity','font-size','font-family','font-weight','text-anchor','dominant-baseline','letter-spacing']
    const rgba = v => v.replace(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.e-]+))?\)/g, (m, r, g, b2, a) => `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b2 * 255)}, ${a === undefined ? 1 : +a})`)
    const cache = {}
    const toData = async (url, crop) => {
      const key = url + (crop ? JSON.stringify(crop) : ''); if (cache[key]) return cache[key]
      try {
        const img = new Image(); img.crossOrigin = 'anonymous'; img.src = url; await img.decode()
        let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight, dw = sw, dh = sh
        if (crop) { const k = Math.max(crop.w / sw, crop.h / sh); const cw = crop.w / k, ch = crop.h / k; sx = (sw - cw) * crop.px; sy = (sh - ch) * crop.py; sw = cw; sh = ch; dw = Math.min(Math.round(cw), Math.round(crop.w * 2)); dh = Math.round(dw * crop.h / crop.w) }
        const MAX = 2200; if (dw > MAX) { dh = Math.round(dh * MAX / dw); dw = MAX }
        const c = document.createElement('canvas'); c.width = dw; c.height = dh; const x = c.getContext('2d'); x.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh)
        const d = x.getImageData(0, 0, dw, dh).data; let alpha = false
        for (let i = 3; i < d.length; i += 4 * 97) if (d[i] < 250) { alpha = true; break }
        return (cache[key] = alpha ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .86))
      } catch (e) { return null }
    }
    const moved = cs => { const m = (cs.transform || '').match(/^matrix\(1, 0, 0, 1, (-?[\d.e-]+), (-?[\d.e-]+)\)$/); if (!m || (!+m[1] && !+m[2])) return ''; const tx = +m[1], ty = +m[2]; if (cs.position === 'absolute' || cs.position === 'fixed') { const l = parseFloat(cs.left), t = parseFloat(cs.top); if (isNaN(l) || isNaN(t)) return ''; return `;left:${l + tx}px;top:${t + ty}px;right:auto;bottom:auto;transform:none` } return `;position:relative;left:${(parseFloat(cs.left) || 0) + tx}px;top:${(parseFloat(cs.top) || 0) + ty}px;transform:none` }
    const style = (cs, props, extra = '') => rgba(props.map(k => { const v = cs.getPropertyValue(k); return v && v !== 'normal' || k === 'line-height' ? `${k}:${v}` : '' }).filter(Boolean).join(';')) + (cs.visibility === 'hidden' ? ';opacity:0' : '') + (props === PROPS ? moved(cs) : '') + extra
    // a ring drawn with the mask trick (a padded gradient with its middle masked out) becomes a plain border
    const ringOf = cs => { const mc = (cs.webkitMaskComposite || '') + ' ' + (cs.maskComposite || ''); const mi = cs.webkitMaskImage || cs.maskImage || 'none'; if (!/xor|exclude|source-out/.test(mc) || mi === 'none') return ''; const pd = parseFloat(cs.paddingTop) || 0; if (pd <= 0 || pd > 12) return ''; const cols = [...rgba(cs.backgroundImage + ' ' + cs.backgroundColor).matchAll(/rgba?\([^)]+\)/g)].map(m => m[0]); const al = c => { const a = c.match(/rgba\(.*,\s*([\d.]+)\)/); return a ? +a[1] : 1 }; const col = cols.sort((a, b) => al(b) - al(a))[0] || 'rgba(255, 255, 255, 0.6)'; return `;background-image:none;background-color:transparent;padding:0;border:${Math.max(1, Math.floor(pd))}px solid ${col}` }
    const bgData = async v => { const urls = [...v.matchAll(/url\("([^"]+)"\)/g)].map(m => m[1]); for (const u of urls) { if (u.startsWith('data:')) continue; const d = await toData(u); if (d) v = v.replace(u, d) } return v }
    const pseudo = async (el, pe) => {
      const cs = getComputedStyle(el, pe); const ct = cs.content
      if (!ct || ct === 'none' || ct === 'normal' || cs.display === 'none') return null
      const s = document.createElement('span'); const rg = ringOf(cs); let st = style(cs, PROPS) + rg
      if (rg && /conic-gradient/.test(cs.backgroundImage)) s.setAttribute('aria-label', '§ring')
      if (/url\(/.test(cs.backgroundImage)) st = st.replace(cs.backgroundImage, await bgData(cs.backgroundImage))
      s.setAttribute('style', st); const txt = ct.replace(/^"|"$/g, ''); if (txt && !/^(counter|attr|url)/.test(ct)) s.textContent = txt
      return s
    }
    const MK = 'position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;font-size:1px;line-height:1px;color:rgba(0,0,0,0.02);white-space:nowrap;font-family:Bentley;font-weight:300'
    const marker = txt => { const m = document.createElement('span'); m.setAttribute('style', MK); m.textContent = txt; return m }
    // A grid is said as auto layout: rows of cells, each a flex box, placed from where the browser put every item.
    // Returns null when the grid cannot be said that way (text straight inside it, in-flow pseudo elements).
    const planGrid = (el, cs) => {
      for (const n of el.childNodes) if (n.nodeType === 3 && n.nodeValue.trim()) return null
      for (const pe of ['::before', '::after']) { const pc = getComputedStyle(el, pe); if (pc.content && pc.content !== 'none' && pc.content !== 'normal' && pc.display !== 'none' && pc.position !== 'absolute') return null }
      const items = [], abs = []
      const collect = node => { for (const k of node.children) { const kc = getComputedStyle(k); if (kc.display === 'none') continue; if (kc.display === 'contents') { collect(k); continue } if (kc.position === 'absolute' || kc.position === 'fixed') { abs.push(k); continue } items.push(k) } }
      collect(el)
      if (!items.length) return { css: '', rows: [], abs }
      const R = el.getBoundingClientRect(); const k = el.offsetWidth ? R.width / el.offsetWidth : 1
      const bl = parseFloat(cs.borderLeftWidth) || 0, bt = parseFloat(cs.borderTopWidth) || 0, pl = parseFloat(cs.paddingLeft) || 0, pt = parseFloat(cs.paddingTop) || 0
      const box = items.map(it => { const r = it.getBoundingClientRect(); return { el: it, x: (r.left - R.left) / k - bl - pl, y: (r.top - R.top) / k - bt - pt, w: r.width / k, h: r.height / k } })
      // columns and rows: runs of items whose spans overlap
      const runs = (a, b) => { const iv = box.map(q => [q[a], q[a] + q[b]]).sort((m, n) => m[0] - n[0]); const out = []; for (const v of iv) { const last = out[out.length - 1]; if (last && v[0] < last[1] - .5) last[1] = Math.max(last[1], v[1]); else out.push([v[0], v[1]]) } return out }
      const cols = runs('x', 'w'), rws = runs('y', 'h')
      const idx = (list, v) => { let best = 0; for (let i = 0; i < list.length; i++) if (v >= list[i][0] - .5) best = i; return best }
      const uniform = list => { if (list.length < 2) return 0; const g = []; for (let i = 1; i < list.length; i++) g.push(list[i][0] - list[i - 1][1]); return g.every(v => Math.abs(v - g[0]) <= 1) ? Math.max(0, g[0]) : -1 }
      const cg = uniform(cols), rg = uniform(rws)
      const size = (list, i, g) => g >= 0 || i === list.length - 1 ? list[i][1] - list[i][0] : list[i + 1][0] - list[i][0]
      const just = (off, room) => room <= 1 ? 'flex-start' : Math.abs(off - room / 2) <= 1.5 ? 'center' : off >= room - 1.5 ? 'flex-end' : off <= 1.5 ? 'flex-start' : null
      const px = v => (Math.round(v * 100) / 100) + 'px'
      const grid = rws.map(() => [])
      for (const q of box) grid[idx(rws, q.y)].push(q)
      grid.forEach(r => r.sort((m, n) => m.x - n.x))
      const cell = (q, cw, rh, c0, r0) => {
        const jx = just(q.x - c0, cw - q.w), jy = just(q.y - r0, rh - q.h)
        const fills = Math.abs(q.w - cw) <= 1 && Math.abs(q.h - rh) <= 1
        const more = ';margin:0;flex:none'
        if (fills) return { el: q.el, more }
        let wrap = `display:flex;flex:none;box-sizing:border-box;width:${px(cw)};height:${px(rh)};justify-content:${jx || 'flex-start'};align-items:${jy || 'flex-start'}`
        if (!jx) wrap += `;padding-left:${px(q.x - c0)}`; if (!jy) wrap += `;padding-top:${px(q.y - r0)}`
        return { el: q.el, more, wrap }
      }
      const lead = cols[0][0] > .75 ? `;padding-left:${px(pl + cols[0][0])}` : ''
      const top = rws[0][0] > .75 ? `;padding-top:${px(pt + rws[0][0])}` : ''
      if (rws.length === 1) {
        return { css: `;flex-direction:row;align-items:flex-start;column-gap:${px(Math.max(0, cg))}` + lead + top, abs, rows: [{ css: '', cells: grid[0].map(q => { const ci = idx(cols, q.x); return cell(q, size(cols, ci, cg), rws[0][1] - rws[0][0], cols[ci][0], rws[0][0]) }) }] }
      }
      if (cols.length === 1) {
        return { css: `;flex-direction:column;align-items:flex-start;row-gap:${px(Math.max(0, rg))}` + lead + top, abs, rows: [{ css: '', cells: grid.map((r, ri) => cell(r[0], cols[0][1] - cols[0][0], size(rws, ri, rg), cols[0][0], rws[ri][0])) }] }
      }
      const width = cols[cols.length - 1][1] - cols[0][0]
      return { css: `;flex-direction:column;align-items:flex-start;row-gap:${px(Math.max(0, rg))}` + lead + top, abs, rows: grid.map((r, ri) => {
        const rh = size(rws, ri, rg); const cells = []; let at = 0
        for (const q of r) { const ci = idx(cols, q.x); for (; at < ci; at++) cells.push({ spacer: size(cols, at, cg) }); cells.push(cell(q, size(cols, ci, cg), rh, cols[ci][0], rws[ri][0])); at = ci + 1 }
        return { css: `display:flex;flex-direction:row;flex:none;align-items:flex-start;width:${px(width)};height:${px(rh)};column-gap:${px(Math.max(0, cg))}`, cells }
      }) }
    }
    const freeze = async (el, more = '') => {
      if (el.nodeType === 3) { const t = el.nodeValue.replace(/\s+/g, ' ').trim(); if (t && el.parentElement) { const pc = getComputedStyle(el.parentElement); const fam = /Expanded/.test(pc.fontFamily) ? 'E' : 'B'; const w = +pc.fontWeight >= 600 ? 6 : +pc.fontWeight >= 400 ? 4 : 3; if (fam + w !== 'B3') texts.push([t.slice(0, 60), fam + w]) } return document.createTextNode(el.nodeValue) }
      if (el.nodeType !== 1) return null
      const cs = getComputedStyle(el)
      const svg = el instanceof SVGElement
      if (!svg && cs.display === 'none') return null
      if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return null
      if (!svg && el.dataset && el.dataset.capImg) { const im = document.createElement('img'); im.setAttribute('style', style(cs, ['position','top','right','bottom','left','width','height','margin-top','margin-right','margin-bottom','margin-left','flex-grow','flex-shrink','align-self','order','z-index','opacity'], ';display:block' + more)); im.src = el.dataset.capImg; im.setAttribute('alt', ''); return im }
      const c = svg ? document.createElementNS('http://www.w3.org/2000/svg', el.tagName) : document.createElement(el.tagName === 'BUTTON' || el.tagName === 'A' || el.tagName === 'FIGURE' || el.tagName === 'FIGCAPTION' ? 'div' : el.tagName)
      if (svg) {
        for (const a of el.attributes) if (a.name !== 'class' && a.name !== 'style' && !a.name.startsWith('aria-') && a.name !== 'role' && !a.name.startsWith('data-')) c.setAttribute(a.name, a.value)
        if (el.tagName.toLowerCase() === 'svg' && el.dataset && (el.dataset.capC || el.dataset.capN || el.dataset.capE)) c.setAttribute('aria-label', el.dataset.capC ? '§c|' + el.dataset.capC : el.dataset.capN ? '§n|' + el.dataset.capN : '§e|' + el.dataset.capE)
        else if (el.tagName.toLowerCase() === 'svg' && el.dataset && el.dataset.icon) c.setAttribute('aria-label', '§i|' + el.dataset.icon + (/rgba\(\d+, \d+, \d+, 0\)/.test(rgba(cs.color)) || cs.opacity === '0' || cs.visibility === 'hidden' ? '|hidden' : ''))
        if (el.tagName.toLowerCase() === 'svg') c.setAttribute('style', style(cs, ['display','position','top','right','bottom','left','width','height','margin-top','margin-right','margin-bottom','margin-left','opacity','transform','transform-origin','overflow-x','overflow-y','color','flex-shrink','filter']) + more)
        else {
          c.setAttribute('style', style(cs, SVGP))
          // an arc drawn with the dash trick (one long dash, one long gap) becomes a real open path, so Figma draws the arc
          const da = cs.strokeDasharray
          if (da && da !== 'none' && el.getTotalLength) { try {
            const parts = da.split(/[ ,]+/).map(parseFloat).filter(v => !isNaN(v)); const L = el.getTotalLength()
            if (parts.length === 2 && parts[0] > 0 && parts[0] + parts[1] >= L * .9) {
              const o = parseFloat(cs.strokeDashoffset) || 0, per = parts[0] + parts[1]; const segs = []
              for (let k = -3; k < 4; k++) { const s0 = Math.max(0, -o + k * per), e0 = Math.min(L, -o + k * per + parts[0]); if (e0 - s0 > .01) segs.push([s0, e0]) }
              if (segs.length && segs.length < 4) {
                const d = segs.map(([s0, e0]) => { const n = Math.max(8, Math.ceil((e0 - s0) / 2)); let str = ''; for (let i = 0; i <= n; i++) { const pt = el.getPointAtLength(s0 + (e0 - s0) * i / n); str += (i ? 'L' : 'M') + pt.x.toFixed(2) + ' ' + pt.y.toFixed(2) } return str }).join('')
                const pth = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pth.setAttribute('d', d); pth.setAttribute('fill', 'none')
                if (el.getAttribute('transform')) pth.setAttribute('transform', el.getAttribute('transform'))
                pth.setAttribute('style', style(cs, SVGP.filter(k => k !== 'stroke-dasharray' && k !== 'stroke-dashoffset' && k !== 'fill')) + ';fill:none'); return pth
              }
            } } catch (e) {} }
        }
      } else {
        let st = style(cs, PROPS) + ringOf(cs)
        let plan = null
        if (/inset/.test(cs.boxShadow)) {
          const parts = rgba(cs.boxShadow).split(/,(?![^(]*\))/).map(x => x.trim()); const keep = []; let extra = ''
          for (const sh of parts) {
            const m = sh.match(/^(rgba?\([^)]+\)) (-?[\d.]+)px (-?[\d.]+)px 0px (-?[\d.]+)px inset$/)
            if (m && +m[2] === 0 && +m[3] === 0 && +m[4] > 0 && +m[4] <= 2) { const bw = Math.max(1, Math.floor(+m[4])); extra += `;border:${bw}px solid ${m[1]}` + ['top','right','bottom','left'].map(sd => `;padding-${sd}:${Math.max(0, (parseFloat(cs.getPropertyValue('padding-' + sd)) || 0) - bw)}px`).join('') }
            else if (m && +m[2] === 0 && +m[4] === 0 && Math.abs(+m[3]) > 0 && Math.abs(+m[3]) <= 2) extra += `;border-${+m[3] < 0 ? 'bottom' : 'top'}:${Math.max(1, Math.round(Math.abs(+m[3])))}px solid ${m[1]}`
            else keep.push(sh)
          }
          if (extra) st = st.replace(/box-shadow:[^;]*(?:\([^)]*\)[^;]*)*/, 'box-shadow:' + (keep.join(', ') || 'none')) + extra
        }
        // a one-column grid that centres its content is a centred stack: say it as flex, which converts cleanly
        if (/^(grid|inline-grid)$/.test(cs.display) && cs.gridTemplateColumns.trim().split(/\s+/).length <= 1 && (cs.justifyItems === 'center' || cs.alignItems === 'center')) {
          const ji = { center: 'center', start: 'flex-start', end: 'flex-end', 'flex-start': 'flex-start', 'flex-end': 'flex-end' }[cs.justifyItems] || 'stretch'
          const jc = el.children.length <= 1 ? (cs.alignItems === 'center' ? 'center' : 'flex-start') : ({ center: 'center', end: 'flex-end', 'space-between': 'space-between' }[cs.alignContent] || 'flex-start')
          st = st.replace(/display:[a-z-]+/, 'display:flex') + `;flex-direction:column;align-items:${ji};justify-content:${jc}`
        }
        else if (/^(grid|inline-grid)$/.test(cs.display)) { plan = planGrid(el, cs); if (plan) st = st.replace(/display:[a-z-]+/, 'display:flex') + ';justify-content:flex-start;align-content:flex-start;flex-wrap:nowrap' + plan.css }
        if (/url\(/.test(cs.backgroundImage)) st = st.replace(rgba(cs.backgroundImage), await bgData(rgba(cs.backgroundImage)))
        if (el.tagName === 'IMG') {
          const r = el.getBoundingClientRect(); const w = parseFloat(cs.width), h = parseFloat(cs.height)
          const pos = cs.objectPosition.split(' ').map(v => parseFloat(v) / 100)
          const d = await toData(el.currentSrc || el.src, cs.objectFit === 'cover' && w && h ? { w, h, px: isNaN(pos[0]) ? .5 : pos[0], py: isNaN(pos[1]) ? .5 : pos[1] } : null)
          if (d) c.setAttribute('src', d); c.setAttribute('alt', '')
          if (cs.objectFit === 'cover') st = st.replace(/object-fit:cover/, 'object-fit:fill')
        }
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') { const d = document.createElement('div'); d.setAttribute('style', st); d.textContent = el.tagName === 'SELECT' ? (el.selectedOptions[0] ? el.selectedOptions[0].textContent : '') : (el.value || el.getAttribute('placeholder') || ''); return d }
        // a native button centres its label; a div does not, so say it
        if (el.tagName === 'BUTTON' && /^(block|inline-block)$/.test(cs.display)) st = st.replace(/display:[a-z-]+/, 'display:flex') + ';align-items:center;justify-content:' + (/left|start/.test(cs.textAlign) ? 'flex-start' : /right|end/.test(cs.textAlign) ? 'flex-end' : 'center')
        c.setAttribute('style', st + more)
        if (el.dataset && el.dataset.capC) c.setAttribute('aria-label', '§c|' + el.dataset.capC)
        else if (el.dataset && el.dataset.capN) c.setAttribute('aria-label', '§n|' + el.dataset.capN)
        else if (el.dataset && el.dataset.capE) c.setAttribute('aria-label', '§e|' + el.dataset.capE)
        else if (el.getAttribute('aria-label')) c.setAttribute('aria-label', el.getAttribute('aria-label'))
        if (plan) {
          const bf = await pseudo(el, '::before'); if (bf) c.appendChild(bf)
          for (const a of plan.abs) { const f = await freeze(a); if (f) c.appendChild(f) }
          for (const row of plan.rows) { let host = c; if (row.css) { host = document.createElement('div'); host.setAttribute('style', row.css); c.appendChild(host) }
            for (const cell of row.cells) { if (cell.spacer !== undefined) { const sp = document.createElement('div'); sp.setAttribute('style', `flex:none;width:${cell.spacer}px;height:1px`); host.appendChild(sp); continue } const f = await freeze(cell.el, cell.more); if (!f) continue; if (cell.wrap) { const w = document.createElement('div'); w.setAttribute('style', cell.wrap); w.appendChild(f); host.appendChild(w) } else host.appendChild(f) } }
          const af = await pseudo(el, '::after'); if (af) c.appendChild(af)
          return c
        }
      }
      if (!svg) { const bf = await pseudo(el, '::before'); if (bf) c.appendChild(bf) }
      for (const k of el.childNodes) {
        const f = await freeze(k); if (f) c.appendChild(f)
      }
      if (!svg) { const af = await pseudo(el, '::after'); if (af) c.appendChild(af) }
      return c
    }
    const clsOf0 = 0
    const outs = []
    const clsOf = el => (el.getAttribute && el.getAttribute('class') || '').trim().replace(/\s+/g, ' ')
    const keyOf = el0 => { let el = el0; for (let i = 0; i < 4; i++) { const cn = clsOf(el); if ((!cn || /(^|-)fit\b/.test(cn)) && el.children.length === 1) el = el.children[0]; else break } const c = clsOf(el); return c ? c + '|' + (el.getAttribute('aria-label') || '') : '' }
    let texts = []
    // label every specimen with its component and variant name
    const clean = s => (s || '').replace(/[,=|§]/g, ' ').replace(/\s+/g, ' ').trim()
    const pageTitle = clean((document.querySelector('.pp-head h1, article.bd > header h1, article.bd h1') || {}).textContent || document.title.split(',')[0])
    const groupOf = el => { const g = el.closest('.ctl-group, .col-set-i, .bd-spec, .app-plat'); const h = g && g.querySelector(':scope > .ctl-gh, :scope > h2, :scope > h3, :scope > .app-plat-h'); return h ? clean(h.textContent) : '' }
    const modeOf = el => el.closest('.sys-glass') ? 'Glass' : /^daylight/.test((el.closest('[data-theme]') || { dataset: {} }).dataset.theme || '') ? 'Light' : 'Dark'
    const scaled = el => el.offsetWidth > 0 && Math.abs(el.getBoundingClientRect().width / el.offsetWidth - 1) > .02
    const setName = el => { const g = groupOf(el); return pageTitle + (g && g.toLowerCase() !== pageTitle.toLowerCase() ? ' / ' + g : '') }
    let marked = 0
    const NEST = [
        ['.ctl-btn', el => { const kd = ['primary', 'secondary', 'tertiary', 'text'].find(x => el.classList.contains(x)); if (!kd) return null; const K = kd[0].toUpperCase() + kd.slice(1); const txt = !!el.querySelector(':scope > span') && el.textContent.trim(); const ic = !!el.querySelector(':scope > svg[data-icon]'); const busy = el.getAttribute('aria-busy') === 'true'; let row = K; if (kd !== 'text') { if (el.classList.contains('icon')) row += ' Icon Small'; else if (el.classList.contains('sm')) row += ' Small'; else if (ic && txt) row += ' Icon and Text'; else if (ic && !txt) row += ' Icon' } return 'Buttons|Type=' + row + ', State=' + (el.classList.contains('is-pressed') ? 'Pressed' : el.disabled ? 'Disabled' : busy ? 'Loading' : 'Default') }],
        ['.app-btn', el => 'Buttons|Type=' + (el.classList.contains('secondary') ? 'Secondary' : 'Primary') + ' Icon, State=Default'],
        ['.ctl-swbtn', el => 'Switch|Variant=' + (el.getAttribute('aria-checked') === 'true' ? 'On' : 'Off')],
        ['.ctl-sw', el => 'Switch|Variant=' + (el.dataset.on === 'true' ? 'On' : 'Off')],
        ['.icc-switch', el => 'Switch|Variant=' + (el.getAttribute('aria-checked') === 'true' ? 'On' : 'Off')],
        ['.ctl-radio', el => 'Radio and Checkbox / Radio|Variant=' + (el.querySelector('input') && el.querySelector('input').checked ? 'Selected' : 'Default')],
        ['.ctl-check', el => { const i = el.querySelector('input'); return i ? 'Radio and Checkbox / Checkbox|Variant=' + (i.disabled ? 'Disabled' : i.checked ? 'Selected' : 'Default') : null }],
        ['.app-inav', el => 'Nav Bar / iOS Nav Bar|Variant=' + (el.classList.contains('bare') ? 'Status Only' : el.classList.contains('large') ? 'Large' : el.querySelector('.app-inav-back') ? 'Standard' : (el.querySelector('.app-inav-acts') && el.querySelector('.app-inav-acts').children.length ? 'Top Level' : 'Title Only'))],
        ['.app-atop', el => 'Nav Bar / Android Top App Bar|Variant=' + (el.classList.contains('large') ? 'Large' : 'Small')],
        ['.app-itab', el => 'Tab Bar / iOS Tab Bar|Variant=' + clean(el.dataset.capName || 'Home')],
        ['.app-anav', el => 'Tab Bar / Android Navigation Bar|Variant=' + clean(el.dataset.capName || 'Home')],
        ['.app-gbg', el => { if (el.classList.contains('app-gspec')) return null; const th = el.closest('[data-theme]'); const light = th && /^daylight/.test(th.dataset.theme || ''); return 'iOS Glass|Variant=' + (el.parentElement.classList.contains('app-itab-pill') ? 'Bar' : 'Button') + '|' + (light ? 'Light' : el.closest('.sys-glass') ? 'Glass' : 'Dark') }],
      ]
    const NESTX = NEST
    for (const root of (location.hash.includes('/prototype/') ? [] : document.querySelectorAll(sel))) {
      root.querySelectorAll('.tg').forEach(tg => { const heads = [...tg.querySelectorAll('.tg-r:first-child .tg-h')].map(h => clean(h.textContent)); [...tg.querySelectorAll('.tg-r')].slice(1).forEach(r => { const row = clean((r.querySelector('.tg-l') || {}).textContent); r.querySelectorAll('.tg-c').forEach((cell, j) => { const sp = cell.firstElementChild; if (sp && !(sp instanceof SVGElement)) { sp.dataset.capC = setName(tg) + '|Type=' + row + ', State=' + (heads[j] || j); marked++ } }) }) })
      root.querySelectorAll('.bd-mx').forEach(mx => { const rowsEl = [...mx.querySelectorAll(':scope > .bd-mx-r')]; const heads = [...(rowsEl[0] ? rowsEl[0].querySelectorAll('.bd-cap') : [])].map(h => clean(h.textContent)); rowsEl.slice(1).forEach(r => { const row = clean((r.querySelector('.bd-mx-l') || {}).textContent); r.querySelectorAll('.bd-mx-c').forEach((cellEl, j) => { const sp = cellEl.firstElementChild; if (sp && !(sp instanceof SVGElement) && !sp.dataset.capC) { sp.dataset.capC = setName(mx) + '|' + (row ? 'State=' + row + ', ' : '') + 'Type=' + (heads[j] || j + 1); marked++ } }) }) })
      root.querySelectorAll('.bd-var').forEach(v => { if (v.closest('.tg') || v.closest('.bd-mx') || v.querySelector('.bd-var')) return; const cap = v.querySelector(':scope > .bd-cap'); const sp = [...v.children].find(k => k !== cap && !(k instanceof SVGElement) && k.tagName !== 'IMG'); if (!sp || sp.dataset.capC) return; const n = cap ? clean(cap.textContent) : ''; sp.dataset.capC = setName(v) + '|' + (n ? 'Variant=' + n : ''); marked++ })
      // any group left without a named specimen: what sits in its stage is the component (or its variants)
      const solid = k => !(k instanceof SVGElement && (k.tagName.toLowerCase() !== 'svg' || k.getAttribute('aria-hidden') === 'true' && !/notch|dial/.test(clsOf(k)) || /defs/i.test(clsOf(k)) || !k.getBoundingClientRect().width)) && !/^(H[1-6]|P|STYLE)$/.test(k.tagName) && !k.classList.contains('ctl-gh') && !k.classList.contains('bd-cap') && !k.classList.contains('app-plat-h') && getComputedStyle(k).display !== 'none' && k.getBoundingClientRect().width > 0
      const groups = [...root.querySelectorAll('.col-set-i, .ctl-group, .app-plat')]; if (!groups.length) groups.push(root)
      const wrapper = k => { const cn = clsOf(k); return !cn || /bd-vars|bd-stage|(^|-)fit\b|bd-mxs|app-itab-set|bd-specs|ctl-groups|tp-bit|icc-wbox/.test(cn) }
      for (const g of groups) {
        const stages = [...g.querySelectorAll('.bd-stage')].filter(st => !st.querySelector('.bd-stage')); if (!stages.length) stages.push(g)
        for (const st of stages) {
          if (st.querySelector('[data-cap-c]') || st.closest('[data-cap-c]')) continue
          let host = st, kids = [...host.children].filter(solid)
          for (let i = 0; i < 5 && kids.length === 1 && wrapper(kids[0]) && kids[0].children.length; i++) { host = kids[0]; kids = [...host.children].filter(solid) }
          const name = g === root ? pageTitle : setName(st)
          if (kids.length === 1) { if (kids[0].tagName !== 'IMG') { kids[0].dataset.capC = name + '|'; marked++ } }
          else { const labs = kids.map(kd => clean(kd.dataset.capName || kd.getAttribute('aria-label') || '')); const uniq = new Set(labs).size === labs.length && labs.every(Boolean); kids.forEach((kd, i) => { if (kd.tagName === 'IMG' || kd.querySelector('[data-cap-c]')) return; kd.dataset.capC = name + '|Variant=' + (uniq ? labs[i] : String(i + 1)); marked++ }) }
        }
      }
      // parts used inside other parts: named so Figma can place an instance of the real component
      for (const [q, fn] of NEST) root.querySelectorAll(q).forEach(el => { if (el.dataset.capC || el.dataset.capN || el.closest('[data-cap-n]') || scaled(el) || getComputedStyle(el).display === 'none') return; const v = fn(el); if (v) el.dataset.capN = v.split('|').length > 2 ? v : v + '|' + modeOf(el) })
    }
    for (const root of document.querySelectorAll(sel)) {
      if (location.hash.includes('/prototype/')) {
        for (const [q, fn] of NESTX) root.querySelectorAll(q).forEach(el => { if (el.dataset.capN || el.closest('[data-cap-n]') || scaled(el) || getComputedStyle(el).display === 'none') return; const v = fn(el); if (v) el.dataset.capN = v.split('|').length > 2 ? v : v + '|' + modeOf(el) })
        root.querySelectorAll('[data-ds]').forEach(w => { const t = getComputedStyle(w).display === 'contents' || w.children.length === 1 && w.offsetWidth === w.children[0].offsetWidth ? w.children[0] : w; if (!t || w.children.length !== 1 && t !== w || scaled(t) && false) return; if (!t.dataset.capC && !t.dataset.capN) t.dataset.capE = clean(w.dataset.ds) + '|' + modeOf(t) })
      }
      if (location.hash.includes('/prototype/')) for (const [q, set] of [['.tp-status', 'Screen Furniture / Status Bar'], ['.tp-home-dots', 'Screen Furniture / Page Dots']]) root.querySelectorAll(q).forEach(el => { if (!el.dataset.capE && !el.dataset.capN && !scaled(el)) el.dataset.capE = set + '|' + modeOf(el) })
      if (location.hash.includes('/prototype/')) root.querySelectorAll('[class]').forEach(el => { if (el.dataset.capE || el.dataset.capN || el.dataset.capC || scaled(el) || el.closest('[data-cap-n]')) return; const k = keyOf(el); const set = k && SPECKEYS[k]; if (set && getComputedStyle(el).display !== 'none') el.dataset.capE = set + '|' + modeOf(el) })
      texts = []; const f = await freeze(root); if (!f) continue
      // the page behind: take the nearest solid background up the tree, so a frame is never see-through
      let bg = 'transparent'; for (let a = root.parentElement; a; a = a.parentElement) { const c = getComputedStyle(a).backgroundColor; if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) { bg = c; break } }
      f.style.position = 'relative'; f.style.margin = '0'; f.style.left = '0'; f.style.top = '0'; f.style.transform = 'none'
      const keys = location.hash.includes('/prototype/') ? [] : [...root.querySelectorAll('[data-cap-c]')].map(el => [keyOf(el), el.dataset.capC.split('|')[0]]).filter(x => x[0])
      outs.push({ title: pageTitle, keys, marked, w: Math.round(parseFloat(getComputedStyle(root).width)), h: Math.round(parseFloat(getComputedStyle(root).height)), bg, html: f.outerHTML, texts: [...new Map(texts.map(t => [t[0].toLowerCase(), t])).values()] })
    }
    return outs
  }, [sel, SPECKEYS])
  if (!got.length) { errs.push('nothing ' + j.href); continue }
  got.forEach(g => (g.keys || []).forEach(([k, set]) => { (keysOut[k] = keysOut[k] || new Set()).add(set) }))
  got.forEach((g, i) => { delete g.keys; if (j.names && !j.names[i]) return; frames.push({ sec: j.sec, grp: j.grp, label: j.names ? j.names[i] : j.label, mode: { L: 'Light', D: 'Dark', G: 'Glass' }[j.mode], route: j.href, ...g }); console.log(j.sec, j.names ? j.names[i] : j.label, j.mode, g.w + 'x' + g.h) })
}
await b.close()
const FONTS = process.env.FONTS
const face = (fam, w, file) => { const f = FONTS + '/' + file; if (!fs.existsSync(f)) return ''; const ext = file.split('.').pop(); return `@font-face{font-family:${fam};src:url(data:font/${ext};base64,${fs.readFileSync(f).toString('base64')});font-weight:${w}}` }
const css = [face('Bentley', 300, 'Bentley-Light.woff'), face('Bentley', 400, 'Bentley-Regular.woff'), face('Bentley', 600, 'Bentley-SemiBold.otf'), face("'Bentley Expanded'", 300, 'Bentley-Expanded-Light.woff'), face("'Bentley Expanded'", 400, 'Bentley-Expanded-Regular.woff')].join('\n')
fs.mkdirSync(outDir, { recursive: true })
if (Object.keys(keysOut).length) fs.writeFileSync(outDir + '/speckeys.json', JSON.stringify(Object.fromEntries(Object.entries(keysOut).filter(([, v]) => v.size === 1).map(([k, v]) => [k, [...v][0]]))))
// batches: at most 18 frames and about 30 MB each
const batches = []; let cur = [], size = 0
for (const f of frames) { if (cur.length >= 18 || size + f.html.length > 30e6) { batches.push(cur); cur = []; size = 0 } cur.push(f); size += f.html.length }
if (cur.length) batches.push(cur)
const manifest = []
batches.forEach((list, i) => {
  const maxW = Math.max(...list.map(f => f.w)) + 80
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=${maxW}"><style>${css}
html,body{margin:0;min-width:${maxW}px;background:#f0f0f0;font-family:Bentley,sans-serif}*{box-sizing:border-box}.cap{position:relative;overflow:hidden;margin:40px}</style></head><body>
${list.map(f => `<div class="cap" style="width:${f.w}px;height:${f.h}px;background:${f.bg}">${f.html}</div>`).join('\n')}
</body></html>`
  const name = 'ds' + String(i + 1).padStart(2, '0') + '.html'
  fs.writeFileSync(outDir + '/' + name, html)
  manifest.push({ file: name, mb: +(html.length / 1e6).toFixed(1), frames: list.map(f => ({ sec: f.sec, grp: f.grp, label: f.label, title: f.title, mode: f.mode, w: f.w, h: f.h, marked: f.marked })) })
})
fs.writeFileSync(outDir + '/manifest.json', JSON.stringify(manifest))
console.log('batches', manifest.map(m => m.file + ' ' + m.frames.length + 'f ' + m.mb + 'MB').join(' | '), errs.slice(0, 6))
