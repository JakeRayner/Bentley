# Site to Figma (v3)

Rebuilds the "FINAL Design System" page of BY-26 from the built site.

1. `npx vite build` in `web/`, serve `web/dist` on port 4610.
2. `FONTS=web/public/fonts node freeze3.mjs out/` freezes every design system page (Light, Dark, Glass) into batches of HTML. It writes grids as flex, mask rings as borders, names every specimen (`§c`), every nested part (`§n`) and, on example pages, every recognised part (`§e`). `speckeys.json` (written by a design system run) lets the example run recognise parts by their class.
   Examples: `SPECKEYS=speckeys.json JOBS=jobs_car.json W=4084 node freeze3.mjs out-car/` and `JOBS=jobs_rest3.json W=1900`.
3. Post each batch to a Figma `html_to_figma` URL (selector `.cap`, target node the FINAL page).
4. In Figma (Plugin API): `process3.js` on the new frames (IDS, ROW_Y, EX), then `link3.js` (IDS), then `layout3.js` (ORDER).
   Known patches applied at run time on 14 Dec are noted in `~/Bentley-private/SESSION-LOG.md`: specimen names can carry a role prefix ("Navigation - §c|..."), positions are compared inside the part, icon counts must match.
