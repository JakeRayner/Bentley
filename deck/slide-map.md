# Slide map (16 Dec)

The order follows the detailed script. Screens, status and node IDs: `claude-context/SCREEN-GAP-REPORT.md` (slides 1 to 47). Every slide that shows a car render, the Ask Bentley orb or a material plate carries the caption "AI-generated stand-in".

Not done tonight: the 3x PNG exports into `deck/assets/`, the SVG diagrams (4, 8, 14, 45) and the crossfades (22 to 27) in the HTML deck. The live deck is still the 14-beat version from earlier tonight.

## Fable prompt: deck (about 60 minutes of Fable time)

```
Rebuild the HTML deck (web/src/pages/Deck.jsx, deck.css, deck-script.js) to follow claude-context/SCREEN-GAP-REPORT.md slides 1 to 47 in order, with speaker notes from the detailed script. Jake's notes, word for word: "more slides to toggle through designs is ok better than trying to squeeze them in and make them too small", "good to show them insitu on the car mockup not just as squares", "SHOW the wireframe first, then the design", and an overview tile at the end. Also: use the Bentley Light font more, no clipping, 3x PNG exports of every frame (Figma download_assets at scale 3), better diagrams as clean SVG (process 4 steps, three themes with their jobs, home template two zones + crease, making it real forum + delivery). Animations 22 to 27 as two-frame crossfades. Caption "AI-generated stand-in" on any slide with a render, the orb or a plate. British English, no em dashes, never "luxury", sentence case on labels. Build, check every slide in a screenshot, push to presentation-16-dec, publish gh-pages.
```
