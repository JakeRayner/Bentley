import React from 'react'
import './board.css'
import './WebComponents.css'
import { Vars, Var, Spec } from './Controls.kit.jsx'
import { Wings } from './WebComponents.logo.jsx'

// Shared by the Web Components and Configurator Components pages.
// Page layout (specimens, stages, variants, captions) is the shared pattern: board.css and Controls.kit.jsx.
export { Wings, Vars, Var }

// Web / Button. kind: primary, secondary, ondark, link.
export function WBtn({ kind = 'secondary', small, block, children, ...rest }) {
  return <button type="button" className={'wc-btn ' + kind + (small ? ' sm' : '') + (block ? ' block' : '')} {...rest}>{children}</button>
}

// The stage a part sits in: the soft shadow box, as wide as its content.
// It names the theme again so every token inside is the design token, free of the site shell's own tweaks.
// fill: the part is fluid, so the stage takes the width of the page and the part fills it, up to its 1440 design width.
//   min: the narrowest the part's desktop layout holds (1024 unless given). On a narrower page the stage scrolls sideways.
// scroll: the part is a fixed 1440 design, wider than the page, so the stage scrolls sideways within itself.
// dark: the part is drawn on black in both themes.
export function Stage({ shellLight, fill, min, scroll, dark, children }) {
  return (
    <div className={'bd-stage wc-r' + (fill ? ' wc-fill' : '') + (scroll ? ' wc-scroll' : '')} data-theme={dark || shellLight === false ? 'bentley' : 'daylight'}
      style={fill && min ? { '--wc-min': min + 'px' } : undefined}>
      {children}
    </div>
  )
}

// The board page: the page title, then every part in board order under its group title, each a specimen.
export function Board({ title, parts, exp, shellLight }) {
  const groups = []
  parts.forEach(p => { const g = groups.find(x => x[0] === p.group); if (g) g[1].push(p); else groups.push([p.group, [p]]) })
  return (
    <article className="bd">
      <header><h1>{title}</h1></header>
      {groups.map(([group, list]) => (
        <section className="bd-sec" key={group}>
          <h2 className="bd-h">{group}</h2>
          <div className="bd-specs">
            {list.map(p => (
              <Spec key={p.id} title={p.label || p.title} wide={p.wide} id={'part-' + p.id} data-part={p.id}>
                <p.Render exp={exp} shellLight={shellLight} />
              </Spec>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
