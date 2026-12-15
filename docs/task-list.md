# Task list (from Jake, 29 Nov). Work in order; Figma first.

Status: [ ] to do · [~] in progress · [x] done

## 0. THE BIG BRIEF (Jake, 29 Nov, ~15:30, while away for a few hours). This governs everything below.
When Jake is back he wants **all** of these laid out nicely, sharp, solid UI:
- **All car screens** (head unit + Kombi), **all app screens**, **all website screens**, **all configurator screens**.
- **Two versions of design, kept distinct:** (A) designs that pull from the design system (current state, made **pixel accurate** to the reference screenshots first, then built on); (B) new designs that go further into the **glass theme**.
- **Every single thing in a screen is a DS component.** Options become **variants**. Nothing local except background styling, and even that should come from the DS. **All textures and glass come from styles and tokens** (effect styles, paint styles, variables) so a tweak applies to every component and screen.
- Redesign the pages Jake sent (web imports, configurator screenshots) with the design system and lay them out well, all mapped out.
- **Home screens and menu screens must look the same family** and sit together.
- **App:** follow the reference screens: car render at the top, widgets going down. Elevate slightly. Plus **Apple Watch, visionOS** and the other Apple devices. Lots of screens, all componentised.
- Specific fixes: **Kombi circles a bit too small** (make the dial bigger); **remove the "scratches" across the Kombi** (diagonal light lines); **curve safe area is wrong** on the head unit (re-measure where the screen curves); **the B on the Bentley mode must sit in a circle like the other mode icons, and be smaller**; **get better at glass**.

### Progress on the big brief (29 Nov, afternoon)
- [x] DS styles: 21+ paint styles (Glass/*, Accent/*, Light/*, Texture/*, Crystal/*) and 12 effect styles (Glass/Panel, Glass/Recessed, Glass/Accent, Glass/Accent halo, Glass/Accent row, Glass/Knob, Shadow/Hero, Blur/*), mood-bound via accent variables. Components reference styles, so tweaks apply everywhere.
- [x] Radius tokens: collection Radius now has modes **Bentley Digital** (square, default; Version B) and **Torcal current** (radius/control 14, radius/card 8, radius/row 10; Version A pixel-accurate). Screens set the mode.
- [x] In-car components in DS board 10 lib (76:158): Menu row (Default/Active with accent shine), Switch, Icon button, Segment + Segmented control, Quick setting (Stacked/Centred), Accent divider, Stage, Ambient light (light cast, sweep, isometric cube texture, vignette), Heading (Title/Subtitle/Accent/Mode name/Mode description), Mode item (shiny angular ring; Selected), Mode selector (5 variants), Pill toggle, Overlay header, Search field, Page dots, Torcal button (Glass/Accent), Kombi ambient. Icons added: Heart, Radio, Bentley B, Trash.
- [x] Car menu, Home and all five mode screens rebuilt from instances; Home uses the same Ambient light as the menu; real tile set (Wellbeing Coach, Radio). Mode content sits 48 px above the curve line (safe area). B in a ring, smaller. Crystal sculpture facets use Crystal/* styles (lit, back-lit, mid, shadow, specular, dispersion, cut edge).
- [x] Kombi: scratches hidden, Kombi ambient added, dial 500 px, crystal gauge cuts use Crystal styles, ring uses Glass/Ring.
- [x] DS board **16 App components** (110:1453): iOS status bar (Light/Dark), Dynamic Island; Version A components (Header, Car carousel, Greeting, Button, Status line, Range, Info cell, Doors diagram, Remote card, Tabs, Banner, Notification row, Tab bar, Section gap); Version B glass components (Ambient, Top bar, Hero, Action button, Widgets: Range, Climate, Doors, Charging, Curation, Provenance; Tab bar; List row; Detox preview; Button).
- [x] Screens: **App · iPhone · Version A** (Dashboard, Dashboard scrolled, Car remote, Notifications) and **Version B** (Home, Home scrolled, Remote, Detox screen customiser).
- [x] (29 Nov, later) Watch, visionOS, widgets; web A (home, Torcal) and web B (glass Torcal); configurator A (model, powertrain, Bentley Suggests, paints, summary) and B (desktop, Comfort preview, iPhone); in-car B (widget home, square car menu in Refresh, customised Detox with crystal gauges); DS boards 13 to 15 for app, web and configurator; DS page re-flowed 00 to 15 left to right; kit references in a section.
- [x] Master theme pass (light and glass, no outlines, no radius, underglow menu row, dark-accent switch off, streaks replace hexagons, blue light back on Home), crease at y 1070 with nothing straddling, mode colours re-sampled from the light streaks (tokens regenerated, check passes), Modes and Curation section in DS board 02, Torcal-style icons drawn (no icon library exists in the public brand book), crystal gauge restyled (glitter ring, single left light leak, shade).
- [x] Radius refined (Jake): in-car Torcal current = 4 px controls and cards, 2 px rows; web and Bentley Digital = 0 (sharp green buttons). New in-car components: Radio, Cell (Default/Selected), Tabs, Quick setting states On/Off/Disabled. Search field = transparent box with underline. Kombi Streams view (particle light streams, centre speed). Mode graphic rebuilt as the start/stop crystal ring in perspective (306 four-face pyramids). B icon small, in a ring.
- [x] Neon selected state (Jake): `accent/neon-start` to `accent/neon-end` per mode (Comfort = Jake's #e25c00 to #f08200), white Light labels (`text/on-neon`, large text, passes 3:1 on the start colour); applied via `Accent/Fill` to buttons, tabs, switches, segments, radios. Icon buttons 20 px radius (`radius/icon-button`). Segments and tabs 62 px high. Glass tile icons 84 px, Light labels; Home blue light brighter. Climate strip: fan icon centred. Crystal gauge no longer clips (no hard lines on the Kombi).
- [x] (29 Nov, evening) Mode colours per Jake: Bentley blue silver #8fb6dc (from press eyedrops, brighter), Comfort maroon #cf4b5b, Refresh green #79b85c, Dirt & Trail orange #e8893a (the orange car-menu photos are this mode; car menu now in Dirt & Trail), Snow & Grass grey emerald #8fb8a8.
- [x] Button tiers (Jake): **Super primary** = neon gradient, 24 px round in car, major actions only (ride height, sunroof). **Default selected** = `accent/strong` calm mode colour, white text AA 4.5:1 (`Accent/Selected` style) on segments, switches, radios, default buttons. Neon ends darkened so white icons hold 3:1. Check passes.
- [x] Official Apple status bar (copied from Jake's kit Lock Screen) with time and Dynamic Island in Apple's positions; all frames updated; separate island instances hidden. App / Tab bar · Glass rebuilt on Apple's Liquid Glass and tab buttons (selection bubble), Light and Dark rows; swapped into app A and B. Menu, status bar and climate icons 2 px.
- [x] DS: board 10 regrouped (Light and surfaces, Chrome and navigation, Controls, Cards and modes, Crystal); board 07 Input field matrix (6 types × 6 states); board 06 Button matrix (7 rows × 5 states + With icon) plus "Buttons in use · side by side" (in-car, brand book and bentleymotors.com, Bentley Digital); icons board Torcal set row.
- [x] Kombi from the new photos: telltales in bottom rows (left and right), tyre telltale top right; Kombi message (IOD) component with thin outline; start-up sequence frames (Welcome, ring fades in, light travels the ring, speed reveal with message) and Shut-down · Goodbye with trip summary; DS template zones moved to the bottom.
- [ ] Jake's new reference photos and two videos: not saved anywhere I can read. Jake to drag them into the Figma Reference page, or save to `reference/kombi/` and `reference/videos/` (frames extracted with imageio-ffmpeg, which needs a pip install; ffmpeg is not on the Mac).
- [x] (29 Nov, late) Overlaps cleared: board 10 laid out by rendered bounds (audit: 0 intersections); 22 auto-layout frames set to hug. Board 01 is now "Colour, modes and curation": A brand, B HMI and drive modes, C curation themes, D status and telltales, each in dark and light. Board 06 is "Controls · Brand and HMI": matching rows (buttons, icon buttons, switches, radios, tabs, segmented, cells, toggle cards, inputs), brand on white and HMI on black; new Brand component sets and Torcal / Input field.
- [x] App: icon-only Liquid Glass tab bar with the B for home; plain list rows, smaller switch, larger text; status display (status vs controls); Version B light section; glass tints follow the theme (`glass/tint-*`). Watch rebuilt. Home in every mode (home light follows the mode). Kombi re-laid exactly like the production photos (telltales in tight bottom rows, small range, time bottom right, BENTLEY + gear at right edge, tyre top right), zero telltale/content overlaps. Device frames: Home Indicator at native width, centred; status levels pinned right.
- [x] **Concepts page:** 10 in-car home concepts and 10 app home concepts, each with a brief-based rationale.
- [ ] Next: DS board 06 panel showing the web vs in-car button inconsistency side by side; re-flow DS board 10 lib into a labelled grid; iPad, Mac, App Store template; Porsche app references.
- [ ] **Official iPhone status bar:** the API cannot import kit components. Jake to drag one "Status Bar - iPhone" from the iOS 27 kit onto the canvas; then swap it into every iOS frame (currently an SF Pro spec build plus the official Home Indicator).
- [ ] Older next steps: Watch, visionOS, widgets; Detox in-car screen check; web (Version A from Jake's html.to.design imports, Version B glass); configurator (A current state from Jake's screenshots, B redesign); final layout of the Screens page by section; head-unit template zones (safe area 48 px above curve).

## A. Figma: in-car (priority)
- [x] Mode colours from validated sources: sampled from Jake's reference frames (Experience Mode screens). Bentley silver lilac, Comfort copper, Refresh sage, Dirt and Trail amber, Snow and Grass ice; Sport not seen (proposal). Home light: crystal blue from press imagery.
- [x] Build in-car UI with complex shaders and glass effects to match the car (Figma first-party shaders: light rays, refraction, caustics, bloom).
- [x] Home screen ("car menu home") matching the reference: status bar with home icon left, **icons top centre** (navigation, media, phone, car, not the mode), connectivity and time right; search with mic; glass tiles (Navigation, Media, Phone, Car, Apple CarPlay, Android Auto, Sound, App Studio, Devices, Settings); Detox button; climate strip.
- [x] **Car menu screen** (the "Car" app), using the new menu reference images in Figma (cells and list rows).
- [x] **Mode change screen** matching the references: "Active Mode: X", crystal sculpture render, mode name, one-line description, Curated Experience toggle, mode icon row. All validated modes.
- [x] **Detox mode screen**: the Bentley logo illuminated in the centre (reference image in Figma).
- [ ] Customised Detox / StandBy variants: digital gauges (compass, outside temperature, clock), widgets, rotating photos; set up from the app.
- [x] **Cluster with the circle** (central ring), in the same glass and shader style.
- [x] Put all in-car UI, device and web mockups on a **separate page** from the design system.

- [x] Refinements (29 Nov): glass tiles without outlines (top-lit gradient, specular edge, sheen, background blur, Glass); shiny Driving tab with mode-bound gradient (gradient stops bind to accent/glow variables); crystal fades into the screen below; real Bentley B badge in the mode row; Kombi crystal ring around the circle; telltales reduced to 28 px; curve marker on every in-car screen and a curve zone in the head-unit template; design-system Kombi template matches the screens; Torcal component masters moved into DS board 10; earlier concept screens use the correct status bar.

Notes: Figma first-party shaders are not available through the API in this file (listAvailableShaders is empty), so effects use the native Glass, Noise, Texture, blur and gradients. Translucent mode washes use alpha variables accent/glow-12/24/40/70 (bound fills drop paint opacity).

- [x] Kombi fix (29 Nov): dial centred in Park and Drive, P R N D inside the dial, frames 1920 × 506 to match the DS template; fixed telltale slots (left zone lighting and chassis, right zone safety and powertrain); DS template shows all 35 telltales as a bulb check.
- [~] **Glass pass (Jake, 29 Nov, Car menu photo):** almost nothing flat. Active cell has an accent gradient and a bright shine line along its bottom edge; glowing accent divider between menu and content; translucent switch tracks; glass quick-setting cells with a bottom shine; light cast across the screen background; subtle gradients and a very subtle cube (isometric) texture. Think Apple TV and Apple glass themes. Use the glass recipe from `glass-1.0.0/SKILL.md` (translucent ~5% white fill, hairline light edge, backdrop blur, ambient radial light, deep soft shadow, weights 300 and 500) but not its navy/mint palette or pill radii. Build every piece as a DS component, then swap the screens to instances. Note: the real Torcal UI uses soft rounded corners on pills and buttons; our DS is square by Jake's decision. Flag it.
- [x] Car render on the in-car Car menu replaced with the configurator CGI (Torcal First Edition, transparent cut-out).
- [x] Copy skill page in Figma ("Copy skill" page, three boards: overview and two layers; register and examples; rules, workflow, sign-off, limits, AI disclosure).
- [ ] **Bentley Light over Regular everywhere** (Jake, 29 Nov: "make it look classy"). Regular only for small labels and in-car glance text where legibility needs it. Also update type tokens and the site.

## B2. Configurator (Jake, 29 Nov)
- [ ] Add the configurator to the work: current state screens in Figma (from Jake's screenshots: model select, powertrain, Bentley Suggests, Paints step) rebuilt with DS components, plus a configurator component set in the DS (sub-bar with Retrieve, Save, PDF, Enquire to buy; step tabs; category tabs; paint swatch; model card; spec stat; suggestion card; summary tile; spec table row; commissioning code; view tools).
- [ ] Then a redesign of the configurator, "way better".
- Assets: `reference/configurator/` (renders extracted from the configurator PDF), Figma Reference R6 (renders and details), R9 (PDF pages imported by Jake), R7 and R8 (bentleymotors.com home and Torcal range page, html.to.design). Jake's configurator screenshots were sent in chat only: ask him to drop them into Figma.

## B. Figma: devices and templates (use the official libraries in the file)
- [ ] Fix iPhone frames: add **status bars**; place Dynamic Island and home indicator as per the iOS GUI kit (iOS and iPadOS 27 library).
- [ ] Starting screens and templates built from the official components: iOS and iPadOS 27, macOS 27, watchOS 26, visionOS 26, Material 3.
- [ ] **App Store screenshots template.**
- [ ] Bentley connected car app mockups across Apple Vision Pro, iPhone Duo, Apple Watch, iPad, Mac app and **widgets on every Apple device**; app screens for each device and widget mockups.

- [ ] **App redesign (Jake, 29 Nov):** the current app screens look like a wireframe. Rebuild on official iOS 27 components (status bar, tab bar, toggles, Liquid Glass buttons and material, home indicator). Dark mode = glass tiles with the same feel as the in-car menu; light mode = Bentley green and white. Blocked on: Apple kit components cannot be imported by the API ("Not permitted to upsert from library"); Jake to place one instance of each kit component in the file so they can be duplicated. Material 3 imports work.
- [x] Cluster rebuilt (29 Nov): Park view (diagonal crystal light lines, BENTLEY + P, time, temperature) and Drive view; new Torcal / Crystal gauge component (top-down cut crystal ring with light sweeping through it from inside, after the Cumbria Crystal footage); DS Kombi template synced.

- [ ] **App prototype glass skills (Jake, 29 Nov):** `https://github.com/zakisheriff/Claude-Liquid-Glass-Skill` (native iOS 26 Liquid Glass only: SwiftUI `.glassEffect`, or Expo `expo-glass-effect` GlassView/GlassContainer and expo-router NativeTabs; haptic on every touch; tint only for meaning; test Reduce Transparency) and `npx skills add https://github.com/affaan-m/ECC --skill liquid-glass-design` (SwiftUI/UIKit/WidgetKit Liquid Glass patterns). Both read and reviewed 29 Nov (copies in the session scratchpad); install when the prototype starts. They conflict with hand-made glass, so the prototype uses the native components and the Figma glass is the design intent.

## C. References and assets
- [ ] Porsche connected car app references: images and videos from https://www.porsche.com/uk/my-porsche-app/ and https://apps.apple.com/gb/app/my-porsche/id1559529059 into the Reference page. (Likely tech base for the Torcal app.)
- [~] Car imagery: ideally a high-poly 3D model; otherwise official images to cut out (top-down, side profile, front, rear, three-quarter). Done: R5 board with 7 official studio views + side cut-out (low-res source). Still needed: high-res side and top-down (retry top 3/4 upload), a real 3D model (none public).

## D. Copy (waiting: Jake to confirm the Figma file is private before the run and the skill page)
- [ ] Run the `bentley-copy` skill (`.claude/skills/bentley-copy/SKILL.md`, written by Jake's other session): two layers, function first (Porsche Design System style) then Bentley voice without changing information. First run suggested: Torcal home screen copy in all Curation moods.
- [ ] Use the same skill to write the deck.

## E. Deck notes (remember)
- One high-poly render used in car, in app and in the configurator; spec matching exactly; workflow CAD to design to one render engine.
- How the `bentley-copy` Claude skill was built from the Brand Book tone of voice plus the Porsche Design System's functional writing, and that it then wrote the deck.
- App ideas: virtual manual and spec deep dive, provenance (wood on a map, leather to the farm), order tracking (exists in My Porsche).
- **Over-the-air updates and vehicle lifecycle** (links to the brief's "different platform lifecycles"): the HMI is not static on delivery. Software updates over the air (SOTA) can update the HMI after handover.
  - New revenue: paid skins and themes, including partnership themes with brands Bentley works with.
  - The Torcal has no Rotating Display (the previous generation's signature, nicknamed "the Toblerone"), but it can offer digital gauges: compass, outside temperature and clock, like the old analogue three, with a reveal animation. A Rotating Display Easter egg was considered and is probably too gimmicky: say so, the brand avoids gimmicks.
  - **Customisation is a key theme:** customise the home screen and the Detox screen (show only what you want: gauges, a clock, a few widgets, or rotating personal photos, like iPhone StandBy) instead of only the Bentley logo.
  - Customise in the app or on desktop before getting in the car, not in the car. Photos uploaded from the phone.
  - Positioning: the phone is a bridge and a remote for the car, not a separate experience. Everything centres on the vehicle, which centres on the person.

## F. Notes
- The Apple OS components Jake referenced are covered by the official kits attached to this file (iOS and iPadOS 27, macOS 27, watchOS 26, visionOS 26, Material 3). Use those as the base.

## G. Done on 30 Nov
- [x] **Device frames:** every screen (web, iPhone, Android, head unit, Kombi, App home) sits in a non-clipping "Device outline" frame that carries the stroke; the screen frame still clips. Outlines are flush (strokes not counted in layout).
- [x] **In-car spec frames:** head unit zones moved to the y 1070 crease; Kombi spec rebuilt on the production layout with non-overlapping zones.
- [x] **Bentley B:** no ring in `Icon / Bentley B`; resized to sit with the line icons (tab bar). Mode selector buttons stay round (production).
- [x] **Streams Kombi (Jake's wings design):** sparkle crystal dust between the wing lines, haze, glowing gradient lines (Screens page, `Kombi / Drive · Streams · Bentley`).
- [x] **Drive-mode colours (six modes, one colour each),** sampled from the mode-screen stills; tokens regenerated (check.py fails 0); Figma variables synced (`mood/*`, `mood2/*`, `accent/secondary`, glow alphas). Board 01 B = big swatch cards with HEX, RGB, contrast; C = Curated Experience On/Off (new variable collection "Curated Experience").
- [x] **Benchmarking page** (Figma page "Benchmarking"): 34 brands, 155 images (App Store screenshots, Wikimedia Commons interiors with credits, Porsche Newsroom Cayenne Electric press images, 16 Dribbble shots). Behance blocks automated access: add by hand.
- [x] **Board 16 Kombi · cluster:** A template anatomy; B `Kombi / State` (Welcome, Goodbye, Resting, Operational) with exposed speed dial and IOD slots (booleans); C `Kombi / Speed dial` 0 to 180 mph in 5s (37 variants, mode-bound light arc); D `Kombi / IOD` 27 messages + empty slot, Audi-style priorities; E all 35 telltales.
- [x] **App key functions** (Version B dark and light): Doors (powered doors, new `App Glass / Door tile` component), Cabin (pre-conditioning, seat heating, schedule, arrive-in mode), Remote parking (surround view, hold to move forward/reverse, trained garage route).
- [x] **Research:** `docs/app-functionality-porsche-synergies.md` (what Bentley says about the Torcal, what My Porsche/PPE offers, synergies table).

## H. Next
- [ ] Push the whole project to a **private** GitHub repo (the existing JakeRayner/Bentley repo is public: do not push fonts, brief or memory there).
- [ ] Update the docs site and the public repo to the six-mode tokens.
- [ ] Hard-coded colours that predate the six-mode sync (some in-car components, crystal gauge) may still show old hues: sweep with a variable-binding pass.
- [ ] Deck (8 slides), copy skill run, STAR prep (see NEXT_STEPS.md).

## I. Done later on 30 Nov
- [x] Final six-mode colours (Jake's rules): Bentley white on black / green on white; Comfort #ee4903 to #ff8700 with #991902 background; Sport blue; Refresh green; Dirt & Trail brown orange; Snow & Grass white, silver, emerald tint. Strong gradient now drives switches, selected tabs and segments, and action buttons (labels in text/on-neon). Tokens and variables synced, check.py fails 0.
- [x] Icons 2 pt everywhere (78 icon components, instance overrides and detached icons on all pages).
- [x] Kombi section ordered as a numbered sequence (start-up 1 to 4, Park, Drive Bentley, Drive Comfort, Resting wings, Goodbye); the old Streams frame is archived.
- [x] New 01 Colour board in a simple swatch style (brand, modes, status and telltales, core palette, textures, outlines, shadows); the previous board is archived below.
- [x] `docs/torcal-requirements.md`: context and functional requirements per function, sourced.
- [x] Project pushed to https://github.com/JakeRayner/Bentley (public; licensed fonts, logos, brief, Jai's wireframes and third-party imagery kept local).

## J. Concepts from the benchmarking (done 30 Nov)
- [x] Figma page "Concepts · from benchmarking" (223:29993): 30 Bentley versions of the benchmarked apps (VW Group and My Bentley, ultra-luxury rivals, Chinese challengers, tech-led), each in dark (black and white) and light (white and green); 12 new app ideas built on the requirements (arrive in your mode, hold to move, doors for guests, charge journey, provenance, order journey, status first, seats and wellness, sunroof and light, keys, care, last drive); 12 HMI concepts for the centre display (zero layer, car at the centre, widget wall, mode first, maps first, three panels, calm, assistant, Park Assist, charging stop, seats and wellness, off-road view). 84 app screens, 12 HMI screens.
- [x] Figma quirk fixed: semi-transparent paints bound to variables render their stored fallback colour; a resolve pass now stores the resolved colour (Concepts, Screens and Design System pages).

## K. Next
- [ ] Review the concepts with Jake; choose the directions for Task 1 and Task 2.
- [ ] Deck (8 slides), copy skill run, STAR prep (see NEXT_STEPS.md).
- [ ] Decide whether the GitHub repo should be private (then add fonts, brief and references; scrub the email from history).

## L. Done 30 Nov (evening, new session)
- [x] AA contrast fix: Sport, Refresh, Dirt & Trail gradient ends darkened; Comfort labels black (Jake's exact gradient kept); check.py now tests labels at 4.5:1 on start, mid and end; Figma variables synced; board 01 B values updated.
- [x] Android device frames: camera dots removed (the Material status bar has the cut-out).
- [x] DS Kombi template (185:12437) rebuilt on the Welcome production layout, zones fitted to real element bounds.
- [x] Watch glance unlock button: padding, full width, black label on the white gradient. Icon button Active: chevron uses text/on-neon (was white on white).
- [x] Board 18 Logos (vector only): `Logo / B` (5 colours), `Logo / App icon` (4), `Logo / Bentley Wings` (positive/negative, with and without wordmark); Icon / Bentley B now uses the Wings B.
- [x] Home, Car menu and Kombi in every drive mode + Kombi at 65 mph (Screens section 237:51609); glow variables saturated at source; Light/* and Accent/* styles bound to glow variables.
- [x] Board 17 Detox dials (`Detox / Analogue dial` 3 types x 3 finishes, chronograph watch, widgets, breathing ring); customised Detox swapped to dials; themed Detox screens: Breitling for Bentley, Spa wellness (partner placeholder), owner customised.
- [x] Page "Benchmark to Bentley, app" (240:51041): 92 benchmark units, 186 frames, dark and light; DS board 13b App kit (23 components), paint style Photo/Scrim.
- [x] Page "Benchmark to Bentley, car" (238:29914): 55 benchmarks (42 head units, 13 Kombis) + 2 screens in all six modes; 16 new widgets on board 10.
- [x] Page "Configurator 2027" (237:72253): 68 screens (desktop 18, iPhone 16, light and dark); DS board 18 Configurator 2027 components. Logos board renamed 19.
- [x] Selected-state icons: Mode item Selected and App Kit Control Active now use text/on-neon (were white on white).

## M. Open
- [ ] Daylight `glass/tint-*` values make light glass look muddy grey (app light screens override to surface/raised). Decide new Daylight values.
- [ ] Welcome hero on Configurator 2027: headline crosses the grille, source photo low-res.
- [ ] Older "Concepts · from benchmarking" HMI concepts are local frames, not DS widgets; older "Home in every mode" section duplicates the new row and lacks Sport.
- [ ] Crystal gauge ring reads slightly brown in Comfort and Dirt & Trail.
- [ ] Spa partner name is a placeholder; Detox needles fixed per variant.

## N. Menu pages, Settings, Sport blue (30 Nov, late)
- Sport retuned to the production navy/indigo + periwinkle (tokens + Figma Sport mode variables + mood/sport primitives). check.py fails 0.
- Torcal / Mode selector now has six items incl. Sport (Icon / Heat waves) and a Selected=Sport variant; mode screens recentred.
- New DS components: HMI / Settings rail item (nests Torcal / Menu row), HMI / Settings row (label, optional value, chevron; Default/Selected).
- New Screens section "In-car · Menu pages, Settings and Sport": Menu page 1 + 2 (Sport), page 2 (Bentley), Settings General (Sport, Bentley), Mode Sport.
- Open: Jake's "Bentley blue" (production default UI looks navy) vs our rule Bentley = white on black: confirm with Jake. Settings to move onto HMI / Page template once that lands.

## N. Kombi tach spike + two-dial views (30 Nov, late)
- Done: `Kombi / Speed dial` (208:29095) rebuilt: arc starts bottom-left (135°) and sweeps 270° for 0 to 180 mph; the wide ray fan is gone, ONE light spike sits at the needle; 12 o'clock tick added to `Torcal / Crystal gauge` (87:155). Screens Kombi gauges swapped to Speed dial variants.
- Done: DS board 16, section F Two-dial: `Kombi / Centre view` (260:74307, View = Map, Map route, ADAS, Door; dark map, alpha-masked), `Kombi / Power dial` (260:78439, Power = 0, 42, 80), `Kombi / Two-dial` (260:77304, booleans Door panel, Power dial).
- Done: Screens section 260:79204 "In-car, Kombi two-dial views": frames 10 to 24 (start-up slide, map park, map 65 with turn, ADAS 65, ADAS park door open, lighting fault, tyre pressure not monitored, single dial 21 and 65, ADAS 65 in all six modes).
- Moved loose reference images 188:51987 / 188:51985 to the left of the Screens page to make room.
- Open: Kombi / IOD variant names still use the middle dot; power dial value is a proposal (kW); map is a stylised drawing, not real cartography.

## N. HMI page template, drawer, car off, glass roof, alerts (30 Nov, from Jake's photos 1385 to 1402)
Done (Figma BY-26):
- DS board "20 HMI page templates, alerts and controls" 260:77948 (Design System page, x 81000).
- HMI / Page template 260:93724: Rail + 2 columns, Rail + 1 column, Full, Car off; "Show guides" toggle. Rail x 48 w 560, curve safe area x 608 to 672 (divider only), columns from x 672 (2 x 462 or 948), content ends y 1420, climate from y 1452, crease y 1070.
- New components: HMI / Alert 260:78449, HMI / Toast 260:78440, HMI / Notification card 260:78464, HMI / Quick setting tile 260:78486, HMI / Slider 260:78491, HMI / Segmented buttons 260:78501, HMI / Door control tile 260:78528, HMI / Roof shade option 260:78545, HMI / Roof visual 260:93455.
- New icons: Icon / Door 260:77907, Boot 260:77918, Window 260:77928, Roof 260:77939 (2 pt, text/primary).
- Screens section 262:58010 (Screens page x 33720): Settings Approach and exit (Comfort + Bentley), notification drawer, car off Goodbye, car on Home, assisted driving + glass roof idle and interacting (rest dimmed to 24%), emergency stop alert entering + settled, toast.
Open:
- Rail items 10 and 11 sit below the crease so nothing straddles y 1070; check this matches how the production rail scrolls.
- Alert and Toast got a dark backing (surface/overlay 82%) under the glass so they read over busy screens.
- Notification copy is ours (charging, software update, tyres), not production strings.


## O. Tomorrow (Jake, 30 Nov evening): materials, car assets, buttons and cells
### Car assets: renders needed (clean cut-outs, transparent PNG, same paint and lighting)
- [x] Front 3/4: we have it (torcal-fe-front34-cutout.png, in Car / Render)
- [ ] Side profile: we only have a studio photo with a background (Configurator "Side profile, studio")
- [ ] Rear 3/4 (boot): only a studio photo from above ("From above, rear lighting signature")
- [ ] Straight front
- [ ] Straight rear / boot open
- [ ] Top-down (plan view): needed for doors, glass roof, parking, ADAS
- [ ] Top-down with doors, boot and charge flap open (door control states)
- [ ] Interior top-down (seats, cabin lighting)
- [ ] Each view in the paint options used in the configurator (at least Electrum Satin and one dark paint)
- [ ] Then add each as a View variant on Car / Render and swap it into the widgets, app hero and configurator

### Materials (E Materials)
- [ ] Review the 12 Material variants; cut any you don't want
- [ ] Wire the components to use Material instances (Glass tile, Toast, Alert, Button, Segment, Menu row, Mode item, Switch) so one change updates everything
- [ ] Decide the selected rule: in-car selected uses Accent (gradient) today, but CLAUDE.md says calm. Pick one
- [ ] Glass vs Glass raised read very similar on black; tune the raised tint or shine if needed
- [ ] Archive unused styles Glass/Edge and Glass/Sheen, and the per-mode Glow/* effect styles (only Bentley is used)
- [ ] Light versions of the other mode cards if wanted (Bentley light card done)

### Buttons and cells (10 In-car components, now sectioned)
- [ ] Buttons section: check every button state reads clearly (glass, selected, super primary, icon, mode button, pill toggle)
- [ ] Rounding: chips are rounded but the matching button example is square; align to the radius rule (in-car 4 px, super primary 24 px, web square)
- [ ] Cells section: show default and selected side by side, with the anatomy (icon + text, optional value, chevron)
- [ ] Merge the cell family (Menu row, Cell, Settings rail item, Settings row) into one Cell with variants (consolidation step 3)
- [ ] Then consolidation steps 1 and 2 (archive the zero-use components, one Button / Switch / Segmented / Tabs / Radio / Input with a Platform property)

## P. Design System page by theme (1 Dec)
- [x] Page in rows: Foundations, Style 1 Brand light, Style 2 Brand dark, Style 3 HMI in-car, Next exercise (Glass), Archive. 341 components before and after.
- [x] Telltales inside 04 Icons; logo sets and reference logos inside 06 Logos.
- [x] Controls and Inputs sheets share one layout across the three themes. Selection and Content retired to Archive after the usage audit (unused duplicates).
- [ ] Brand components do not use the Materials from 01 Colour (Paper, Paper raised, Glass): wire them.
- [ ] App B Cabin screens still use the old Switch 54:244 (with label): rebuild as a labelled row on Brand / Switch, then delete the old set.
- [ ] Checkbox, tag and status badge: no current version in any theme. Add to Controls only if a screen needs one.
- [ ] HMI components to design (empty slots): button Pressed / Disabled / Loading / Success / Small / Text; input Password, Dropdown, Long text, Date, Error filled; Select; Checkbox; Tag; Status badge; Status card.
- [ ] Brand light and dark: Selection and Content use an older set (Switch 54:244, Radio 54:246, Segmented control 54:237, Tabs 54:254) next to the Brand / masters on Controls. Merge to one.
- [ ] App, Web, Configurator kits exist in Brand light only: mirror to Brand dark and HMI once the core sheets are signed off.
- [ ] Sheet lead texts on the dark and HMI copies still carry the Brand light wording.
- [ ] Icons: relink about 100 detached icons; add masters for app tab bar, status bar glyphs, notification Close / Status, search Clear, Kombi arrows, Charge ring.

## Q. Design system review, 14 Dec (Jake's 11 points, Solid Light, everything in the DS)
Site (jakerayner.github.io/Bentley):
- [x] Surfaces page (White Brand, Black Brand, In-Car, Bentley Knurled, Bentley Glass); Materials and Cut Light Patterns removed (redirect to Surfaces)
- [x] Motion opens with real components animating (Brand and In-Car), then tokens
- [x] Drive Modes / Themes as Figma 353:25829, hexes from the Figma variables
- [x] Buttons and Inputs as type x state grids (TypeGrid); In-Car same sizes as Brand, styling only differs
- [x] App: Device Frames out of the list, Nav Bar, Tab Bar, Templates first; Android large top app bar 178 (Material 3)
- [x] Web: Header, Footer first; web and configurator parts use the DS Button (WBtn wraps ctl-btn)
- [x] In-Car: Dock Item, Launcher Item, Hotspot Marker added (from the environment home new ideas)
- [x] Solid Light design system: solid.html (20 components + Colour, Surfaces, Typography, light and dark)
Figma (BY-26):
- [x] 01 Surfaces board 662:17659 (Design System page); old Surfaces masters moved to Archive (285:31773)
- [x] Drive mode hex captions fixed to the variable values; 16 Motion "In Use" 664:18168
- [x] App and Web boards reordered; Android Type=Large 357:23546 fixed
- [x] Web / Button replaced by DS Button everywhere (63 instances); set 118:1626 now unused
- [x] Page "7 Solid Light Design System" 666:18223: variables Solid Light (Light/Dark) + Drive Mode, masters, boards Light 669:19942 and Dark 669:20598
- [ ] Figma HMI components keep their in-car pixel sizes (used on 1668 x 1592 screens); the site shows In-Car at Brand sizes. Decide whether the Figma HMI boards should also show Brand-size versions
- [ ] Delete Web / Button 118:1626 once checked (0 uses)
