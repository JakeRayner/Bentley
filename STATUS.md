# Status, Wed 9 Dec 2026 (for the presentation on Wed 16 Dec)

Branch `presentation-16-dec`. Nothing was pushed to `main`.

## Proposed heroes
| Task | Hero | Where |
|---|---|---|
| Task 1, in-car home | Live home: range, cabin climate status, next destination and route above the crease, toggles below | Shortlist page, frame "Task 1, in-car home". `deck/images/01-task1-in-car-home.png` |
| Task 1, app landing | Bentley dashboard, light: greeting, car, lock state, range, cabin | `deck/images/03-task1-app-landing-light.png` |
| Task 1, web page | Torcal range page: photography, story, specifications | `deck/images/04-task1-web-torcal-range.png` |
| Task 2, concept | Car remote with the Drive mode tile and Prepare for departure, as the base for Glass, "Cut, not frosted" | `deck/images/05-task2-concept-base.png`, live at `#/prototype/app` |

## Top 5 decisions for tonight
1. **In-car hero: live widgets or brand-flat?** The proposed hero answers the brief best (climate status, live content) but it is drawn in the HMI glass style. The brand-flat home is strictly on the brand book but is an app grid. Both are side by side on the Shortlist page. Pick one, or ask for the live-widget layout to be rebuilt flat.
2. **Switch on GitHub Pages, or demo from your laptop?** The account that pushes has no admin rights on the repo, so Pages could not be switched on. The build is ready on the `gh-pages` branch. Steps are in `DEMO.md`.
3. **Licensed fonts and logos in a public repo.** The Bentley typeface and logo files are already tracked in this public repo, and the site build serves two font files. Keep as is for the interview, or remove them and fall back to a system font on the public site.
4. **Brand theme per drive mode: is this the right idea?** The first pass is built, but in the brand theme dark screens stay black and white in every mode, and only light screens pick up the mode colour. Decide whether brand dark should take an accent, or whether the brand theme simply does not re-colour.
5. **Glass: is the drawn facet pattern acceptable until your photos arrive?** It is a geometric stand-in and reads as a pattern, not crystal. Your photos replace it without code changes (see `web/public/assets/glass-capture/README.md`).

## Done
1. **Heroes (Figma).** New page "Shortlist": five proposed hero frames (one per task plus the brand-flat alternative), nine shortlisted screens and six extras, each with a one-line reason and its source name. Everything is a duplicate, nothing was deleted or moved. All ten review sections were looked at (186 app screens, 67 in-car screens).
2. **Figma gaps.**
   - Light cluster: Welcome, Resting, Single dial and Two-dial with map now render light in all four light modes (white dials, black figures, black labels). Checked by screenshot.
   - Light Mode switch: the black band is gone, the selected mode shows in the centre, and each header now names its own mode. Checked by screenshot.
   - Settings and Home in the HMI grid: checked. Settings was fine. Home had a solid white search bar in all six dark modes, now fixed at the component.
   - Fixes were made on the master components (cluster background, gauge, cluster base, crystal sculpture, search field, page dots), so they apply wherever those are used.
   - Brand theme per-mode grid: first pass built (Home, Car menu, Mode, Detox in six dark and four light modes). See "Not done" for its limits.
3. **Tokens.** `tokens/build_tokens.py` holds the Figma variables (Core, Modes, Status and telltales, and the ten themes) and writes `tokens/tokens.json` and `tokens/tokens.css`. The site and both prototypes read only from these.
4. **Site and prototypes (`web/`, React and Vite).** Nine routes: overview, Brand DS with light and dark, HMI DS with drive modes and materials, icons and telltales, logos and imagery, accessibility (contrast worked out live from the tokens across ten themes), Glass, the in-car prototype at 1668 x 1592 and the Task 2 app flow. Build passes. All routes and both click paths were run in a headless browser with no console errors.
5. **Deck.** `deck/outline.md`: eight slides, timings adding up to 15:00 with the demos inside, speaker-note bullets, and the required topics (workflow and sign-off, customisation risk, breaches found and fixed, AI use, more time). Eleven PNGs in `deck/images/`.
6. **Demo-proof.** `DEMO.md`: URLs, exact click paths, pre-call checklist, five backup clips to record.

## Not done, or weak
- **Live URL is not live.** Needs Pages switched on (decision 2).
- **Brand per-mode grid is a first pass.** It has no Settings split view and no cluster screens, the Mode screen shows Bentley selected in every mode, and dark modes do not show a mode colour.
- **No light theme for Dirt and Trail or Snow and Grass.** Figma allows ten theme modes.
- **Light two-dial cluster:** the white flare on the dial arc does not show on white. Minor.
- **Prototype fidelity.** Icons in the web build are redrawn single-line icons, not the Figma library set, and the seat icon is crude. The B in the tab bar and mode selector is a typed letter, not the B mark. There is no car image, only a labelled placeholder (no press photo was added to the public site).
- **Glass.** The photo swap path is built but untested with real photos.
- **Deck images.** The three phone frames exported at 402 x 874 (1x). Export at 3x from Figma if they look soft on a slide.
- **Not inspected by eye:** the icons, logos and overview pages of the site (they loaded without errors).
- **Still open from before:** streak blur sweep on Configurator 2027, Concepts from benchmarking, Review app designs and Archive; proper in-car sizes for brand controls.
- **Housekeeping:** the old scratch copy of the repo on this machine was replaced with a fresh clone at the start. The earlier work had been pushed (7fb5dfa), and nothing was found missing.
- **Needs you:** crystal photos, the workflow diagram for slide 7, a testing quote, and the source of the "necessary but insufficient" line before it is quoted.

## Links
- Pull request: see the PR for branch `presentation-16-dec` on GitHub
- Figma, Shortlist: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=437-2
- Figma, HMI screens grid: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=393-2
- Figma, brand per-mode grid (first pass): https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=441-43449
- Site, once Pages is on: https://jakerayner.github.io/Bentley/
- Deck outline: `deck/outline.md`. Demo guide: `DEMO.md`. Glass photo guide: `web/public/assets/glass-capture/README.md`
