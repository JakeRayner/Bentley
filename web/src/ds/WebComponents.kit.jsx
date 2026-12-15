import React from 'react'
import './board.css'
import './Controls.css'
import './WebComponents.css'
import { Vars, Var, Spec } from './Controls.kit.jsx'
import { Wings } from './WebComponents.logo.jsx'

// Shared by the Web Components and Configurator Components pages.
// Page layout (specimens, stages, variants, captions) is the shared pattern: board.css and Controls.kit.jsx.
export { Wings, Vars, Var }

// The web components use the design system Button (Controls: ctl-btn), never a button of their own.
// kind: primary, secondary, link (the Text button), ondark (Secondary on dark, for buttons over imagery).
// The span names the Brand theme the button takes its colours from: dark over imagery, the page theme otherwise.
export function WBtn({ kind = 'secondary', small, block, children, ...rest }) {
  const dark = kind === 'ondark'
  const k = dark ? 'secondary' : kind === 'link' ? 'text' : kind
  return (
    <span className="ctl-stage ctl-brand wc-dsbtn" data-theme={dark ? 'bentley' : undefined}>
      <button type="button" className={'ctl-btn ' + k + (small ? ' sm' : ' lg') + (block ? ' full' : '')} {...rest}><span>{children}</span></button>
    </span>
  )
}

// The stage a part sits in: the soft shadow box, as wide as its content.
// It names the theme again so every token inside is the design token, free of the site shell's own tweaks.
// fill: the part is fluid, so the stage takes the width of the page and the part fills it, up to its 1440 design width.
//   min: the narrowest the part's desktop layout holds (1024 unless given). On a narrower page the stage scrolls sideways.
// scroll: the part is a fixed 1440 design, wider than the page, so the stage scrolls sideways within itself.
// dark: the part is drawn on black in both themes.
// 16 Dec 21:30 (Jake): web components never scroll sideways. The stage fits the page width, margins included:
// when the part's design width is wider than the stage, the whole part is shown smaller (CSS zoom, so layout follows).
export function Stage({ shellLight, fill, min, scroll, dark, children }) {
  const ref = React.useRef(null), inner = React.useRef(null)
  const [z, setZ] = React.useState(1)
  React.useLayoutEffect(() => {
    const st = ref.current, el = inner.current
    if (!st || !el) return undefined
    const fit = () => {
      el.style.zoom = 1
      const cs = getComputedStyle(st), avail = st.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const need = el.scrollWidth
      const k = need > avail + 1 ? Math.max(.2, avail / need) : 1
      el.style.zoom = k; setZ(k)
    }
    fit()
    const ro = new ResizeObserver(fit); ro.observe(st)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={ref} className={'bd-stage wc-r wc-fit' + (fill ? ' wc-fill' : '') + (scroll ? ' wc-scroll' : '')} data-theme={dark || shellLight === false ? 'bentley' : 'daylight'}
      style={fill && min ? { '--wc-min': min + 'px' } : undefined} data-zoom={z < 1 ? z.toFixed(2) : undefined}>
      <div ref={inner} className="wc-fit-in">{children}</div>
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
