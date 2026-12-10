// Imagery: the Figma board "Imagery" (light 406:1429, dark 406:1468).
// The six examples are the photographs on the board, exported from Figma.
import React from 'react'
import './board.css'
import './Imagery.css'

// [title, principle, file, what the photograph shows]
const PRINCIPLES = [
  ['Authentic', 'Candid and real, with a hint of irreverence.', 'authentic', 'Hands stroking a dog sitting in the boot of a car'],
  ['People', 'Relaxed and at home with the car. No posing.', 'people', 'Guests standing around a Bentley with a black and white art livery at an event'],
  ['Light', 'Natural and available light only.', 'light', 'A Bentley driving away along a country road in daylight'],
  ['Heights and angles', 'Start with the height and the angle of the shot.', 'heights-and-angles', 'A Bentley photographed from directly above'],
  ['Composition', 'Lenses between 28 mm and 75 mm.', 'composition', 'Bentleys and their owners parked at a mountain pass'],
  ['Edit and grade', 'Natural, invisible grading. No heavy contrast, sharpening or retouching.', 'edit-and-grade', 'A Bentley cornering on a mountain road'],
]
const RULES = [
  'Use Bentley Media or commissioned Bentley photography and film only.',
  'Never use AI to generate, produce or substantially contribute to any image or film.',
  'Show people as they are: no styling used as a shortcut for wealth.',
  'Never place the Bentley Wings on an image that makes them hard to read.',
]

export default function Imagery() {
  return (
    <article className="bd imy">
      <header><h1>Imagery</h1></header>

      <section className="bd-sec">
        <h2>Photography and Film Principles</h2>
        <ul className="imy-principles">
          {PRINCIPLES.map(([title, text, file, alt]) => (
            <li key={file} className="imy-principle">
              <img src={`./ds/imagery/${file}.webp`} width="400" height="267" alt={alt} loading="lazy" decoding="async" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bd-sec">
        <h2>Imagery Rules</h2>
        <ol className="imy-rules">
          {RULES.map(r => <li key={r}>{r}</li>)}
        </ol>
      </section>
    </article>
  )
}
