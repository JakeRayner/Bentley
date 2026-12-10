# Update, 10 December: dark is white on black

Jake's call: Heritage White text on black is out. Dark text is white again (secondary text a neutral light grey), in the site, both prototypes and the deck. Bentley Green stays the action colour in brand dark.

# Update, 10 December (fifth pass): Figma parity, four materials, fewer words

## What changed
1. **Every design system board in Figma is now on the site.** 37 boards, 109 sections, exported at full size from the "Brand design system" and "HMI design system" pages and shown section by section, laid out exactly as in the file. Click any section to see it at full size.
   - Foundations: Colour, Typography, Layout, Icons and Telltales, Logos, Imagery, Device Frames.
   - Components: Controls, Inputs, App Components, Web Components, Configurator Components, In-Car Components, Kombi Cluster, Alerts and Controls, Detox Dials.
   - Examples: Templates, Screens and the three working prototypes.
   - All inputs are on one page; all 35 telltales and the whole icon library are on one page, laid out as in Figma with no boxes.
2. **Words stripped.** Every page is a title and its content. No sublines, no rules lists, no do and do not. Colour reads "Primary Colours" and "Shades".
3. **Squared off.** No rounded corners in the site chrome. Boxes use a light shadow, not an outline or a divider.
4. **Top switch:** Brand, In-Car, Crystal. Crystal is disabled for now. Light and dark sit beside it. G switches Brand and In-Car, L switches light and dark.
5. **One system, materials on top.** `material` is one prop: flat, glass, embossed, crystal.
   - New Materials page: the same components, the in-car home and the app landing in all four, as a 2 by 2 (Current and Next by Light and Dark), ready to screenshot.
   - Both prototypes have the four-material switch. L flips light and dark within the same row.
   - Dark text is Heritage White (#DCD8C0), not pure white. Bentley Green is the action colour in brand dark.
   - Embossed white keeps a visible edge on every control, not only a shadow.
6. **Drive modes, refined from your photographs of the car.** Sport is a clear blue, Comfort amber to red, Refresh a fresher green, Dirt and Trail orange with a dusk purple, Snow and Grass cool white, Bentley silver with a lilac cast. The Drive Modes page shows each as a tile with the real crystal artwork, tinted, the circle outline and Curated Experiences, which is on and switchable in every mode, in amber.
7. **Light in-car is quieter.** Warm paper instead of pure white, soft shadows, and deeper, less saturated mode colours.
8. **Deck slide 3 is now "One system, four materials"** (it replaces "two expressions", so the deck stays at eight). `deck/outline.md`, `DEMO.md` and the slide images are updated.

Checked at 1920 x 1080: 31 pages, three prototypes in every material, eight slides. No console errors.

## Decisions I made that you may want different
- **The top switch follows what you typed** (Brand, In-Car, Crystal disabled), not the four-material switcher in the pasted brief. The four materials are on the Materials page and in the prototypes.
- **Component pages are pictures of the Figma boards, not live code.** That is how every component and frame got in, exactly as drawn, in one pass. The live code is the Materials page and the three prototypes. The earlier live component pages (configurator, 14 extra components) are out of the menu; their old addresses redirect.
- **Figma's purple component outlines** were painted out of the exports. Faint traces may remain on a few sections.

## Skipped for safety (edits, not additions, to Figma)
1. **Figma variables are unchanged.** Heritage White dark text, the refined drive mode colours and the quieter light in-car colours are in the web only (`web/src/materials.css`). The values are there to copy into the Theme collection when you are happy with them.
2. **Section names in Figma are unchanged** ("Brand colours", "Core palette"). The site shows "Primary Colours" and "Shades" over a crop.
3. **The Figma deck page still has the old slide 3.**
4. **Embossed and Crystal do not exist in Figma yet.**

## Seen in the Figma boards, not fixed
- **Inputs, dark:** the fields render as white boxes on black. It looks like a fill that is not bound to the theme.
- **Device Frames and Templates** are very wide boards, so they are small until clicked.

## Top 5 to check tonight
1. The Drive Modes page against your photographs: are the six colours right, and is amber right for Curated Experiences in every mode?
2. The Materials page: is Embossed white subtle enough, and does Cut crystal read as "cut, not frosted" before the photographs are in?
3. Slide 3 and whether the 2 by 2 is the screenshot you wanted.
4. Whether component pages as Figma pictures is acceptable, or which pages you want as live code first.
5. The white input fields on the dark Inputs board in Figma.

# Update, 10 December (fourth pass): the site is now the design system

Jake's steer: the site must be the design system itself, not a write-up of the project.

- **Structure, after Apple's design kit:** Foundations, Components, Examples. Nothing else is in the navigation.
- **Components:** 22 shared components (was 8) plus 5 in-car only. New: icon button, link, search field, text area, select, checkbox, radio, slider, stepper, badge, banner, progress, dialog, navigation bar.
- **Every component page has four tabs:** Variants (every variant and state on one board), Configurator, Usage (in situ examples from the screens, then do and do not), Accessibility.
- **Three themes, switched at the top of every page (key G):** Brand (app and web), In-car (glass), Crystal (the future direction). Every shared component is drawn in all three, in light and dark (key L). Crystal is a drawn stand-in until the photographs are in.
- **Navigation:** search (key /), three collapsible sections with counts, a solid marker on the current page.
- **Examples:** a Screens page (in-car, app, website, every drive mode) and the three working prototypes.
- **Moved out of the navigation, still live by address:** Today (`#/today`), Directions (`#/directions`), the presenter page (`#/presenter`) and the deck (`#/deck`). The deck and `DEMO.md` are unchanged apart from the key names.
- Checked at 1920 x 1080: 48 pages, every tab and theme on every component page, three prototypes, eight slides. No console errors.

Not done in this pass: the Figma file has not been restructured to match (the Crystal theme and the 14 new components exist in code only), and the in situ images are crops of whole screens, not annotated.

# Status, 10 December (third pass)

Presenting on Teams, Wed 16 Dec. Everything below is on the branch `presentation-16-dec` and live at https://jakerayner.github.io/Bentley/ .

## The story the work now tells
Bentley has two visual languages that do not talk to each other: the brand book (web and app) and the in-car dark glass. The fix is one system with two expressions: a shared foundation, a Brand expression and a Glass expression. Then the app takes the car's material in an app-specific tuning, and the brand book learns from the car.

## What changed
1. **Design system site, restyled and restructured.**
   - Look: the Bentley Brand Book structure (Wings over the navigation, a photograph, a Bentley Green band, image tiles) in the Porsche Design System layout (tinted canvas, raised sheet, pill tabs, settings panel on the right). Neutral greys, Bentley typeface throughout.
   - Structure: Shared foundation, Brand expression, Glass expression. A Brand and Glass switch sits at the top of every page (key G), with light and dark beside it (key L). Brand components re-skin into Glass on the same tokens.
2. **Four new pages.**
   - Today: web, app and in-car side by side, with what differs.
   - Directions: the three app options, a verdict each, and contrast ratios indoors and outdoors.
   - Glass capture: shoot, extract, apply, tune, with the three photograph slots.
   - Glass accessibility: every text on glass pairing in all ten themes (70 of 70 pass AA), and the three app directions in dark and light, indoors and outdoors.
3. **App prototype (Task 2).** A direction switcher (1, 2, 3) re-skins the same screen live. Every direction is shown in an iOS frame and an Android frame side by side. Light and dark (L), glass layer on and off (G). The departure flow still works in all of them.
4. **In-car prototype.** M now cycles the drive modes, S opens the mode switch, G turns the glass layer off, L is light and dark, P is presenter view.
5. **Deck.** Rebuilt to three beats in eight slides, with the opening line on slide 1 and the three options on slide 6. `deck/outline.md` is rewritten. Slide images are in `deck/images/slide-01.png` to `slide-08.png` (1920 x 1080).
6. **Glass capture assets.** Swapping in the photographs is one step: drop `facet.jpg`, `edge.jpg` and `caustic.jpg` into `web/public/assets/glass-capture/`. The manifest is written automatically. See the README in that folder.
7. **Demo-proofing.** A hidden presenter page (`#/presenter`) links every screen in talk order. `DEMO.md` is a minute-by-minute run sheet with keys, a local fallback and five backup clips to record. Checked at 1920 x 1080: 33 pages, three prototypes and eight slides, no console errors, every button clicked.
8. **Deck in Figma.** A new page, "Presentation deck", holds the eight slides as editable 1920 x 1080 frames in the Bentley typeface: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=449-3 . The product screens inside them are scaled duplicates of the existing frames. Two differences from the web deck: the cover screens are flat, not tilted in 3D, and the contrast figures on slide 6 are typed, not calculated.

## Links
- Site: https://jakerayner.github.io/Bentley/
- Presenter page: https://jakerayner.github.io/Bentley/#/presenter
- Deck: https://jakerayner.github.io/Bentley/?slide=1#/deck
- Today: https://jakerayner.github.io/Bentley/#/today
- Directions: https://jakerayner.github.io/Bentley/#/directions
- App prototype: https://jakerayner.github.io/Bentley/?opt=3#/prototype/app
- In-car prototype: https://jakerayner.github.io/Bentley/?demo=1#/prototype/in-car
- Website prototype: https://jakerayner.github.io/Bentley/#/prototype/web
- Pull request: https://github.com/JakeRayner/Bentley/pull/1
- Figma: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26

## Skipped or held back for safety
1. **Nothing was deleted** in Figma or in git. No force push, no history rewrite, no branch deleted.
2. **Apple assets.** Option 1 (Liquid Glass) is drawn in CSS as a generic blurred panel, and both phone frames are plain drawn shapes. But the Figma file still has 61 text labels set in SF Pro (phone status bars, by the look of them). I did not change them, because replacing a font across masters is not a duplicate-or-add change. Yours to decide.
3. **The "Today" screens are my rebuilds**, exported from the Screens page of the Figma file (Web A Home, App A Dashboard, In-car Home). No screenshots of the live products are used.
4. **Unused files left in place:** `web/src/pages/Brand.jsx`, `Hmi.jsx` and `deck/images/01` to `11`. Removing them is safe but was not needed.

## Honest limits
- **Contrast figures are calculated, not measured.** Each direction is scored on the worst surface a line of text can land on. "Outdoors" adds reflected daylight equal to 10% of screen white, about a phone in open shade. The page says this. Option 2 passes indoors and fails outdoors (3.0 dark, 3.4 light for labels); option 3 passes everywhere (5.2 and 6.2 outdoors).
- **The claims on the Today page and slide 2** ("no dark mode", "follows it loosely", the table of differences) come from your brief and from what is visible in the rebuilds. I have not checked them against the live app.
- **Glass is still the drawn stand-in** until the photographs are in.
- **The website prototype's six ownership answers** are placeholder copy.

## Top 5 to check tonight
1. **Read slide 2 and the Today page** against what you know of the live site and app. One wrong claim there undermines the thesis.
2. **Drop in the crystal photographs** and look at the app prototype in option 3, light and dark. The fine tuning (`.cg-fine`) was set against the drawn facets and may need the tile size adjusting for real photographs.
3. **Run the whole talk from `#/presenter`** with a timer, at full screen. The three live demos add up to 3:15.
4. **Decide on the SF Pro labels in Figma** (see above).
5. **Record the five backup clips** listed in `DEMO.md`.
