import React, { useEffect, useRef, useState } from 'react'
import '../ds/board.css'
import { Icon } from '../icons.jsx'

// One component, one page, top to bottom: the title, a line on what it is for, the switches (light or dark,
// then Brand or In-Car, then Component or Example), the component, then the code with a tab per language.
// Component = the raw control with placeholder words. Example = the control in a use case.
// React is the component's own code. HTML is the markup the example on this page renders.
//
// In-Car is dark only, so choosing it turns the page dark and the sun goes back to Brand: the component then sits
// straight on the page, laid out and sized as the Brand version; only the styling changes.
// Brand or In-Car: a part that has both versions sets `themes: true` on its PARTS entry. The page then shows the
// Brand | In-Car switch (second, between light and dark and Component and Example) and hands the choice to the
// part as `exp` ('brand' or 'car'); the part draws only that version. In-Car is dark only, so while it is chosen
// the part gets shellLight false and sits on the in-car black, whatever the light and dark switch says.
// Parts without `themes` get exp 'car' on the in-car only boards and 'brand' everywhere else, and no switch.

const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i
function pretty(node, depth = 0) {
  const pad = '  '.repeat(depth)
  if (node.nodeType === 3) { const t = node.textContent.replace(/\s+/g, ' ').trim(); return t ? pad + t + '\n' : '' }
  if (node.nodeType !== 1) return ''
  const tag = node.tagName.toLowerCase()
  const attrs = [...node.attributes].filter(a => a.name !== 'style' && !a.name.startsWith('data-react')).map(a => a.value === '' ? ` ${a.name}` : ` ${a.name}="${a.value}"`).join('')
  if (tag === 'svg') return `${pad}<svg${attrs}>…</svg>\n`
  if (VOID.test(tag)) return `${pad}<${tag}${attrs}>\n`
  const kids = [...node.childNodes]
  if (kids.length === 1 && kids[0].nodeType === 3) return `${pad}<${tag}${attrs}>${kids[0].textContent.trim()}</${tag}>\n`
  return `${pad}<${tag}${attrs}>\n${kids.map(k => pretty(k, depth + 1)).join('')}${pad}</${tag}>\n`
}
function markup(root) {
  if (!root) return ''
  const stage = root.querySelector('.bd-stage') || root
  const els = [...stage.querySelectorAll(':scope > .bd-vars .bd-var > :first-child, :scope > .bd-var > :first-child')]
  const pick = els.length ? els.slice(0, 3) : [...stage.children].slice(0, 1)
  return pick.map(n => pretty(n)).join('\n').trim()
}

function Code({ code }) {
  const [ok, setOk] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(code); setOk(true); setTimeout(() => setOk(false), 1600) } catch (e) { setOk(false) } }
  return <div className="pp-code"><button className="pp-copy" onClick={copy} aria-live="polite">{ok ? 'Copied' : 'Copy'}</button><pre tabIndex={0}><code>{code}</code></pre></div>
}

const VIEWS = ['Component', 'Example']
const EXPS = [['brand', 'Brand'], ['car', 'Vehicle']]
const CAR_ONLY = /^\/components\/(in-car|kombi|alerts|detox|collections)/
export default function PartPage({ part, entry = {}, shellLight, setLight, glass, setGlass, partExp, setPartExp }) {
  const title = entry.t || part.title
  const tabs = [part.code ? 'React' : null, 'HTML'].filter(Boolean)
  const [tab, setTab] = useState(tabs[0])
  const [view, setView] = useState(VIEWS[0])
  const [html, setHtml] = useState('')
  // the choice lives in the shell when it hands one down, so it holds from one component page to the next
  const [own, setOwn] = useState('brand')
  const ex = useRef(null)
  // `themes` on the part decides. Until a part says either way, the old catalogue flag `both` counts as themes.
  const themed = part.themes === true || (part.themes === undefined && entry.both === true)
  const carOnly = CAR_ONLY.test(location.hash.slice(1))
  const pick = partExp || own, setPick = setPartExp || setOwn
  const exp = themed ? (pick === 'car' ? 'car' : 'brand') : carOnly ? 'car' : 'brand'
  const car = themed && exp === 'car'
  const lit = car ? false : shellLight
  const R = view === 'Example' && part.Example ? part.Example : part.Render
  const raw = part.raw && view === 'Component' ? true : undefined
  // the HTML tab shows what is on the page now, so it follows the view and the themes
  useEffect(() => { if (tab !== 'HTML') return undefined; const id = setTimeout(() => setHtml(markup(ex.current)), 120); return () => clearTimeout(id) }, [tab, view, shellLight, glass, exp])
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>{title}</h1>{entry.d && <p className="pp-desc">{entry.d}</p>}</header>
      <div className="pp-bar">
        <div className="pp-seg" role="group" aria-label="Light, dark or glass">
          <button type="button" aria-pressed={!!shellLight} aria-label="Light" title="Light (L)" onClick={() => { if (setLight) setLight(true); if (themed && exp === 'car') setPick('brand') }}><Icon name="sun" size={18} /></button>
          <button type="button" aria-pressed={!shellLight && !glass} aria-label="Dark" title="Dark (L)" onClick={() => setLight && setLight(false)}><Icon name="moon" size={18} /></button>
          {setGlass && <button type="button" aria-pressed={!!glass} aria-label="Glass" title="Glass (G)" onClick={setGlass}><Icon name="crystal" size={18} /></button>}
        </div>
        {themed && (
          <div className="pp-seg" role="group" aria-label="Brand or Vehicle">
            {EXPS.map(([id, l]) => <button key={id} type="button" aria-pressed={exp === id} onClick={() => { setPick(id); if (setLight) setLight(id !== 'car') }}>{l}</button>)}
          </div>
        )}
        {part.Example && (
          <div className="pp-seg" role="group" aria-label="Component or example">
            {VIEWS.map(v => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}
          </div>
        )}
      </div>
      <div className={'pp-ex' + (car ? ' pp-car' : '')} data-theme={car ? 'bentley' : undefined} ref={ex}>
        <R key={exp + (car && shellLight ? '-panel' : '')} exp={exp} shellLight={lit} raw={raw} />
      </div>
      <section className="pp-codebox" aria-label={title + ', code'}>
        <div className="pp-tabs" role="tablist" aria-label="Code">{tabs.map(t => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>
        <div role="tabpanel"><Code code={tab === 'React' ? (view === 'Example' && part.exCode ? part.exCode : part.code) : (html || 'Rendering')} /></div>
      </section>
    </article>
  )
}
