import React, { useEffect, useRef, useState } from 'react'
import '../ds/board.css'

// One component, one page: the title, a line on what it is for, the component (its Brand and In-Car versions
// when it has both), then the code under it with a tab per language.
// React is the component's own code. HTML is the markup the example on this page renders.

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

export default function PartPage({ part, entry = {}, shellLight }) {
  const title = entry.t || part.title
  const tabs = [part.code ? 'React' : null, 'HTML'].filter(Boolean)
  const [tab, setTab] = useState(tabs[0])
  const [html, setHtml] = useState('')
  const ex = useRef(null)
  const R = part.Render
  const pickTab = t => { setTab(t); if (t === 'HTML') setHtml(markup(ex.current)) }
  useEffect(() => { if (tabs[0] === 'HTML') { const id = setTimeout(() => setHtml(markup(ex.current)), 300); return () => clearTimeout(id) } }, [])
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>{title}</h1>{entry.d && <p className="pp-desc">{entry.d}</p>}</header>
      <div className="pp-ex" ref={ex}>
        {entry.both
          ? ['brand', 'car'].map(e => <div className="pp-v" key={e}><h2 className="pp-vh">{e === 'car' ? 'In-Car' : 'Brand'}</h2><R exp={e} shellLight={shellLight} /></div>)
          : <R exp={/^\/components\/(in-car|kombi|alerts|detox)/.test(location.hash.slice(1)) ? 'car' : 'brand'} shellLight={shellLight} />}
      </div>
      <section className="pp-codebox" aria-label={title + ', code'}>
        <div className="pp-tabs" role="tablist" aria-label="Code">{tabs.map(t => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => pickTab(t)}>{t}</button>)}</div>
        <div role="tabpanel"><Code code={tab === 'React' ? part.code : (html || 'Rendering')} /></div>
      </section>
    </article>
  )
}
