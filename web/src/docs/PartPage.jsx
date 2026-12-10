import React, { useState } from 'react'
import '../ds/board.css'

// One component, one page: tabs at the top, the title, then the component as it is drawn in Figma, and its code.
function Code({ code }) {
  const [ok, setOk] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(code); setOk(true); setTimeout(() => setOk(false), 1600) } catch (e) { setOk(false) } }
  return <div className="pp-code"><button className="pp-copy" onClick={copy} aria-live="polite">{ok ? 'Copied' : 'Copy'}</button><pre tabIndex={0}><code>{code}</code></pre></div>
}
export default function PartPage({ part, exp, shellLight }) {
  const tabs = ['Examples', part.code ? 'Code' : null].filter(Boolean)
  const [tab, setTab] = useState(tabs[0])
  const R = part.Render
  return (
    <article className="bd pp">
      <div className="pp-tabs" role="tablist" aria-label={part.title}>{tabs.map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>
      <header><h1>{part.title}</h1></header>
      {tab === 'Examples' && <div className="pp-ex" role="tabpanel"><R exp={exp} shellLight={shellLight} /></div>}
      {tab === 'Code' && <div role="tabpanel"><Code code={part.code} /></div>}
    </article>
  )
}
