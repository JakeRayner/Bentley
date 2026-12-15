# Update, 16 December, late: Opus prep (partial)

Done:
- Surface options in situ: ALL DESIGNS page (new, under DECK SCREENS), board 988:5074. 13 shortlisted options (Glass A to G, Wood A to C, Metal A, Flat A and B), each on a copy of Jake's car home 854:188939 and app home 754:5104 with its own plate. Only the card surfaces change. AA measured on every one, lowest 13.2:1 (Metal A, app). Waiting for Jake's pick per direction.
- claude-context/SCREEN-GAP-REPORT.md: final slide list (47), HAVE 19, NEEDS FIXING 21, MISSING 7, plus the Fable screens prompt.
- claude-context/FIGMA-AUDIT.md (page level), deck/slide-map.md (with the Fable deck prompt), claude-context/DEMO-ROUTE.md.
- Component count: 2,247 components, 289 sets, unchanged.

Not done (see FIGMA-AUDIT.md and slide-map.md): frame-level audit and moving frames into ALL DESIGNS (held back after the lost move), design system changes in section 5 of the brief (themes, widgets, web components, Brand Book audit, motion), mockups, 3x exports, diagrams, crossfades.
Open: Flat B in situ keeps white status-bar icons on the light background; the two Google Docs were not readable through the Drive connector.

# Update, 16 December, later: plates in, P2 / Stage, glass styled

- **Plates** (Background files only; no Stage files, no Flat files): Glass VAR01, Metal VAR01, Wood VAR03, picked as the calmest and darkest of each set. CAR_BACKGROUND in every car Plate layer, APP_BACKGROUND (3x) in every app Plate layer, image fill set to fill (crop), never stretched. Sources kept in the Components section https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12837. Every plated frame keeps "AI-generated stand-in for a captured surface".
- **Scrims** (a "Scrim" layer over the plate, the image is untouched): Glass car 10%, Glass app 30% (the facets sit behind the header), Metal 15%, Wood none.
- **P2 / Stage** https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=975-13391 (Size Car, App): soft seat, light pool, feathered contact shadow. No horizon line, ridge, glow ring or reflection. Under the car render in every glass, metal and wood frame with a car.
- **Glass**: the Glass variants of P2 / Card, P2 / Ring Control and P2 / Climate Bar use Figma's native Glass effect (refraction 0, dispersion 0, frost 24), a dark tint, a 1 px light edge, a fine inner bevel line and four corner facets. Square edges. All 18 glass frames update through the instances.
- **Contrast, measured from the rendered frames** (white text, worst background in each region): Glass car 18.2:1 plate, 18.4:1 cards, 18.6:1 climate bar; Glass app 15.5:1 plate, 17.7:1 cards. Metal car 16.9:1 plate, 9.7:1 cards; Metal app 14.2:1 plate, 7.1:1 cards. Wood car 18.9:1 plate, 9.6:1 cards; Wood app 16.9:1 plate, 12.4:1 cards. All pass AA. The captions under the frames carry these numbers.

## Open
- The car renders have a baked dark background (blend mode Lighten), so the contact shadow only shows below the render's edge. A cut-out render would let it sit fully under the tyres.
- Flat frames have no stage (Flat has no plate or material).
- Flat light app: status bar text still white (SF Pro licence).

# Update, 16 December, morning: Part 2 material directions and the car and app screens

## Figma (BY-26)
- Page "Part 2: material directions" https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-9293
  - Components https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12837: P2 / Card https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12838, P2 / Ring Control https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12839, P2 / Climate Bar https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12840. Property Material (Flat, Glass, Metal, Wood) x Mode (Light, Dark; Glass is dark only) x Size (Car, App). Backgrounds are DS Surfaces instances. Metal adds a knurled diamond edge (P2 / Part / Knurl Strip, Knurl Ring), Wood a hairline copper edge. Flat dark is a Bentley Green tile, new to the system: BY DS to review.
  - Directions: car + app home for Flat light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=970-11837 / https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=971-17612, Flat dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=970-12361 / https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=971-17868, Glass https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=970-12805 / https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=971-18067, Metal and stone https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=970-13097 / https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=971-18205, Wood and copper https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=970-16686 / https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=971-19581. Comparison, the same app home in four materials https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=970-17129.
- Page "Car and app screens" https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9350, Glass layout
  - Group 1 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9351: car home with ring controls next to Doors, Frunk, Boot, Squat, Sunroof, Charge port, plus Hide; four rest states (widgets, clock and photo with charge, wallpaper, black with the time); car charge (side view, Battery Slab 3D, charge widgets); app home; app charge; app Curation preconditioning.
  - Group 2 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=968-10067: Ask Bentley car and app (plans the charge and departure), app edit the car home, app calendar to car, car home with the calendar destination at the front.
  - Group 3 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=969-10629: app wellbeing (seat heart data, Apple Health), app music queued to the car.
- Plates are placeholder rectangles named "Plate: [material] [car/phone] dark", each frame labelled "AI-generated stand-in for a captured surface". Flat has no plate.
- PROPOSAL labels on: departure with a Curation mood, Curation preconditioning, scent, remote music, Ask Bentley planning and learning habits, calendar and home automations, seat heart sensors, mood sensing, Apple Health.
- Glass surfaces for Fable: claude-context/FABLE-TASKS.md.

## Proposed, not designed
- Digital key.
- Metal and Wood in light mode (components exist, no screens).
- Lock, doors and sunroof sheets opened from the rings (the rings exist; the sheets don't).

## Open
- Flat light app: the iOS status bar text stays white (SF Pro: Figma needs the Apple font licence accepted before it can be recoloured). Fix by hand in Figma.
- The rest state photo is the existing photo from the file; swap for the owner photo Jake wants.
- Contrast on glass, metal and wood cards is estimated (translucent surfaces); measure once the surfaces are final.
- Group 1 and 2 screens are not yet in the deck (waits for Jake's deck templates).

# Deck feedback from Jake, 16 December (logged, not acted on yet)
Deck changes wait until the designs are finished and Jake sends templates and examples.
- Use the Light font weight more.
- Some screens in the deck are wrong; some are clipped too much.
- The diagram slides don't look good.
- Export everything as high-res 3x PNGs (some assets are still too low res).
- More web design screens are needed.
- The Figma outline page (DECK 16 Dec: screens by beat) is a good starter; the Part 2 work will bulk it out and may replace some screens.

# Update, 16 December, early hours: final script in, deck on the 14 beats, Figma outline of every deck screen

## Deck
- `web/src/deck-script.js` is the final script from `claude-context/FINAL-PACK-16-DEC.md`: 14 beats, 15:00, 1,531 spoken words. Each beat's words are the speaker notes (N), split across its slides. `deck/script.md` regenerated.
- 30 slides in beat order, then appendix A1 to A6 (slides 31 to 36). Dropped "Dark leads, on every platform" (no longer in the script). Added slide 25 "Physical to digital" (stand-in pictures until the material shots exist).
- Presenter run sheet (`#/presenter`) follows the new times, with three demos at 4:45, 6:30 and 13:00.
- No new AI imagery added.

## Figma: page "DECK 16 Dec: screens by beat" https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=955-9293
One section per beat, one 1920 x 1080 frame per slide. Existing screens are copies of the real frames (originals untouched). Dashed boxes: red TO DESIGN, orange JAKE, blue DECK (built in code), green EXISTS, grey NICE.

## Design list (pack section 3): done and missing
| Item | State | Where |
|---|---|---|
| MUST 1 Opening, old work | Title done. Old app and HMI: Jake, only if public | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=955-9481 |
| MUST 2 Process strip, exploration board | Board exists (6 concepts). Strip = deck diagram | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=955-9495 |
| MUST 3 Today's estate | Exists. Gap notes in the deck | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=955-9861 |
| MUST 4 Three themes, web slices | Exists. Missing: screenshot of the live flat green slice (Jake) | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=955-11805 |
| MUST 5 Design system | Exists, demo | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=955-12670 |
| MUST 6 Car wireframe, final, hero variants | Final and 4 variants exist. **Wireframe: to design** | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=956-14498 |
| MUST 7 App iOS and Android, web, configurator | iOS, web, configurator exist. **Android app home: to design** | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=956-15492 |
| MUST 8 Same-feature pairs | Climate and doors exist. **Sunroof car and app, app splash: to design** | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=956-16864, https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=956-16870 |
| MUST 9 Widgets, VW Group container | Exists (container is older style, check) | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=956-17000, https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=956-18057 |
| MUST 11 Divider | Deck slide 21 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=956-18674 |
| MUST 12 Mood boards, exploration incl. flat | Boards exist. **Flat car and app home: to design** | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=957-13450 |
| MUST 13 Three app options | In code (app prototype ?opt=1 to 3), not in Figma | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=957-13456 |
| MUST 14 Physical to digital | **Jake's photos, then abstracted surfaces and the UI on them: to design** | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=957-13520 |
| MUST 15 New direction screens | Base screens and Ask Bentley exist. **On captured surfaces, Android, contrast notes: to design** | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=957-13530, https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=957-14029 |
| MUST 16 Sign-off flow | Deck diagram (slide 28); wording to update to proposal, brand, HMI and engineering, VW Group | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=957-14631 |
| NICE 10, 17 | Not started | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=956-18668, https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=957-13460 |

## Still open
- The three CHECKs (audit fix, capture room, old work), in the notes as CHECK lines.
- Deck slides for the TO DESIGN items swap in once the screens exist.

# Update, 11 December, afternoon: three patterns kept, new car, app and web designs, deck rebuilt again

The owner's decision: keep only Facet Field (with flat embossed cards), Solid Light and Chrome Rim. Solid Light's light is diffused across the whole background. New designs for car, app and web in both styles, and a better deck on the three-act story.

## Figma (BY-26, page "Cut Light explorations", three new sections added, nothing existing edited or deleted)
- Car https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=646-18371
  - Solid Light, Bentley, dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=649-18371
  - Solid Light, Sport, dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=650-18611
  - Solid Light, Comfort, daylight study https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=651-18928
  - Facet Field, dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=652-18806
  - Facet Field, daylight study https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=652-18988
- App https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=646-18372
  - Solid Light, Bentley, dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=650-18904
  - Solid Light, Sport, dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=651-18641
  - Solid Light, Comfort, light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=651-18738
  - Solid Light, Sport, light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=651-18833
  - Facet Field, dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=653-19237
  - Facet Field, light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=653-19294
- Web https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=646-18373
  - Solid Light, Bentley, dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=650-18494
  - Solid Light, Comfort, light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=651-19174
  - Facet Field, dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=653-19048
  - Facet Field, light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=653-19143
- Every frame carries its measured contrast line. All text passes AA. Lowest: 4.0:1 on a 24 px value (app, Solid Light, Bentley, dark; the large-text threshold is 3:1) and 4.7:1 on a 28 px label (car, Solid Light, Sport).
- The car in its environment is a clone of the existing environment home scene. The originals were not touched.
- Overviews: `deck/images/chosen-direction-car.jpg`, `chosen-direction-app.jpg`, `chosen-direction-web.jpg`.

## Site
- Cut Light Patterns (`#/foundations/cut-light`) now shows three patterns and a Together section with two live compositions. Spectral Edge, Prism Sweep and Cut Glass Tile are removed from the page, the kit and the CSS.
- Kit: `Tone`, `FacetField`, `Emboss` (`.cl-emboss`, `.is-pressed`), `Ambient` (`.cl-ambient`), `SolidLight` (`.is-quiet`), `ChromeRim` (`.is-glass`).
- Measured contrast on the page, worst of four modes: Solid Light 4.8:1 dark and 8.5:1 light; Facet Field 19.8:1 and 18.8:1.

## Deck
- Rebuilt: eight slides and a four slide appendix (A1 to A4) for questions. The three acts (the gap today, one system, where it goes next) are marked top right on the slides.
- Every picture is a full-size export of a real Figma frame (`web/public/deck/g`). Slide images: `deck/images/slide-01.png` to `slide-08.png` and `slide-A1.png` to `slide-A4.png`.
- Slide 6 is now "Where it goes next: Cut Light" with the new car, web and app designs; its live demo is the Cut Light Patterns page. The three app routes (why not platform glass) moved to appendix A4, with the app demo button.
- `deck/outline.md`, `DEMO.md` and the presenter page (`#/presenter`) follow the new slides.

## Skipped or changed, and why
- **Figma patterns not deleted.** The boards for Spectral Edge, Prism Sweep and Cut Glass Tile and the sections Option A, B and C stay on the page, because the rule is add only. The owner can delete them.
- **The Figma deck page (449:2) was not changed**, for the same reason. The browser deck is the current one.
- **Ambient light is below the brief's strength in places** (Bentley dark 10 to 14 percent, light app frames 11 to 18 percent): stronger turned the scene flat grey or solid peach.
- **Dark emboss is stronger than the recipe** on car, app and web: at the recipe values the cards read as flat black boxes.
- **Light Sport glow uses #2F6BFF** on the app, because #2A44D0 reads lavender once blurred. The token itself is unchanged.
- **Existing app components** (greeting, vehicle name, range, button) are not used in the new app frames: they are white-surface designs. The home indicator, icons and car render are instances.
- **The web Solid Light frames use a custom header** (wings, text links, pill action); the Facet Field frames use the `Web / Header` instance.
- **Check rounds:** the designers did two to three screenshot rounds per frame, not four.
- **Prototypes** are not switched to the new materials; the demos stay as rehearsed.
- **Weakest:** dark Facet Field emboss is subtle; Solid Light in Bentley mode (white light) leans towards grey frosted boxes; the car render is slightly soft at web hero size; journey, now playing and the launcher sit below the crease, as in the existing environment home.
- **Still needed from the owner:** crystal photographs for slide 7 (capture room, darkroom) and the surfaces; backup videos; rehearsals.

# Update, 11 December: Cut Light explorations, deck rebuilt

## Figma (BY-26, new page "Cut Light explorations", nothing existing edited or deleted)
- Page: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=631-17659
- Patterns section: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=631-17660
  - 01 Facet Field https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-17875 . Rule: tile and panel backgrounds only, always under a solid text plate.
  - 02 Spectral Edge https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=634-18339 . Rule: edges of tiles and buttons only, one segment per element, never a fill.
  - 03 Prism Sweep https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=636-18371 . Rule: mode changes and ambient moments only, never behind live text, 1.2 s.
  - 04 Solid Light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=636-18800 . Rule: one primary status block per screen, mostly in light mode.
  - 05 Chrome Rim https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=637-18371 . Rule: selectors, dials and the mode switcher only.
  - 06 Cut Glass Tile https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=638-18371 . Rule: every interactive tile on the app and small screens.
- Option A, Facet Field and Spectral Edge https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=631-17661
  - In-car dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-18573 , in-car light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-18960 , app dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-19165 , app light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-19288
- Option B, Prism Sweep and Cut Glass https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=631-17662
  - In-car dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-17971 , in-car light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-18125 , app dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=634-18385 , app light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=634-18476
- Option C, Solid Light and Chrome Rim https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=631-17663
  - In-car dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-18278 , in-car light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-18426 , app dark https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-18800 , app light https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=633-18869
- Every frame carries its measured contrast line. All text passes AA (lowest: 5.5:1 on dark Solid Light in Bentley mode on the site; 6.9:1 in Figma).
- Captured texture placeholders are labelled and point at `web/public/assets/glass-capture/` (facet.jpg, edge.jpg, caustic.jpg).

## Site
- New page Cut Light Patterns: `#/foundations/cut-light` (all six, dark, light, in use, contrast, React and HTML code, drive mode switch). Files `web/src/ds/CutLight*.`
- CSS components: `.cl-spectral-edge` and `.cl-cut-glass` first, then the other four. Reduced motion: drift and sweep off, static end frame. Cut Glass falls back to a solid plate without backdrop-filter.
- Deck rebuilt (`#/deck`, `deck/outline.md`, `deck/images/slide-01.png` to `slide-08.png`), 1920 x 1080, laid out on the Figma slides. `DEMO.md` run sheet updated to the new slides.
- Overviews: `deck/images/cut-light-patterns-2x3.png` and `deck/images/cut-light-options-2x3.png`.

## Recommended pair: Cut Glass Tile with Spectral Edge
- They are the only two that work on every tile, at every size, without texture under text, so AA holds outdoors.
- The spectrum stays on edges, which is the restraint rule; the drive mode colour leads.
- Both are already code (`.cl-cut-glass`, `.cl-spectral-edge`), identical on iOS and Android.
- Prism Sweep is kept for moments (mode change, welcome). Solid Light is the light-mode primary block (Option C light is the strongest light frame).

## Skipped or changed, and why
- **Heritage White text in dark:** not used. The owner's 10 Dec rule (cream text on black is out) stands; dark text is white. The deck says white too.
- **/references/crystal/ and /assets/glass-capture/:** the first does not exist. The mood board is kept privately (benchmark sources stay out of the public repo). Placeholders point at `web/public/assets/glass-capture/`.
- **"Use existing components":** the pattern boards are swatches, so they use none. The option frames use the status bar, climate strip, iOS chrome and icon instances.
- **Light car frames** are labelled "daylight study": the car only ships dark.
- **Prototypes** are not switched to the new CSS components yet, so the demos stay as rehearsed.
- **Deck note cut off at slide 6:** slides 6 to 8 follow the existing outline. Where the owner's Figma wording differs from the note, Figma wins (for example "One system, four materials", the 2019 opening line).
- **Not fixed (owner to decide):** daylight Sport blue #2A44D0 reads lavender once blurred into a glow (Option C light, site Solid Light); the slide 7 crystal render has a pink cast; Option C light car shows "Bentley" in the drive mode tile while lit in Sport colour; status bar and climate strip masters have icons at 1.4 to 2 px strokes, and the climate strip "A/C" label is 14 px.

# Update, 10 December (sixth pass): one page per component, new home, light and dark only

Site work from the second chat (the Figma chat carries on in the boards). Everything here is live.

## What changed
1. **Home.** No film. The title and "Version 0.1" over the green Torcal, blurred. Six frosted glass tiles (Components, Colour, Typography, Icon Library, Layout and Frames, Templates), then Platforms (In-Car, App, Website), then Resources. Every tile opens a page that is in the menu. Source: `web/src/pages/Overview.jsx`, `overview.css`. Figma: WHITEBOARD page, `520:2` (this version), `504:2` (the earlier one Jake edited).
2. **Light and dark only.** The Brand, In-Car, Crystal switch is gone. A sun and moon switch sits top left of the content, selected one filled. L still flips it.
3. **One page per component.** The whole-board pages (Controls, Inputs, App Components and so on) are out; old links open the first component. Menu: Components (the shared set, each shown as Brand then In-Car), then App, Web, Configurator and In-Car Components for what only that platform uses, each A to Z. The list, names and one-line descriptions are in `web/src/docs/catalogue.js`; the menu is built from it in `docs/nav.js`.
4. **Component page layout** (`docs/PartPage.jsx`), top to bottom: a 64 px title, the description, the switches (sun and moon, then Component and Example), the component, then the code with React and HTML tabs. Component = the raw control with placeholder words (Title, Action, Label). Example = the control in a use case. The 16 shared components have both; platform parts are drawn with real content, so they show no Component and Example switch yet.
5. **Components sit on the page.** No shadow box and no backing panel behind them.
6. **Buttons.** Icon only rows (primary, secondary, tertiary) and full width buttons are on the Button page.
7. **Accordion.** The line is always at the bottom and moves down as the text opens. The plus folds into a minus (`PlusMinus` in `icons.jsx`: the library plus split into its two strokes). Same in the Website prototype FAQ.
8. **Rules box.** One style everywhere (`RulesBox` in `docs/DocKit.jsx`): white, soft shadow, small title inside. Logo Rules, Imagery Rules, Placement and Behaviour.
9. **Imagery** is now imagery in designs: the crop each placement takes, how a landscape and a portrait master crop, text on images, six rules and a link to the Brand Book. The six photography principle pictures are off the page (files still in `web/public/ds/imagery`).
10. **Materials** shows three surfaces in a row: Flat paper, Black and glass, Embossed white. No Crystal slot. Drive Modes is "Drive Modes / Themes". Crystal parts are out of the menu.
11. **Device frames.** iPhone Duo, open, in portrait (626 x 890) and landscape (890 x 626).
12. Light and dark follow the page switch on iOS Tab Bar, Config Nav and Commission Bar (they showed both at once). App Button is folded into Button.

## For the Figma chat (not done in Figma)
- Device frames board: add iPhone Duo, open, landscape (890 x 626) beside portrait.
- Logos and Icons boards: Logo Rules and Placement and Behaviour as the same box, white, small title inside.
- Imagery board: still the six photography principles.
- Controls board: icon only buttons and full width buttons.
- Accordion: line at the bottom when open, plus and minus.

## Not touched
- The deck (slide 3 is still four materials) and the two prototypes' material switch still name Cut crystal.
- `/foundations/tokens` and `/foundations/accessibility` still exist but stay out of the menu.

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
