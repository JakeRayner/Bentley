# Update, 10 December

Decided by Jake on 10 Dec: nothing in this project is secret, so the Bentley typeface and Wings ship with the site. This replaces decision 3 and the "public site look" note below.

- **Typeface and logo:** the Bentley fonts (Light, Regular, SemiBold, Expanded Light and Regular) are in `web/src/fonts`, the Wings in `web/public/assets`. Every page, prototype and slide uses them. The live site and the local version are now identical.
- **Design system site:** rebuilt in the Porsche Design System format: navigation on a tinted canvas with collapsible groups, content on a raised sheet with the Wings centred, a settings panel on the right of every component page (theme, drive mode, properties), and a full-height opening page.
- **Presentation:** redesigned: diagonal cover with the in-car and app screens, alternating dark and light slides, numbered columns, large figures, a progress line and animated entrances. Same eight slides and speaker notes.
- **Live:** GitHub Pages is on. https://jakerayner.github.io/Bentley/

# Status, Wed 9 Dec 2026, second pass (for the presentation on Wed 16 Dec)

Branch `presentation-16-dec`, pull request https://github.com/JakeRayner/Bentley/pull/1. Nothing was pushed to `main`. No force pushes, no history rewrites, no branches deleted, nothing deleted in Figma.

## The three things you asked for
1. **Web design system link:** https://jakerayner.github.io/Bentley/ (live as soon as you switch on Pages, steps in `DEMO.md`). Documentation format with a sidebar, a page per component with Configurator, Usage and Accessibility tabs, the brand system in light and dark, and the in-car system with the six drive modes.
2. **Presentation:** https://jakerayner.github.io/Bentley/#/deck. Eight slides built from the Figma screens, one point each, speaker notes on N, buttons into the demos. Outline in `deck/outline.md`, images in `deck/images/`.
3. **Prototypes:** in-car `#/prototype/in-car`, app `#/prototype/app`, website `#/prototype/web`.

## What changed in this pass
**Your decisions**
1. HMI glass in-car hero leads. The brand-flat home is a supporting thumbnail on slide 4.
2. Pages: the `gh-pages` build was rebuilt and tested from a `/Bentley/` sub-path in a headless browser: 15 routes, no console errors, no missing files, in-car prototype loads in about half a second. `DEMO.md` links to it throughout.
3. Licensed files: the Bentley typeface folder, the logo folder, the old `site/dist` build (its pages had the fonts embedded) and the font and logo copies under `web/public` were removed in a normal commit and added to `.gitignore`. Local copies are in `~/Bentley-licensed-assets/`. The public site uses a fallback font stack and a neutral logo placeholder. The local dev site still uses the real typeface if the files are in `web/public/fonts/` (they are, on this machine).
4. Brand dark stays black and white in every mode. The brand Mode screens now show their own selected mode, name and description in all ten themes. Checked by screenshot.
5. The drawn glass stand-in is kept.

**Then, in order**
- **Figma icon library in the web build:** 52 library icons exported as path data and used everywhere, including the real B mark. One icon (`swap`) had no library match and is still drawn. Telltales on the site are still the earlier drawn set.
- **Phone frames at 3x:** `deck/images/03`, `05` and `06` are now 1206 x 2622. Figma would not export above 1x, so three 3x copies were added on a new Figma page "Exports, 3x copies" and exported from there.
- **Prototype polish:** theme cross-fade, rotating mode selector, screen transitions, every tile opens a panel with Back, working media controls, presenter view (P), five working app tabs, sheet animation, cabin warming progress. Every click path was run in a headless browser with no errors.
- **Website prototype (new):** the Torcal range page as a real responsive page with the wording from the Figma export.
- **Deck outline tightened:** each slide has one headline that is the point, and three or four prompts.

## What is left
- **Switch on Pages** (yours, decision 2). Until then every live link returns 404.
- **Public site look:** with the fallback typeface and logo placeholder it reads less like Bentley than the local version. For the call, consider presenting from `npm run dev` on your laptop.
- **Deck:** it is a first build to iterate. It has no workflow photo or crystal photos yet (slide 6 has a labelled empty slot). Slide text has not been read aloud for timing.
- **Website prototype:** the six ownership accordion answers are placeholder copy written for the prototype (only the headings come from Figma). The hero photo is upscaled and slightly soft. Photos are crops of the press images already in your Figma design.
- **Glass:** the photo swap path is still untested with real photos.
- **Brand per-mode grid in Figma:** still has no Settings split view and no cluster screens. On the Bentley frames the selected B still sits in a filled circle, as in the screen you edited; say if that should change to match the HMI rule.
- **Not inspected by eye on the site:** tokens, typography, logo, imagery, tone, layout, materials, telltales and input pages (they load without errors).
- **Still open from before:** no light theme for Dirt and Trail or Snow and Grass; streak blur sweep on four older Figma pages; proper in-car sizes for brand controls.
- **Needs you:** crystal photos, a testing quote, and the source of the "necessary but insufficient" line.

## Skipped for safety (jobs for you)
1. **Git history still contains the licensed fonts and logos.** They are gone from the branch tip and from the new `gh-pages` commit, but earlier commits on `main`, on this branch and the first `gh-pages` commit still hold them, and `main` still has them at its tip until this pull request is merged. Removing them fully means rewriting history and force pushing, which was not done.
2. **The old Bentley logo exports inside screenshots.** `deck/images/11-logos-board.png` is a picture of the Figma logos board. It is still in the repo (not used on the site). Delete it in a normal commit if you want it gone.
3. **Nothing was removed in Figma.** The first-pass brand grid, the 3x export copies and the Shortlist page are all additions. Delete the "Exports, 3x copies" page yourself if you do not want it.
4. **Unused files left in place:** `web/src/pages/Brand.jsx` and `Hmi.jsx` are no longer used by the site and were not deleted.

## Proposed heroes (unchanged, with your decision applied)
| Task | Hero |
|---|---|
| Task 1, in-car home | HMI glass live home (`deck/images/01`), brand-flat home as support (`02`) |
| Task 1, app landing | Bentley dashboard, light (`03`) |
| Task 1, web page | Torcal range page (`04`, and live at `#/prototype/web`) |
| Task 2, concept | Car remote with Prepare for departure, in Glass (`05`, and live at `#/prototype/app`) |

## Links
- Pull request: https://github.com/JakeRayner/Bentley/pull/1
- Site, once Pages is on: https://jakerayner.github.io/Bentley/
- Figma, Shortlist: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=437-2
- Figma, HMI screens grid: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=393-2
- Figma, brand per-mode grid: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=441-43449
- Figma, 3x export copies: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=444-3
- Demo guide: `DEMO.md`. Deck outline: `deck/outline.md`. Glass photo guide: `web/public/assets/glass-capture/README.md`
