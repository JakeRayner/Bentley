// Freeze the design system pages of the built site into self-contained HTML for html_to_figma, in batches.
// Every specimen carries a tiny marker text ("§c|Set name|Variant|w|h") as its first child and every library icon
// is preceded by one ("§i|Icon name|w|h"), so the Figma side can turn them into components and library instances.
// usage: node freeze-labelled.mjs outDir [section filter regex]   (env: BASE, W, FONTS, JOBS=jobs-car.json|jobs-rest.json for the examples)
// Then post each batch to html_to_figma and run process.js on the imported frames (use_figma).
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
const MODES = { Foundations: ['L'], Components: ['L', 'D', 'G'], 'Vehicle Components|In-Car': ['D', 'G'], 'Vehicle Components|App': ['L', 'D', 'G'], 'Brand Components': ['L', 'D', 'G'] }
const SKIP = /foundations\/(icons|logos)$/
const jobs = process.env.JOBS ? JSON.parse(fs.readFileSync(process.env.JOBS, 'utf8')) : []
if (!process.env.JOBS) for (const n of nav) { if (n.sec === 'Examples' || SKIP.test(n.href)) continue; const key = Object.keys(MODES).find(k => k === n.sec || k === n.sec + '|' + n.grp); if (!key) continue; if (only && !new RegExp(only).test(n.sec + '|' + n.grp + '|' + n.href)) continue; for (const m of MODES[key]) jobs.push({ ...n, mode: m }) }
const frames = []
for (const j of jobs) {
  await p.goto(BASE + '#' + j.href, { waitUntil: 'load' }); await p.waitForTimeout(700)
  const lab = { L: 'Light', D: 'Dark', G: '"Bentley Glass"' }[j.mode]
  await p.locator(`button[aria-label=${lab}]:visible`).first().click().catch(() => errs.push('mode ' + j.href))
  await p.waitForTimeout(500)
  if (j.clicks) { await p.locator('button', { hasText: /^Off$/ }).first().click().catch(() => {}); for (const c of j.clicks) await p.locator('.pp-bar button', { hasText: new RegExp('^' + c + '$') }).first().click().catch(() => errs.push('click ' + c)) }
  await p.waitForTimeout(900)
  // lazy images never load while off screen: make them eager, and never wait more than a few seconds for one
  await p.evaluate(() => Promise.all([...document.images].map(i => { i.loading = 'eager'; const src = i.src; if (!i.complete) { i.src = ''; i.src = src } return Promise.race([i.decode ? i.decode().catch(() => {}) : 0, new Promise(r => setTimeout(r, 6000))]) })))
  const sel = j.sel || await p.evaluate(() => document.querySelector('.pp-ex:not(.sfd-w)') ? '.pp-ex:not(.sfd-w)' : 'main article.bd, main article')
  const got = await p.evaluate(async (sel) => {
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
    const style = (cs, props, extra = '') => rgba(props.map(k => { const v = cs.getPropertyValue(k); return v && v !== 'normal' || k === 'line-height' ? `${k}:${v}` : '' }).filter(Boolean).join(';')) + extra
    const bgData = async v => { const urls = [...v.matchAll(/url\("([^"]+)"\)/g)].map(m => m[1]); for (const u of urls) { if (u.startsWith('data:')) continue; const d = await toData(u); if (d) v = v.replace(u, d) } return v }
    const pseudo = async (el, pe) => {
      const cs = getComputedStyle(el, pe); const ct = cs.content
      if (!ct || ct === 'none' || ct === 'normal' || cs.display === 'none') return null
      const s = document.createElement('span'); let st = style(cs, PROPS)
      if (/url\(/.test(cs.backgroundImage)) st = st.replace(cs.backgroundImage, await bgData(cs.backgroundImage))
      s.setAttribute('style', st); const txt = ct.replace(/^"|"$/g, ''); if (txt && !/^(counter|attr|url)/.test(ct)) s.textContent = txt
      return s
    }
    const MK = 'position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;font-size:1px;line-height:1px;color:rgba(0,0,0,0.02);white-space:nowrap;font-family:Bentley;font-weight:300'
    const marker = txt => { const m = document.createElement('span'); m.setAttribute('style', MK); m.textContent = txt; return m }
    const freeze = async el => {
      if (el.nodeType === 3) { const t = el.nodeValue.replace(/\s+/g, ' ').trim(); if (t && el.parentElement) { const pc = getComputedStyle(el.parentElement); const fam = /Expanded/.test(pc.fontFamily) ? 'E' : 'B'; const w = +pc.fontWeight >= 600 ? 6 : +pc.fontWeight >= 400 ? 4 : 3; if (fam + w !== 'B3') texts.push([t.slice(0, 60), fam + w]) } return document.createTextNode(el.nodeValue) }
      if (el.nodeType !== 1) return null
      const cs = getComputedStyle(el)
      const svg = el instanceof SVGElement
      if (!svg && cs.display === 'none') return null
      if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return null
      const c = svg ? document.createElementNS('http://www.w3.org/2000/svg', el.tagName) : document.createElement(el.tagName === 'BUTTON' || el.tagName === 'A' || el.tagName === 'FIGURE' || el.tagName === 'FIGCAPTION' ? 'div' : el.tagName)
      if (svg) {
        for (const a of el.attributes) if (a.name !== 'class' && a.name !== 'style' && !a.name.startsWith('aria-') && a.name !== 'role' && !a.name.startsWith('data-')) c.setAttribute(a.name, a.value)
        if (el.tagName.toLowerCase() === 'svg' && el.dataset && el.dataset.icon) c.setAttribute('aria-label', '§i|' + el.dataset.icon)
        if (el.tagName.toLowerCase() === 'svg') c.setAttribute('style', style(cs, ['display','position','top','right','bottom','left','width','height','margin-top','margin-right','margin-bottom','margin-left','opacity','transform','transform-origin','overflow-x','overflow-y','color','flex-shrink','filter']))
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
        let st = style(cs, PROPS)
        if (/inset/.test(cs.boxShadow)) {
          const parts = rgba(cs.boxShadow).split(/,(?![^(]*\))/).map(x => x.trim()); const keep = []; let extra = ''
          for (const sh of parts) {
            const m = sh.match(/^(rgba?\([^)]+\)) (-?[\d.]+)px (-?[\d.]+)px 0px (-?[\d.]+)px inset$/)
            if (m && +m[2] === 0 && +m[3] === 0 && +m[4] > 0 && +m[4] <= 2) extra += `;border:${Math.max(1, Math.round(+m[4]))}px solid ${m[1]}`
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
        c.setAttribute('style', st)
        if (el.dataset && el.dataset.capC) c.setAttribute('aria-label', '§c|' + el.dataset.capC)
        else if (el.getAttribute('aria-label')) c.setAttribute('aria-label', el.getAttribute('aria-label'))
      }
      if (!svg) { const bf = await pseudo(el, '::before'); if (bf) c.appendChild(bf) }
      for (const k of el.childNodes) {
        const f = await freeze(k); if (f) c.appendChild(f)
      }
      if (!svg) { const af = await pseudo(el, '::after'); if (af) c.appendChild(af) }
      return c
    }
    const outs = []
    let texts = []
    // label every specimen with its component and variant name
    const clean = s => (s || '').replace(/[,=|§]/g, ' ').replace(/\s+/g, ' ').trim()
    const pageTitle = clean((document.querySelector('.pp-head h1, article.bd > header h1, article.bd h1') || {}).textContent || document.title.split(',')[0])
    const groupOf = el => { const g = el.closest('.ctl-group, .col-set-i, .bd-spec'); const h = g && g.querySelector(':scope > .ctl-gh, :scope > h2, :scope > h3'); return h ? clean(h.textContent) : '' }
    const setName = el => { const g = groupOf(el); return pageTitle + (g && g.toLowerCase() !== pageTitle.toLowerCase() ? ' / ' + g : '') }
    let marked = 0
    for (const root of (location.hash.includes('/prototype/') ? [] : document.querySelectorAll(sel))) {
      root.querySelectorAll('.tg').forEach(tg => { const heads = [...tg.querySelectorAll('.tg-r:first-child .tg-h')].map(h => clean(h.textContent)); [...tg.querySelectorAll('.tg-r')].slice(1).forEach(r => { const row = clean((r.querySelector('.tg-l') || {}).textContent); r.querySelectorAll('.tg-c').forEach((cell, j) => { const sp = cell.firstElementChild; if (sp && !(sp instanceof SVGElement)) { sp.dataset.capC = setName(tg) + '|Type=' + row + ', State=' + (heads[j] || j); marked++ } }) }) })
      root.querySelectorAll('.bd-var').forEach(v => { if (v.closest('.tg') || v.querySelector('.bd-var')) return; const cap = v.querySelector(':scope > .bd-cap'); const sp = [...v.children].find(k => k !== cap && !(k instanceof SVGElement) && k.tagName !== 'IMG'); if (!sp || sp.dataset.capC) return; const n = cap ? clean(cap.textContent) : ''; sp.dataset.capC = setName(v) + '|' + (n ? 'Variant=' + n : ''); marked++ })
      if (!marked) { const st = root.querySelector('.bd-stage'); const sp = st && [...st.children].find(k => !(k instanceof SVGElement) && k.tagName !== 'IMG' && getComputedStyle(k).display !== 'none'); if (sp && st.children.length <= 2) { sp.dataset.capC = pageTitle + '|'; marked++ } }
    }
    for (const root of document.querySelectorAll(sel)) {
      texts = []; const f = await freeze(root); if (!f) continue
      // the page behind: take the nearest solid background up the tree, so a frame is never see-through
      let bg = 'transparent'; for (let a = root.parentElement; a; a = a.parentElement) { const c = getComputedStyle(a).backgroundColor; if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) { bg = c; break } }
      f.style.position = 'relative'; f.style.margin = '0'; f.style.left = '0'; f.style.top = '0'; f.style.transform = 'none'
      outs.push({ title: pageTitle, marked, w: Math.round(parseFloat(getComputedStyle(root).width)), h: Math.round(parseFloat(getComputedStyle(root).height)), bg, html: f.outerHTML, texts: [...new Map(texts.map(t => [t[0].toLowerCase(), t])).values()] })
    }
    return outs
  }, sel)
  if (!got.length) { errs.push('nothing ' + j.href); continue }
  got.forEach((g, i) => { if (j.names && !j.names[i]) return; frames.push({ sec: j.sec, grp: j.grp, label: j.names ? j.names[i] : j.label, mode: { L: 'Light', D: 'Dark', G: 'Glass' }[j.mode], route: j.href, ...g }); console.log(j.sec, j.names ? j.names[i] : j.label, j.mode, g.w + 'x' + g.h) })
}
await b.close()
const FONTS = process.env.FONTS
const face = (fam, w, file) => { const f = FONTS + '/' + file; if (!fs.existsSync(f)) return ''; const ext = file.split('.').pop(); return `@font-face{font-family:${fam};src:url(data:font/${ext};base64,${fs.readFileSync(f).toString('base64')});font-weight:${w}}` }
const css = [face('Bentley', 300, 'Bentley-Light.woff'), face('Bentley', 400, 'Bentley-Regular.woff'), face('Bentley', 600, 'Bentley-SemiBold.otf'), face("'Bentley Expanded'", 300, 'Bentley-Expanded-Light.woff'), face("'Bentley Expanded'", 400, 'Bentley-Expanded-Regular.woff')].join('\n')
fs.mkdirSync(outDir, { recursive: true })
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
