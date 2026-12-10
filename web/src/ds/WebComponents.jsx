import React, { useId, useState } from 'react'
import { Icon } from '../icons.jsx'
import { Board, Stage, VariantSet, WBtn, Wings } from './WebComponents.kit.jsx'
import './board.css'
import './WebComponents.css'

// Web components, built live after the Figma board "10 Web components" (light 118:1615, dark 408:24928).
// Brand only. Light and dark come from the tokens with the same markup.
const NAV = ['Models', 'Culture', 'Collaborations', 'Your Bentley', 'About']
const ANCHORS = ['Torcal Range', 'Torcal S', 'Torcal', 'Accessories', 'Ownership']
const FOOT = [
  ['Models', ['Torcal', 'Bentayga', 'Flying Spur', 'Supersports', 'Continental GT', 'Mulliner', 'Pre-Owned']],
  ['Your Bentley', ['Services', 'Technology', 'Accessories', 'Connected Car Support']],
  ['Culture & Lifestyle', ['Latest Articles', 'Collaborations']],
  ['About', ['News', 'History and Heritage', 'People and Expertise', 'Factory Tours']],
  ['Corporate', ['Corporate Strategy', 'Sustainability', 'Governance and Risk']],
]
const Lnk = ({ end, children }) => <button type="button" className={'wc-lnk' + (end ? ' end' : '')}>{children}</button>
const tone = (shellLight, onDark) => (onDark || shellLight === false ? 'negative' : 'positive')

// ---- Web / Header: Theme (Light, Transparent) by Breakpoint (Desktop, Tablet, Mobile) ----
function Header({ theme = 'light', breakpoint = 'desktop', shellLight }) {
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
  return (
    <Stage wide shellLight={shellLight}>
      <VariantSet cols={3}>
        {['light', 'transparent'].map(t => ['desktop', 'tablet', 'mobile'].map(b => <Header key={t + b} theme={t} breakpoint={b} shellLight={shellLight} />))}
      </VariantSet>
    </Stage>
  )
}

// ---- Web / Menu ----
function Menu() {
  return (
    <nav className="wc-menu" aria-label="Menu">
      <div className="wc-menu-close"><button type="button" aria-label="Close menu"><Icon name="close" /></button></div>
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
const MenuPart = ({ shellLight }) => <Stage shellLight={shellLight}><Menu /></Stage>

// ---- Web / Anchor nav: Desktop, Mobile ----
function AnchorNav({ breakpoint = 'desktop', current, onChange }) {
  return (
    <nav className={'wc-anchor ' + breakpoint} aria-label={'On this page, ' + breakpoint}>
      {ANCHORS.map(a => <button type="button" key={a} aria-current={current === a} onClick={() => onChange(a)}>{a}</button>)}
    </nav>
  )
}
function AnchorNavPart({ shellLight }) {
  const [current, setCurrent] = useState(ANCHORS[0])
  return (
    <Stage wide shellLight={shellLight}>
      <VariantSet>
        <AnchorNav breakpoint="desktop" current={current} onChange={setCurrent} />
        <AnchorNav breakpoint="mobile" current={current} onChange={setCurrent} />
      </VariantSet>
    </Stage>
  )
}

// ---- Web / Footer: Desktop, Mobile. On mobile each column is a heading that opens its links. ----
function Footer({ breakpoint = 'desktop', shellLight }) {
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
  return <Stage wide shellLight={shellLight}><VariantSet><Footer breakpoint="desktop" shellLight={shellLight} /><Footer breakpoint="mobile" shellLight={shellLight} /></VariantSet></Stage>
}

// ---- Web / Hero: Desktop, Mobile ----
function Hero({ breakpoint = 'desktop' }) {
  return (
    <div className={'wc-hero ' + breakpoint}>
      <img src="./ds/web/hero.webp" alt="The Torcal in green, driving along a hillside road" width="1696" height="727" />
      <div className="wc-hero-txt">
        <h4 className="wc-hero-t">Torcal Range</h4>
        <p className="wc-hero-s">A new world of automotive craft</p>
        <WBtn kind="ondark">Discover</WBtn>
      </div>
    </div>
  )
}
const HeroPart = ({ shellLight }) => <Stage wide shellLight={shellLight}><VariantSet><Hero breakpoint="desktop" /><Hero breakpoint="mobile" /></VariantSet></Stage>

// ---- Web / Section intro: Desktop, Mobile ----
function SectionIntro({ breakpoint = 'desktop' }) {
  const mobile = breakpoint === 'mobile'
  return (
    <div className={'wc-intro ' + breakpoint}>
      <span className="wc-eyebrow">Torcal Range</span>
      <h4 className="wc-h">A choice of two groundbreaking models</h4>
      <p className="wc-body">Together, the Torcal and the performance-led Torcal S mark the beginning of a new era, not just in performance, but in craftsmanship and the art of the possible.</p>
      <div className="wc-actions"><WBtn kind="primary" block={mobile}>Enquire to buy</WBtn><WBtn kind="secondary" block={mobile}>Create your own</WBtn></div>
    </div>
  )
}
const SectionIntroPart = ({ shellLight }) => <Stage wide shellLight={shellLight}><VariantSet><SectionIntro breakpoint="desktop" /><SectionIntro breakpoint="mobile" /></VariantSet></Stage>

// ---- Web / Feature split: Image (Left, Right) by Breakpoint (Desktop, Mobile) ----
function FeatureSplit({ image = 'left', breakpoint = 'desktop' }) {
  const [src, alt] = image === 'left'
    ? ['./ds/web/split-green.webp', 'Torcal S in green, front three-quarter view']
    : ['./ds/web/split-silver.webp', 'Torcal S in silver, front three-quarter view']
  return (
    <div className={'wc-split ' + image + ' ' + breakpoint}>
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
const FeatureSplitPart = ({ shellLight }) => (
  <Stage wide shellLight={shellLight}>
    <VariantSet>
      {['left', 'right'].map(i => ['desktop', 'mobile'].map(b => <FeatureSplit key={i + b} image={i} breakpoint={b} />))}
    </VariantSet>
  </Stage>
)

// ---- Web / Banner: Desktop, Mobile ----
function Banner({ breakpoint = 'desktop' }) {
  return (
    <div className={'wc-banner ' + breakpoint}>
      <div className="wc-banner-txt">
        <span className="wc-eyebrow">Explore</span>
        <h4 className="wc-h">Configure your perfect car</h4>
        <p className="wc-body">Limited only by your imagination, configure your perfect Bentley with the official Bentley configurator.</p>
        <WBtn kind="ondark">Create your own</WBtn>
      </div>
    </div>
  )
}
const BannerPart = ({ shellLight }) => <Stage wide shellLight={shellLight}><VariantSet><Banner breakpoint="desktop" /><Banner breakpoint="mobile" /></VariantSet></Stage>

// ---- Web / Card ----
function Card() {
  return (
    <div className="wc-card">
      <img src="./ds/web/card-models.webp" alt="A Bentayga in violet, parked on the drive of a modern house" width="432" height="864" loading="lazy" />
      <div className="wc-card-txt">
        <h4 className="wc-card-t">Models</h4>
        <p className="wc-card-b">Explore the Bentley Motors model range.</p>
      </div>
    </div>
  )
}
const CardPart = ({ shellLight }) => <Stage shellLight={shellLight}><Card /></Stage>

// ---- Accordion (Web / Feature list item) ----
function Accordion({ title, children }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="wc-acc">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><span>{title}</span><Icon name="plus" /></button>
      <div className={'wc-acc-ans' + (open ? ' open' : '')} id={id} role="region" aria-label={title} aria-hidden={!open}><div>{children}</div></div>
    </div>
  )
}
const AccordionPart = ({ shellLight }) => <Stage shellLight={shellLight}><Accordion title="Charging made easy"><p>Start, stop and schedule charging from your phone, and set the charge limit you want.</p></Accordion></Stage>

// One entry per component on the board, in board order. label is the name as written on the Figma board.
export const PARTS = [
  {
    id: 'header', title: 'Web / Header', label: 'Web / Header', group: 'Navigation', Render: HeaderPart,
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
    id: 'anchor-nav', title: 'Web / Anchor Nav', label: 'Web / Anchor nav', group: 'Navigation', Render: AnchorNavPart,
    code: `<AnchorNav
  items={['Torcal Range', 'Torcal S', 'Torcal', 'Accessories', 'Ownership']}
  current="Torcal Range"
  onChange={setCurrent}
/>`,
  },
  {
    id: 'footer', title: 'Web / Footer', label: 'Web / Footer', group: 'Navigation', Render: FooterPart,
    code: `<Footer breakpoint="desktop" columns={footerColumns} />`,
  },
  {
    id: 'hero', title: 'Web / Hero', label: 'Web / Hero', group: 'Page Sections', Render: HeroPart,
    code: `<Hero
  image="./ds/web/hero.webp"
  title="Torcal Range"
  subtitle="A new world of automotive craft"
  action="Discover"
/>`,
  },
  {
    id: 'section-intro', title: 'Web / Section Intro', label: 'Web / Section intro', group: 'Page Sections', Render: SectionIntroPart,
    code: `<SectionIntro eyebrow="Torcal Range" title="A choice of two groundbreaking models">
  <Button kind="primary">Enquire to buy</Button>
  <Button kind="secondary">Create your own</Button>
</SectionIntro>`,
  },
  {
    id: 'feature-split', title: 'Web / Feature Split', label: 'Web / Feature split', group: 'Page Sections', Render: FeatureSplitPart,
    code: `<FeatureSplit
  image="left"
  eyebrow="Power and attitude in equal measure"
  title="Torcal S"
  action="Explore"
/>`,
  },
  {
    id: 'banner', title: 'Web / Banner', label: 'Web / Banner', group: 'Page Sections', Render: BannerPart,
    code: `<Banner
  eyebrow="Explore"
  title="Configure your perfect car"
  action="Create your own"
/>`,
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
    id: 'accordion', title: 'Accordion', label: 'Accordion', group: 'Cards and Lists', Render: AccordionPart,
    code: `<Accordion title="Charging made easy">
  Start, stop and schedule charging from your phone.
</Accordion>`,
  },
]

export default function WebComponents({ exp, shellLight }) {
  return <Board title="Web Components" parts={PARTS} gap={96} exp={exp} shellLight={shellLight} />
}
