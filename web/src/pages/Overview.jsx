import React from 'react'
const STAGES = [
  ['One', 'As it is today', 'The production in-car display, the live site, the app and the configurator, captured and rebuilt as a working design system so every later decision starts from what exists.', [['#/hmi', 'HMI design system'], ['#/icons', 'Icons and telltales']]],
  ['Two', 'Brand design system', 'Task 1. Foundations and components built strictly on the brand book, in light and dark, then used for the in-car home screen, the app landing page and a web page.', [['#/brand', 'Brand design system'], ['#/logos', 'Logo and imagery rules'], ['#/accessibility', 'Accessibility'], ['#/prototype/in-car', 'In-car prototype']]],
  ['Three', 'Future direction: Glass', 'Task 2. Cut, not frosted. Bentley already films light through hand-cut crystal for the Torcal display. This takes that from one moment to a whole material: sharp facets and refraction, not blur.', [['#/glass', 'The Glass material'], ['#/prototype/app', 'App prototype']]],
]
export default function Overview() {
  return (
    <div className="page">
      <header>
        <span className="upper">Senior UX Designer assessment</span>
        <h1>One system, from the brand book to the cabin</h1>
        <p>A design system and screens for the Torcal in-car displays, the My Bentley app and bentleymotors.com, told in three stages. One hero screen leads each task. Everything else is further exploration.</p>
      </header>
      <section className="grid wide">
        {STAGES.map(([n, t, d, links]) => (
          <article className="panel" key={n}>
            <span className="upper">Stage {n.toLowerCase()}</span>
            <h2>{t}</h2>
            <p>{d}</p>
            <div className="row">{links.map(([h, l]) => <a key={h} className="btn secondary" href={h}>{l}</a>)}</div>
          </article>
        ))}
      </section>
      <section className="sec">
        <h2>How the system is put together</h2>
        <ol className="rules">
          <li>Colours, modes and status values live once, as Figma variables, and are exported to one shared token file that this site and both prototypes read.</li>
          <li>Ten themes come from the same tokens: six dark drive modes and four light ones. A component never names a colour, only a role.</li>
          <li>The drive mode changes colour and light. It never changes layout, type or where a control sits.</li>
          <li>Customers can change content, such as which widgets they see and in what order. They cannot change the brand: colour and type stay fixed apart from the Curation moods.</li>
        </ol>
      </section>
    </div>
  )
}
