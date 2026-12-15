# Site to Figma (v4)

Rebuilds the "FINAL Design System" page of BY-26 from the built site.

1. `npx vite build` in `web/`, serve `web/dist` on port 4610.
2. `FONTS=web/public/fonts node freeze3.mjs out/` freezes every design system page (Light, Dark, Glass) into batches of HTML. It writes grids as flex, mask rings as borders, names every specimen (`§c`), every nested part (`§n`) and, on example pages, every recognised part (`§e`). `speckeys.json` (written by a design system run) lets the example run recognise parts by their class.
   Examples: `SPECKEYS=speckeys.json JOBS=jobs_car.json W=4084 node freeze3.mjs out-car/` and `JOBS=jobs_rest3.json W=1900`.
3. Post each batch to a Figma `html_to_figma` URL (selector `.cap`, target node the FINAL page).
4. In Figma (Plugin API): `process4.js` on the new frames (IDS, ROW_Y, EX), `glass4.js`, `link4.js` (IDS, ONLYNEW), `hug4.js` (IDS, design system boards only), then `layout4.js` (ORDER, REPLACE).
   Known patches applied at run time on 14 Dec are noted in `~/Bentley-private/SESSION-LOG.md`: specimen names can carry a role prefix ("Navigation - §c|..."), positions are compared inside the part, icon counts must match.

## Known faults (15 Dec), fix before the next full run

- `process4.js` turns any unmarked stage into a component set with numbered variants. On documentation pages (Surfaces, Typography, Layout and Frames, Motion, Imagery, Drive Modes) that made one set for the whole page. Those were dissolved by hand; the script should skip pages with no `§c` specimens.
- `hug4.js` sets children that fill their parent to hug. That collapsed the Surfaces example (segments, toggle cards, inputs, switch rows) and stretched the Select chevron. Leave a child alone when its parent lays it out to fill.
- The Surfaces board is now built natively in Figma from instances, not captured. Do not recapture it.

