// Logos: the Figma board "06 Logos" (light 237:72363, dark 381:21458).
// The Wings are the supplied brand artwork; the B mark and the app icon are drawn from the Figma vectors.
import React from 'react'
import './board.css'
import './Logos.css'

// The B, 57.36 x 56, as drawn in Figma (Logo / B)
const B = 'M48.8994 26.9485C48.7121 26.8182 48.3456 26.6147 48.3049 26.2238C48.2805 26.0284 48.5004 25.7759 49.0948 25.4014C51.8879 23.6262 56.106 21.1262 55.8373 14.571C55.5278 7.38071 47.1323-.526219 27.7274.0275107C17.9801.304375 8.35498 3.34174 2.9154 8.06473C2.07666 8.78946-.0486714 10.5809.0246164 11.3545C.0816179 11.9001.496896 12.3561 1.09948 12.9017C2.01151 13.7323 3.54241 15.3691 3.54241 15.3691L3.461 41.6468C2.86655 42.2657 2.10925 43.0067 1.14837 44.0164C.627208 44.562.0246174 44.9366.00018811 45.6288C-.0242411 46.2069 2.33723 47.9251 3.28997 48.6498C6.9625 51.4674 16.1886 55.7262 28.9163 55.9868C44.7871 56.3125 57.2298 50.6205 57.3601 39.6192C57.4333 33.007 51.6436 28.7726 48.8994 26.9485ZM28.558 3.64303C32.7435 3.60232 41.1635 4.05833 40.9355 14.4815C40.7482 23.1294 35.8623 25.6864 29.242 25.5479C22.2959 25.4014 17.5648 23.2109 17.2228 14.6769C16.8482 5.2798 23.9164 3.68375 28.558 3.64303ZM29.812 52.3794C22.3367 52.2165 17.2879 49.8225 16.8889 40.5556C16.4736 30.7595 24.0874 28.6097 29.0873 28.569C33.5823 28.5283 42.6455 29.025 42.3931 40.3602C42.1895 49.7573 36.9291 52.5341 29.812 52.3794Z'
// The app icon shape: 180 square, 40 radius with iOS corner smoothing, as drawn in Figma (Logo / App icon)
const ICON = 'M0 64C0 41.5979 0 30.3968 4.35974 21.8404C8.19467 14.3139 14.3139 8.19467 21.8404 4.35974C30.3968 0 41.5979 0 64 0L116 0C138.402 0 149.603 0 158.16 4.35974C165.686 8.19467 171.805 14.3139 175.64 21.8404C180 30.3968 180 41.5979 180 64L180 116C180 138.402 180 149.603 175.64 158.16C171.805 165.686 165.686 171.805 158.16 175.64C149.603 180 138.402 180 116 180L64 180C41.5979 180 30.3968 180 21.8404 175.64C14.3139 171.805 8.19467 165.686 4.35974 158.16C0 149.603 0 138.402 0 116L0 64Z'

// [background name, tile class, artwork]
const WINGS = [
  ['White', 'logo-on-white', 'positive'],
  ['Bentley Green', 'logo-on-green', 'negative'],
  ['Black', 'logo-on-black', 'negative'],
  ['Heritage White', 'logo-on-heritage', 'positive'],
]
// [background name, tile class, B colour name, B colour]
const MARKS = [
  ['White', 'logo-on-white', 'Black', 'var(--c-core-black)'],
  ['Bentley Green', 'logo-on-green', 'White', 'var(--c-core-white)'],
  ['Black', 'logo-on-black', 'White', 'var(--c-core-white)'],
  ['Heritage White', 'logo-on-heritage', 'Bentley Green', 'var(--c-core-bentley-green)'],
]
// On the dark board only: the B in the drive mode accent
const MODE_MARK = ['Black', 'logo-on-black', 'mode accent', 'var(--accent)']

const RULES = [
  'Always use the winged B and the BENTLEY wordmark together.',
  'The B on its own is for the car badge and digital applications only.',
  'Positive version on light backgrounds, negative version on dark backgrounds. The central B is always white.',
  'Backgrounds: White, Heritage White, Black or Bentley Green only.',
  'Minimum width 80 px or 21 mm. Clear space is 20% of the emblem width on every side.',
  'App icon, profile picture and browser tab: the B on Bentley Green only.',
  'Never distort, recolour or invert the emblem, and never place it on an image that makes it hard to read.',
]

function BMark({ colour, label }) {
  return (
    <svg className="logo-b" width="64" height="64" viewBox="0 0 64 64" role="img" aria-label={label} style={{ color: colour }}>
      <path d={B} transform="translate(3.32 4)" fill="currentColor" />
    </svg>
  )
}

export default function Logos({ shellLight }) {
  const marks = shellLight ? MARKS : [...MARKS, MODE_MARK]
  return (
    <article className="bd logo">
      <header><h1>Logos</h1></header>

      <section className="bd-sec">
        <h2>Bentley Wings</h2>
        <ul className="logo-tiles">
          {WINGS.map(([bg, cls, art]) => (
            <li key={bg} className={'logo-tile logo-wings ' + cls}>
              <img src={`./assets/wings-${art}.svg`} width="320" height="180" alt={`Bentley Wings, ${art} version, on ${bg}`} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bd-sec">
        <h2>B Mark</h2>
        <ul className="logo-tiles">
          {marks.map(([bg, cls, name, colour]) => (
            <li key={bg + name} className={'logo-tile logo-mark ' + cls}>
              <BMark colour={colour} label={`B mark in ${name} on ${bg}`} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bd-sec">
        <h2>App Icon</h2>
        <div className="logo-tile logo-app">
          <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="App icon: the white B on Bentley Green">
            <path d={ICON} fill="var(--c-core-bentley-green)" />
            <path d={B} transform="translate(40.8336 42) scale(1.714286)" fill="var(--c-core-white)" />
          </svg>
        </div>
      </section>

      <section className="bd-sec">
        <h2>Favicon</h2>
        <ul className="logo-favs">
          {[64, 32, 16].map(px => (
            <li key={px}>
              <svg width={px} height={px} viewBox="0 0 64 64" role="img" aria-label={`Favicon at ${px} px: the white B on Bentley Green`}>
                <rect width="64" height="64" fill="var(--c-core-bentley-green)" />
                <path d={B} transform="translate(13.07 13.52) scale(0.66)" fill="var(--c-core-white)" />
              </svg>
              <span>{px} px</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bd-sec">
        <h2>Logo Rules</h2>
        <ol className="logo-rules">
          {RULES.map(r => <li key={r}>{r}</li>)}
        </ol>
      </section>
    </article>
  )
}
