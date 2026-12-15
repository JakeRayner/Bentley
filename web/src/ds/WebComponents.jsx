import React, { useId, useState } from 'react'
import { Icon, PlusMinus } from '../icons.jsx'
import { Board, Stage, Vars, Var, WBtn, Wings } from './WebComponents.kit.jsx'
import './board.css'
import './WebComponents.css'
import { ImageStack, ImageMosaic, FrostedPanel, FeatureStack, IMG } from './WebImagery.jsx'

// Web components, built live after the Figma board "10 Web components" (light 118:1615, dark 408:24928).
// Brand only. Light and dark come from the tokens with the same markup.
// Each part is a stage with its variants named as in Figma. Parts keep their real size: the 1440 designs with fixed
// measures (header, footer, feature split) sit in a stage that scrolls sideways; the fluid ones fill the stage.
const NAV = ['Models', 'Culture', 'Collaborations', 'Your Bentley', 'About']
const ANCHORS = ['The Range', 'Torcal S', 'Torcal', 'Accessories', 'Ownership']
const FOOT = [
  ['Models', ['Torcal', 'Bentayga', 'Flying Spur', 'Supersports', 'Continental GT', 'Mulliner', 'Pre-Owned']],
  ['Your Bentley', ['Services', 'Technology', 'Accessories', 'Connected Car Support']],
  ['Culture & Lifestyle', ['Latest Articles', 'Collaborations']],
  ['About', ['News', 'History and Heritage', 'People and Expertise', 'Factory Tours']],
  ['Corporate', ['Corporate Strategy', 'Sustainability', 'Governance and Risk']],
]
const Lnk = ({ end, children }) => <button type="button" className={'wc-lnk' + (end ? ' end' : '')}>{children}</button>
const tone = (shellLight, onDark) => (onDark || shellLight === false ? 'negative' : 'positive')
const cap = s => s[0].toUpperCase() + s.slice(1)

// ---- Web / Header: Theme (Light, Transparent) by Breakpoint (Desktop, Tablet, Mobile) ----
export function Header({ theme = 'light', breakpoint = 'desktop', shellLight }) {
  const onDark = theme === 'transparent'
  const name = `${theme} ${breakpoint}`
  const cta = <WBtn kind={onDark ? 'ondark' : 'secondary'} small block={breakpoint === 'mobile'}>Request test drive</WBtn>
  if (breakpoint === 'mobile') return (
    <div className={'wc-hdr mobile ' + theme}>
      {cta}
      <div className="wc-hdr-row">
        <nav aria-label={'Main, ' + name}><Lnk>Models</Lnk></nav>
        <span className="wc-hdr-logo"><Wings tone={tone(shellLight, onDark)} width={84} /></span>
        <Lnk end>Menu<Icon name="menu" size={16} /></Lnk>
      </div>
    </div>
  )
  return (
    <div className={'wc-hdr ' + breakpoint + ' ' + theme}>
      <nav className="wc-hdr-l" aria-label={'Main, ' + name}>
        {breakpoint === 'desktop' ? NAV.map(n => <Lnk key={n}>{n}</Lnk>) : <><Lnk>Models</Lnk><Lnk><Icon name="menu" size={16} />Menu</Lnk></>}
      </nav>
      <span className="wc-hdr-logo"><Wings tone={tone(shellLight, onDark)} width={110} /></span>
      <div className="wc-hdr-r">
        {cta}
        {breakpoint === 'desktop' && <><Lnk>Configurator</Lnk><Lnk>Locate dealer</Lnk></>}
      </div>
    </div>
  )
}
function HeaderPart({ shellLight }) {
  const set = b => ['light', 'transparent'].map(t => <Var key={t + b} name={cap(t) + ', ' + cap(b)}><Header theme={t} breakpoint={b} shellLight={shellLight} /></Var>)
  return (
    <Stage scroll shellLight={shellLight}>
      <Vars col>
        {set('desktop')}
        {set('tablet')}
        <Vars>{set('mobile')}</Vars>
      </Vars>
    </Stage>
  )
}

// ---- Web / Menu ----
function Menu({ breakpoint = 'mobile' }) {
  return (
    <nav className={'wc-menu ' + breakpoint} aria-label="Menu">
      <div className="wc-menu-close"><button type="button" aria-label="Close menu"><Icon name="close" size={16} /></button></div>
      <ul>
        {['Culture', 'Collaborations', 'Your Bentley', 'About Bentley'].map(n => <li key={n}><button type="button" className="wc-menu-item">{n}</button></li>)}
      </ul>
      <div className="wc-menu-rule" />
      <ul>
        <li><button type="button" className="wc-menu-item wc-ic"><Icon name="sliders" />Configurator</button></li>
        <li><button type="button" className="wc-menu-item wc-ic"><Icon name="pin" />Locate dealer</button></li>
      </ul>
    </nav>
  )
}
// Desktop menu (16 Dec 21:30): opened from the header, it runs the full page width. The main links on the left,
// the open link's pages beside them, the two actions and a picture on the right. Mobile keeps the single list.
const SUB = { Culture: ['Latest Articles', 'Collaborations'], Collaborations: ['Mulliner', 'Partners'], 'Your Bentley': ['Services', 'Technology', 'Accessories', 'Connected Car Support'], 'About Bentley': ['News', 'History and Heritage', 'People and Expertise', 'Factory Tours'] }
function DesktopMenu({ shellLight }) {
  const [open, setOpen] = useState('Your Bentley')
  return (
    <nav className="wc-dmenu" aria-label="Menu, desktop">
      <div className="wc-dmenu-top"><Wings tone={shellLight === false ? 'negative' : 'positive'} width={110} /><button type="button" aria-label="Close menu"><Icon name="close" size={16} /></button></div>
      <div className="wc-dmenu-cols">
        <ul className="wc-dmenu-main">{Object.keys(SUB).map(n => <li key={n}><button type="button" className="wc-menu-item" aria-expanded={open === n} onClick={() => setOpen(n)}>{n}<Icon name="chevronRight" size={16} /></button></li>)}</ul>
        <ul className="wc-dmenu-sub" aria-label={open}>{SUB[open].map(n => <li key={n}><button type="button" className="wc-dmenu-link">{n}</button></li>)}</ul>
        <div className="wc-dmenu-side">
          <img src={IMG.front[0]} alt={IMG.front[1]} loading="lazy" />
          <button type="button" className="wc-menu-item wc-ic"><Icon name="sliders" />Configurator</button>
          <button type="button" className="wc-menu-item wc-ic"><Icon name="pin" />Locate dealer</button>
        </div>
      </div>
    </nav>
  )
}
const MenuPart = ({ shellLight }) => <Stage fill min={1024} shellLight={shellLight}><Vars col><Var name="Desktop"><DesktopMenu shellLight={shellLight} /></Var><Var name="Mobile"><Menu breakpoint="mobile" /></Var></Vars></Stage>

// ---- Web / Anchor nav: Desktop, Mobile ----
export function AnchorNav({ breakpoint = 'desktop', current, onChange }) {
  return (
    <nav className={'wc-anchor ' + breakpoint} aria-label={'On this page, ' + breakpoint}>
      {ANCHORS.map(a => <button type="button" key={a} aria-current={current === a} onClick={() => onChange(a)}>{a}</button>)}
    </nav>
  )
}
function AnchorNavPart({ shellLight }) {
  const [current, setCurrent] = useState(ANCHORS[0])
  return (
    <Stage fill shellLight={shellLight}>
      <Vars>
        <Var name="Desktop"><AnchorNav breakpoint="desktop" current={current} onChange={setCurrent} /></Var>
        <Var name="Mobile"><AnchorNav breakpoint="mobile" current={current} onChange={setCurrent} /></Var>
      </Vars>
    </Stage>
  )
}

// ---- Web / Footer: Desktop, Mobile. On mobile each column is a heading that opens its links. ----
export function Footer({ breakpoint = 'desktop', shellLight }) {
  const [open, setOpen] = useState('')
  const mobile = breakpoint === 'mobile'
  const logo = <Wings tone={tone(shellLight)} width={96} />
  return (
    <div className={'wc-foot ' + breakpoint}>
      <nav className="wc-foot-util" aria-label={'Footer shortcuts, ' + breakpoint}>
        {mobile && logo}
        <Lnk>Newsletter</Lnk><Lnk>Configurator</Lnk>
        {!mobile && logo}
        <Lnk>Locate dealer</Lnk><Lnk>Download brochure</Lnk>
      </nav>
      <div className="wc-foot-rule" />
      <div className="wc-foot-cols">
        {FOOT.map(([h, items]) => (
          <div className="wc-foot-col" key={h}>
            <h4>{mobile ? <button type="button" aria-expanded={open === h} onClick={() => setOpen(open === h ? '' : h)}>{h}</button> : h}</h4>
            {(!mobile || open === h) && <ul>{items.map(x => <li key={x}><button type="button">{x}</button></li>)}</ul>}
          </div>
        ))}
      </div>
      <p className="wc-foot-legal">© Copyright Bentley Motors 2026</p>
    </div>
  )
}
function FooterPart({ shellLight }) {
  return (
    <Stage scroll shellLight={shellLight}>
      <Vars col>
        <Var name="Desktop"><Footer breakpoint="desktop" shellLight={shellLight} /></Var>
        <Var name="Mobile"><Footer breakpoint="mobile" shellLight={shellLight} /></Var>
      </Vars>
    </Stage>
  )
}

// ---- Web / Hero: Desktop, Mobile ----
export function Hero({ breakpoint = 'desktop', image = 'hero', title = 'The Torcal Range', sub = 'A new world of automotive craft', action = 'Discover' }) {
  return (
    <div className={'wc-hero ' + breakpoint}>
      <img src={IMG[image][0]} alt={IMG[image][1]} width="1920" height="823" />
      <div className="wc-hero-txt">
        <h4 className="wc-hero-t">{title}</h4>
        <p className="wc-hero-s">{sub}</p>
        <WBtn kind="ondark">{action}</WBtn>
      </div>
    </div>
  )
}
// Desktop then Mobile, each named, one under the other: Desktop keeps its full design width (1440).
const ByBreakpoint = ({ shellLight, Part }) => (
  <Stage fill shellLight={shellLight}>
    <Vars col>
      <Var name="Desktop"><Part breakpoint="desktop" /></Var>
      <Var name="Mobile"><Part breakpoint="mobile" /></Var>
    </Vars>
  </Stage>
)
const HeroPart = ({ shellLight }) => <ByBreakpoint shellLight={shellLight} Part={Hero} />

// ---- Web / Section intro: Desktop, Mobile ----
export function SectionIntro({ breakpoint = 'desktop', eyebrow = 'The Range', title = 'A choice of two groundbreaking models', body = 'Together, the Torcal and the performance-led Torcal S mark the beginning of a new era, not just in performance, but in craftsmanship and the art of the possible.', actions = ['Enquire to buy', 'Create your own'] }) {
  const mobile = breakpoint === 'mobile'
  return (
    <div className={'wc-intro ' + breakpoint}>
      <span className="wc-intro-img" aria-hidden="true" style={{ backgroundImage: 'url(./ds/web/hero.webp)' }} />
      <span className="wc-eyebrow">{eyebrow}</span>
      <h4 className="wc-h">{title}</h4>
      <p className="wc-body">{body}</p>
      {actions && actions.length > 0 && <div className="wc-actions">{actions[0] && <WBtn kind="primary" block={mobile}>{actions[0]}</WBtn>}{actions[1] && <WBtn kind="secondary" block={mobile}>{actions[1]}</WBtn>}</div>}
    </div>
  )
}
const SectionIntroPart = ({ shellLight }) => <ByBreakpoint shellLight={shellLight} Part={SectionIntro} />

// ---- Web / Feature split: Image (Left, Right) by Breakpoint (Desktop, Mobile) ----
export function FeatureSplit({ image = 'left', breakpoint = 'desktop', photo, bg = 'quilt' }) {
  const [src, alt] = IMG[photo || (image === 'left' ? 'front' : 'silver')]
  return (
    <div className={'wc-split ' + image + ' ' + breakpoint}>
      {/* Glass only: a photograph fills the slice behind, and the words sit on a glass card */}
      <span className="wc-split-bg" aria-hidden="true" style={{ backgroundImage: `url(${IMG[bg][0]})` }} />
      <img src={src} alt={alt} width="987" height="823" loading="lazy" />
      <div className="wc-split-txt">
        <span className="wc-eyebrow">Power and attitude in equal measure</span>
        <h4 className="wc-h">Torcal S</h4>
        <p className="wc-body">Delivering 876 bhp and 1,350 Nm of torque, the Torcal S is the most powerful production Bentley ever built.</p>
        <WBtn kind="secondary">Explore</WBtn>
      </div>
    </div>
  )
}
const FeatureSplitPart = ({ shellLight }) => {
  const set = b => ['left', 'right'].map(i => <Var key={i + b} name={'Image ' + cap(i) + ', ' + cap(b)}><FeatureSplit image={i} breakpoint={b} /></Var>)
  return (
    <Stage scroll shellLight={shellLight}>
      <Vars col>
        {set('desktop')}
        <Vars>{set('mobile')}</Vars>
      </Vars>
    </Stage>
  )
}

// ---- Web / Banner: the frosted panel over an image (WebImagery.jsx), left, centre or right, desktop and mobile ----
const BannerPart = ({ shellLight }) => (
  <Stage fill shellLight={shellLight}>
    <Vars col>
      <Var name="Centre, Desktop"><FrostedPanel align="centre" image="green" /></Var>
      <Var name="Left, Desktop"><FrostedPanel align="left" image="grille" eyebrow="Explore" title="Mulliner" body="This is the bespoke offering at Bentley. A place where dreams are made real and nothing is impossible." action="Explore" /></Var>
      <Var name="Right, Desktop"><FrostedPanel align="right" image="app" eyebrow="Explore" title="Ownership" body="Discover a connected ownership experience, from the app to the car." action="Explore" /></Var>
      <Var name="Mobile"><FrostedPanel align="centre" image="door" breakpoint="mobile" /></Var>
    </Vars>
  </Stage>
)
// 16 Dec 21:30: mosaic and stack sit in full-width containers (the page width, its margins kept), as on a page
const Full = ({ children }) => <div className="wc-full">{children}</div>
const StackPart = ({ shellLight }) => (
  <Stage fill shellLight={shellLight}>
    <Vars col>
      <Var name="Back Right"><Full><ImageStack side="right" /></Full></Var>
      <Var name="Back Left"><Full><ImageStack side="left" back="seats" front="green" /></Full></Var>
      <Var name="Mobile"><div style={{ width: 358 }}><ImageStack side="right" back="dash" front="rear" /></div></Var>
    </Vars>
  </Stage>
)
const MosaicPart = ({ shellLight }) => <Stage fill shellLight={shellLight}><Vars col><Var name="Desktop"><Full><ImageMosaic /></Full></Var><Var name="Mobile"><div style={{ width: 358 }}><ImageMosaic /></div></Var></Vars></Stage>
const FeatureStackPart = ({ shellLight }) => (
  <Stage scroll shellLight={shellLight}>
    <Vars col>
      <Var name="Image Right, Desktop"><FeatureStack image="right" /></Var>
      <Var name="Image Left, Desktop"><FeatureStack image="left" title="Supersports" body="Responsive, raw and incredibly exhilarating, this is a car that looks, sounds and feels like nothing else on the road." /></Var>
      <Var name="Mobile"><FeatureStack image="right" breakpoint="mobile" /></Var>
    </Vars>
  </Stage>
)

// ---- Web / Slice: one full-width band of a page. White, black, or a full-bleed photograph for glass. ----
// Every component sits in a slice, and takes its look from it: the white slice for Light, the black for Dark, the image for Glass.
export function Slice({ t = 'light', image = 'quilt', children }) {
  return (
    <div className={'wx-slice wx-' + t + (t === 'glass' ? ' sys-glass' : '')} data-slice={t} data-theme={t === 'light' ? 'daylight' : 'bentley'}>
      {t === 'glass' && <span className="wx-slice-img" aria-hidden="true" style={{ backgroundImage: `url(${IMG[image][0]})` }} />}
      {children}
    </div>
  )
}
const SlicePart = () => (
  <Stage fill shellLight>
    <Vars col>
      {/* the band alone: what goes in it is its own component, laid over it */}
      {/* 16 Dec 21:30: every slice shows a picture, as it would on a page */}
      <Var name="White"><Slice t="light"><div className="wx-slice-pic"><img src={IMG.front[0]} alt={IMG.front[1]} loading="lazy" /></div></Slice></Var>
      <Var name="Black"><Slice t="dark"><div className="wx-slice-pic"><img src={IMG.silver[0]} alt={IMG.silver[1]} loading="lazy" /></div></Slice></Var>
      <Var name="Image"><Slice t="glass" image="cabin"><div className="wx-slice-space" /></Slice></Var>
    </Vars>
  </Stage>
)

// ---- Web / Card ----
export function Card({ img = IMG.front[0], alt = IMG.front[1], title = 'Models', body = 'Explore the Bentley Motors model range.', breakpoint = 'desktop' }) {
  return (
    <div className={'wc-card ' + breakpoint}>
      <img src={img} alt={alt} width="432" height="864" loading="lazy" />
      <div className="wc-card-txt">
        <h4 className="wc-card-t">{title}</h4>
        <p className="wc-card-b">{body}</p>
      </div>
    </div>
  )
}
const CardPart = ({ shellLight }) => <Stage shellLight={shellLight}><Vars><Var name="Desktop"><Card /></Var><Var name="Mobile"><Card breakpoint="mobile" /></Var></Vars></Stage>

// ---- Accordion (Web / Feature list item) ----
export function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="wc-acc">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><span>{title}</span><PlusMinus open={open} /></button>
      <div className={'wc-acc-ans' + (open ? ' open' : '')} id={id} role="region" aria-label={title} aria-hidden={!open}><div>{children}</div></div>
    </div>
  )
}
const AccordionPart = ({ shellLight }) => <Stage shellLight={shellLight}><Vars col><Var name="Collapsed"><Accordion title="Title"><p>Body text</p></Accordion></Var><Var name="Expanded"><Accordion title="Title" defaultOpen><p>Body text</p></Accordion></Var></Vars></Stage>
const ACC_EX = [
  ['Connected at all times', 'See where your Torcal is, how much charge it has and whether it is locked, wherever you are.'],
  ['Charging made easy', 'Start, stop and schedule charging from your phone, and set the charge limit you want.'],
  ['Parking made easy', 'Let the car measure the space and steer itself in while you watch.'],
]
const AccordionExample = ({ shellLight }) => <Stage shellLight={shellLight}><div className="wc-acc-list">{ACC_EX.map(([q, a]) => <Accordion key={q} title={q}><p>{a}</p></Accordion>)}</div></Stage>

// One entry per component on the board, in board order. label is the name as written on the Figma board.
export const PARTS = [
  {
    id: 'header', wide: true, title: 'Web / Header', label: 'Web / Header', group: 'Navigation', Render: HeaderPart,
    code: `<Header theme="light" breakpoint="desktop">
  <Button kind="secondary">Request test drive</Button>
</Header>`,
  },
  {
    id: 'menu', title: 'Web / Menu', label: 'Web / Menu', group: 'Navigation', Render: MenuPart,
    code: `<Menu
  items={['Culture', 'Collaborations', 'Your Bentley', 'About Bentley']}
  onClose={closeMenu}
/>`,
  },
  {
    id: 'anchor-nav', wide: true, title: 'Web / Anchor Nav', label: 'Web / Anchor nav', group: 'Navigation', Render: AnchorNavPart,
    code: `<AnchorNav
  items={['The Range', 'Torcal S', 'Torcal', 'Accessories', 'Ownership']}
  current="The Range"
  onChange={setCurrent}
/>`,
  },
  {
    id: 'footer', wide: true, title: 'Web / Footer', label: 'Web / Footer', group: 'Navigation', Render: FooterPart,
    code: `<Footer breakpoint="desktop" columns={footerColumns} />`,
  },
  {
    id: 'hero', wide: true, title: 'Web / Hero', label: 'Web / Hero', group: 'Page Sections', Render: HeroPart,
    code: `<Hero
  image="./ds/web/hero.webp"
  title="The Torcal Range"
  subtitle="A new world of automotive craft"
  action="Discover"
/>`,
  },
  {
    id: 'section-intro', wide: true, title: 'Web / Section Intro', label: 'Web / Section intro', group: 'Page Sections', Render: SectionIntroPart,
    code: `<SectionIntro eyebrow="The Range" title="A choice of two groundbreaking models">
  <Button kind="primary">Enquire to buy</Button>
  <Button kind="secondary">Create your own</Button>
</SectionIntro>`,
  },
  {
    id: 'feature-split', wide: true, title: 'Web / Feature Split', label: 'Web / Feature split', group: 'Page Sections', Render: FeatureSplitPart,
    code: `<FeatureSplit
  image="left"
  eyebrow="Power and attitude in equal measure"
  title="Torcal S"
  action="Explore"
/>`,
  },
  {
    id: 'banner', wide: true, title: 'Web / Banner', label: 'Web / Banner', group: 'Page Sections', Render: BannerPart,
    code: `<Banner align="centre" image={configurator} eyebrow="Explore" title="Configure your perfect car"
  body="Limited only by your imagination…" action="Create your own" />
<Banner align="left" image={mulliner} title="Mulliner" action="Explore" />
<Banner align="right" image={ownership} title="Ownership" action="Explore" />`,
  },
  {
    id: 'feature-stack', wide: true, title: 'Web / Feature Stack', label: 'Web / Feature stack', group: 'Page Sections', Render: FeatureStackPart,
    code: `<FeatureStack image="right" title="Introducing the Torcal" body="…" action="Explore">
  <ImageStack back={detail} front={hero} side="right" />
</FeatureStack>`,
  },
  {
    id: 'image-stack', wide: true, title: 'Web / Image Stack', label: 'Web / Image stack', group: 'Imagery', Render: StackPart,
    code: `<ImageStack back={detail} front={hero} side="right" />   {/* drifts apart on scroll, a few pixels */}`,
  },
  {
    id: 'slice', wide: true, title: 'Web / Slice', label: 'Web / Slice', group: 'Page', Render: SlicePart,
    code: `<Slice t="light">…</Slice>\n<Slice t="dark">…</Slice>\n<Slice t="glass" image={cabin}>…</Slice>`,
  },
  {
    id: 'image-mosaic', wide: true, title: 'Web / Image Mosaic', label: 'Web / Image mosaic', group: 'Imagery', Render: MosaicPart,
    code: `<ImageMosaic main={hero} detail={headlight} strip={grille} />`,
  },
  {
    id: 'card', title: 'Web / Card', label: 'Web / Card', group: 'Cards and Lists', Render: CardPart,
    code: `<Card
  image="./ds/web/card-models.webp"
  title="Models"
  body="Explore the Bentley Motors model range."
/>`,
  },
  {
    id: 'accordion', title: 'Accordion', label: 'Accordion', group: 'Cards and Lists', raw: true, Render: AccordionPart, Example: AccordionExample,
    code: `<Accordion title="Title">
  Body text
</Accordion>`,
    exCode: `<Accordion title="Connected at all times">
  See where your Torcal is, how much charge it has and whether it is locked, wherever you are.
</Accordion>
<Accordion title="Charging made easy">
  Start, stop and schedule charging from your phone, and set the charge limit you want.
</Accordion>
<Accordion title="Parking made easy">
  Let the car measure the space and steer itself in while you watch.
</Accordion>`,
  },
]

export default function WebComponents({ exp, shellLight }) {
  return <Board title="Web Components" parts={PARTS} exp={exp} shellLight={shellLight} />
}
