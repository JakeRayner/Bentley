# Jake's feedback, 16 Dec 21:30 (dictated). This is the work list. Do strictly what it says; add nothing.

## 0. The model (applies to everything)
- Part 1 design system = two modes. LIGHT = the Brand Book: white, black text (not green text), white cards with a soft shadow, Heritage 50 only as a page background where white cards need to show. DARK = the dark infotainment style ("the design system should feel like the infotainment system in dark mode"). No "glass" in Part 1. Reduce transparency is only an accessibility fallback inside Dark.
- DARK reference (Figma BY-26): car stage background = the Scene inside frame 1038:204097 (a stage for the car; the car reflection is baked in, so make a clean version without the reflection for non-car uses); menu / doors / full-screen background = frame 1038:204409's background. Dark card and widget style = Jake's widgets on NEW DESIGNS (page 694:82724, sections 716:2191, 810:6078, 743:4844; widget components "Widget / Car / ..." and "Widget / Glass / ..."). Light widgets = 712:1525. What the real infotainment looks like, to stay aligned with: Reference frame 1038:204613.
- NEVER the ChatGPT glass plate in Part 1 (it was wrongly used as the dark background on the site, in Figma examples and on several deck screens). Glass, metal, wood plates and surfaces are Part 2 only.
- No stark plain-black screens: always the dark background with its shape and depth.
- No "AI-generated stand-in" labels and no "PROPOSAL" labels on any screen.
- The Bentley B is not used anywhere: use the full Bentley wings logo.
- Rules: delete nothing of Jake's, never detach, never move frames between pages (duplicate), leave "Old masters" alone, sentence case labels, British English, no em dashes, never "luxury".

## 1. Figma structure
- Top of the file: Design System, PART 1 SCREENS (1039:86043; everything from the design system), PART 2 SCREENS (993:13210; the new concept).
- On each screens page, FIRST a "Widgets" section: one place with all widgets. Part 1: Light and Dark (Reduce transparency optional). Part 2: Glass, Wood, Metal versions. Then, underneath, the designs that use them, one labelled row per deck slide in script order.
- Later the widgets move into the Design System page and the website matches.

## 2. Part 1 screens to fix or build (Dark unless stated; all on PART 1 SCREENS)
Car home and states
- Ring controls around the car: Doors, Frunk, Boot, Lower to load, Sunroof, Charge port, Lock. No Climate ring (controls are physical). Tidy the dots.
- Widgets below the crease on the home screens: Navigation, Now playing (Tame Impala), Range. Not the assistant, phone, small media and settings tiles.
- Top status bar: add a CarPlay icon, left of Navigation; same status bar on every screen.
- Sequence for the deck: resting state (no rings) → rings state → charging screen on the SAME dark background with the green battery (Battery Slab 3D). Charging app screen to match (ideate; doesn't need to be perfect).
- Home template: use the nicer template from the Figma design system (the one with the background and the red crease markings), then the populated home.
- Curation Engine: show all five modes as home screens in a row, plus the dial screen and the landing screens; app screens showing what the mode does to the app's background and theme.
- Customise controls: remove the rings around the car; the Done button uses the dark theme (not white).
- Rest views: drop the Breitling one; collect the better clock and photo options from the file side by side for Jake to choose; the time-only screen keeps a dark background, not flat black.
- Kombi: its background matches the head unit; show the Kombis together with head unit and app to show it all matches.
- Media: full-screen media, no widgets at the bottom, better centred play controls. Navigation: no tabs at the top. CarPlay: an actual CarPlay design, inset like Tesla (fills the width above the status bar, not a takeover), with widgets below that are not media, phone or navigation. References: https://sm.pcmag.com/pcmag_uk/news/t/tesla-carp/tesla-carplay-support-reportedly-delayed-due-to-slow-ios-26_4t3w.jpg and https://512pixels.net/2023/05/carplay-stretched-too-far/
- Doors: top-down screen is good; improve the boot, bonnet and other icons around the render (use the infotainment reference 1038:204613); add an "Open all" button in the car; no flat white block buttons in dark. Sunroof: redo from the reference.
- Detox: restore the red dotted crease line / background on the infotainment screen; splash uses the dark background, not glass.
- Edit widgets: show editing in the car and in the app; "Updated from your iPhone" arrives in the car as a toast.
- Calendar / send to car: one pair: the app sending a destination, the car receiving it, "Sent from your iPhone" inside the navigation card. No pre-screen.
- Ask Bentley (car): dark background; "Choose a prompt below" with about three suggestions as pills (rounded, spaced), more like an AI assistant.
App (Light and Dark)
- App home: Light quick-control circles use the white shadow style.
- Climate: must look like the car's climate screen: the same car render and visualisation, the same seat heat and fan controls; drop the tab bar for a bottom sheet or gradient; include the Curation bits.
- Doors: lock and open actions (close and lock, unlock and open, or open).
- Ask Bentley (app): like Claude or ChatGPT: text box at the bottom, suggested prompts above.
- Edit car home from the app: needs a proper design.
Web
- Slices are Light (white, green, flat, shadowed white cards) or Dark (the same card style as the HMI). The hero's "Torcal" box: no frosted glass panel with a button on top; the black box with a white Discover button is the reduce-transparency look, not default dark: fix. Header and hero must match (not white header on black).
- Configurator: the car render is squashed; dark tiles are wrong; tighten desktop and mobile using the design system components.
- Show more slices, especially white ones, next to the light app.

## 3. Part 2 screens
- Same widgets and layout per direction, but a more fundamental difference in feel: texture of Glass, Metal and stone, Wood and copper. Could use a side-on or top-down render in the app showing status visually; don't get carried away.
- Flat screens are wrong (white on white): fix, or drop Flat (Jake may drop it).
- Surface options board: no white box around it.

## 4. Deck (HTML). Tweaks now; no new screens until Jake approves them in Figma
- 3 The brief: no icons. An image per item: the three screens together, the design system, the new concept (a tease).
- 4 Process: a better diagram.
- Backgrounds everywhere: lively, with shape and depth like the car's dark background; never plain black.
- 6 HMI is dark: black background with several HMI screens on it. 7: swap the HMI screen for a different one.
- 8 Two modes: Dark side uses the DARK background, not glass; Light uses black text, not green; remove the title and the reduce transparency line.
- Then: car and app side by side in Dark; next Dark and Light; then Reduce transparency.
- 12 Curation: all five modes.
- 13 Design system: a mosaic / collage of lots of components in dark and light, laid out like https://jakerayner.com/assets/images/case/dg/plt-app-screens.jpg ; high-res.
- Slide numbers: stepped views show the same number twice; fix so it never looks like two slides with one number.
- 22 (drive mode / send to car): may be skipped. 28 and 29: probably not needed; fewer, better pairs.
- 30 Synergies: Porsche logo, Torcal next to the Cayenne (or the platform). Then a benchmarking slide. Then renders (dark only, green battery).
- 32 Everything together: more screens, a mosaic (horizontal or diagonal like the image above), mixing web, app, HMI, light and dark.
- Part 2 opener: keep; set the scene more. Flat may be dropped.
- 44 Physical to digital: better imagery; if in doubt, full-bleed images with the web components as boxes on top.
- 45 Making it real: better words and diagram. 46: images against the three points.
- 47 Close: centred, "Thank you" small on top, "Q&A" after.
- Overall: more flair, closer to the references Jake sent; feel like the website.

## 5. Design system website (web/, live)
- Light page background is Heritage 50 (not Heritage), and only where white cards need to show (Surfaces). Colour, Typography, Layout and frames, Icon library, Logo, Imagery, Drive modes, Core components: white background, no box around the examples.
- Mode switch: sun and moon icons, not the words Light and Dark.
- Dark mode uses the dark infotainment background and cards (section 0), not the glass plate. In Dark the whole site should feel like the infotainment.
- Opening a car page switches to Dark by default, and returns when leaving.
- Layout and frames (and any wide example): never clip at the margin; horizontal scroll runs edge to edge (to the menu and the right edge). Web components: no left/right scrolling; fit the page width including margins.
- Buttons: remove Primary small, Secondary small, Tertiary small. Inputs, checkboxes, switches, tabs, cells: same clean-up, aligned to the vehicle.
- Motion page: uses design system components; its dark is glass and must be the dark style.
- Battery slab: remove; keep Battery Slab 3D only.
- Play / pause and similar: tidy spacing.
- Examples: swap the old widgets for the new ones (Light 712:1525, Dark per section 0).
- Web components: Banner has three desktop types but one for mobile: add or explain. Card (dark): full-width image, then a 16 px margin around the lower half, like the light card. Image mosaic and image stack: in full-width containers. Menu: add the desktop menu. Option card: white with a shadow (Heritage 50 as an option); selected has the border around the whole card. A slice shown in white and black with no image makes no sense: show the image.
