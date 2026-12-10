import React, { useState } from 'react'
import '../ds/board.css'

// One component, one page: the title, the Examples and Code switch, then the component in its stage, or its code.
// The switch is the same segmented control as the theme switch at the top right.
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
      <header><h1>{part.title}</h1></header>
      {tabs.length > 1 && <div className="pp-tabs" role="tablist" aria-label={part.title}>{tabs.map(t => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>}
      {tab === 'Examples' && <div className="pp-ex" role="tabpanel"><R exp={exp} shellLight={shellLight} /></div>}
      {tab === 'Code' && <div role="tabpanel"><Code code={part.code} /></div>}
    </article>
  )
}
