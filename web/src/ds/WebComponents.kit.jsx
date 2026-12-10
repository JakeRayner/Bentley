import React from 'react'
import './board.css'
import './WebComponents.css'
import { Wings } from './WebComponents.logo.jsx'

// Shared by the Web Components and Configurator Components pages.
export { Wings }

// Web / Button. kind: primary, secondary, ondark, link.
export function WBtn({ kind = 'secondary', small, block, children, ...rest }) {
  return <button type="button" className={'wc-btn ' + kind + (small ? ' sm' : '') + (block ? ' block' : '')} {...rest}>{children}</button>
}

// The root of every part. wide: the part is wider than the page, so it scrolls sideways at its real size.
// It names the theme again so every token inside is the design token, free of the site shell's own tweaks.
export function Stage({ wide, shellLight, children }) {
  return <div className={'wc-r' + (wide ? ' bd-scroll' : '')} data-theme={shellLight === false ? 'bentley' : 'daylight'}>{children}</div>
}

// Variants side by side, as a Figma component set lays them out.
export function VariantSet({ cols = 2, children }) {
  return <div className="wc-set" style={{ '--wc-cols': cols }}>{children}</div>
}

// The board page: the page title, then every part in board order under its section title.
export function Board({ title, parts, gap = 96, exp, shellLight }) {
  const groups = []
  parts.forEach(p => { const g = groups.find(x => x[0] === p.group); if (g) g[1].push(p); else groups.push([p.group, [p]]) })
  return (
    <article className="bd">
      <header><h1>{title}</h1></header>
      {groups.map(([group, list]) => (
        <section className="bd-sec" key={group}>
          <h2>{group}</h2>
          <div className="wc-grid" style={{ '--wc-gap': gap + 'px' }}>
            {list.map(p => (
              <div className="wc-part" key={p.id} id={'part-' + p.id}>
                <h3 className="wc-name">{p.label || p.title}</h3>
                <p.Render exp={exp} shellLight={shellLight} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
