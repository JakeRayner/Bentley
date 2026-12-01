# Bentley Senior UX Designer assessment: project context

You are helping Jake Rayner prepare for an in-person assessment for the **Senior UX Designer** role at Bentley Motors, Crewe. Read this file first, then `NEXT_STEPS.md`.

## Writing rules for anything you produce
- British English spelling (optimising, colour).
- No em dashes in any copy.
- Direct and concise. Give honest pushback, not just agreement.
- Verify facts (product names, specs, dates) before stating them. No confidently invented details.
- Use **only publicly available material**. Never use or reference confidential material from any employer, past or present.

## Key dates
- **Fri 4 Dec 2026, 5:00pm:** email the finished PowerPoint to the recruitment contact (address in `claude-context/private.local.md`, local only; ask Jake if it is missing). Aim to send Thursday night.
- **Mon 7 Dec 2026, 11:00am:** assessment at Bentley Motors, Pyms Lane, Crewe CW1 3PL. Arrive at CW1 House (the glass showroom building); Jai meets you there. About 2 hours. Smart casual.
- Bring the deck on a memory stick **and** a laptop.

## Panel
- **Jai Bolar:** Head of Holistic, UI and Strategic Design (the hiring manager)
- **Ian Briggs:** Functional Manager (in-car team)

## Assessment structure
1. **Competency interview (1 hour):** questions based on Bentley's 10 ChargeForward behaviours, answered with STAR. See `brief/Bentley_Assessment_Handbook.pdf`.
2. **Technical exercise (25 min):** 15 min presentation, then about 10 min Q&A. PowerPoint, **8 slides at most** (handbook guidance).
3. **Your questions (10 min).**

The handbook asks candidates not to rely on AI *during the conversation itself*. The brief allows AI in the work as long as it is disclosed and understood.

## The brief, as clarified by Jai on WhatsApp (28 Nov)
- **Task 1:** a vision for web, app and in-car design, connected by one design system aligned to the Bentley Brand Book and identity. Redesign the provided screens so they are coherent across all platforms.
- **Task 2:** one screen ("say web or app in your case") as an **unconstrained** direction based on Jake's own research on Bentley, free of the current brand book. **There is no mood board.** Jake has chosen **app**.
- Brand colours: Bentley Green, Heritage White, White, Black.
- Present the **process**, the **workflow and sign-off** with teams across the business, a **critical analysis**, and **how AI was used** (with what you would improve given more time).
- Jai said web screens were provided, but none arrived. Use the live bentleymotors.com site as the web reference.

Full requirement list: `brief/UX_Technical_exercise.pdf`. Analysis: `docs/brief-analysis.md`.

## Product context (verified from public sources, Nov 2026)
- The car is almost certainly the **Bentley Torcal**, Bentley's first EV, revealed 23 Sept 2026. It shares the PPE platform with the Porsche Cayenne Electric, including its curved OLED centre screen running a Bentley-specific UI.
- The **Curation Engine** has four modes: **Bentley** (default), **Comfort** (softer light; includes a digital detox option), **Sport** and **Refresh** (Torcal only: more fresh air, brighter light). Source: bentleymotors.com/en/bentley-culture/torcal/curation.html
- Physical controls are kept below the screen: climate, volume and a rotary dial.
- For the Torcal's display graphics, Bentley filmed light passing through hand-cut crystal made by **Cumbria Crystal**. The startup graphic in the gauge cluster is real footage, not an animation. Source: bentleymotors.com/en/bentley-culture/torcal/diamond-pattern.html
- The Porsche Cayenne Electric's infotainment runs **Android Automotive OS** (Porsche newsroom). The Torcal's OS is **assumed** to be the same: unconfirmed.
- Bentley does not fit a front passenger screen.

## The design system: "Bentley Digital" (working name)
Foundations v1 are built and live as a browsable docs site (a claude.ai design system artifact): https://claude.ai/artifact/CZFZZUYVejBETTj7NEyMFa
Local copy: `design-system/`.

- `tokens.json` is the **single source of truth**. Every colour token is labelled [Brand book] or [Proposal].
- Seven themes: the six drive modes **bentley** (dark, default), **comfort**, **sport**, **refresh**, **dirt-trail**, **snow-grass**, plus **daylight** (app and web light mode). Principle: *mood changes light, never legibility*. Only the accent family (`accent`, `accent-subtle`, `focus-ring`, `gauge-needle`, `glow-accent`) changes between moods.
- All text pairs pass 4.5:1 and all control pairs 3:1 in every theme. Run `python3 scripts/check.py design-system/tokens.json` after any change.
- Generated platform code lives in `design-system/code/`: web CSS, React Native TS, SwiftUI and Jetpack Compose (the app and Android Automotive).
- Pipeline: edit `scripts/gen_tokens.py` (or `tokens.json` directly), then run `scripts/export.py design-system/tokens.json design-system/code`, then `check.py`. Needs `pip install coloraide`.
- Docs: `design-system/README.md` (foundations), `platforms.md`, `governance.md` (the slide 4 material).

**Latest decisions (29 Nov, from Jake):** square edges (radius tokens are only `radius-none` and `radius-full`; round only for switches, radios, dots, the play control); primary button is **Bentley Green** (brand code in Daylight, green-500 on dark, white label); the **Bentley mood accent is #4688C2, validated** by eyedropping official Torcal press imagery (Bentley Media); Comfort, Sport and Refresh remain unvalidated proposals until footage of those modes is sampled. Telltale colour tokens (`telltale-red/yellow/green/blue/white`) are fixed across themes. Figma also has boards 13 Telltales (35 components, ISO 2575 symbols, colours checked against UN R121 Table 1 on 30 Nov) and 14 Device frames (web breakpoints with grids, iPhones incl. Duo, Android incl. foldables, head unit and Kombi with telltale zones), and a **Reference** page (official Torcal press images with colour samples, Jai's screens, Bentley logos).

**v2 (29 Nov), inspired by the Porsche Design System v4:** primary button = highest-contrast neutral (`action-primary` heritage-50 on dark, black on Daylight), secondary = `frosted` (+ `blur-md`), tertiary = outline. Radius scale xs to 4xl + full (controls 12px, cards 24px). Daylight canvas is pure white. `blur` tokens added.

**Docs site (Porsche-style):** source in `site/src/` (`lib.js` = shared component renderers and the 56-icon set, `styles.css`, `app.js`). Build with `node site/build.mjs`, which reads `tokens.json` and writes:
- `site/dist/index.html`: full-fidelity local site with the real Bentley typeface and Wings logo (open in a browser; works offline for the assessment).
- `site/dist/artifact.html`: online version, published privately at https://claude.ai/artifact/J9hFVL3rBrGNaodYB7rns5. It does not bundle the licensed font or logo files (Gill Sans fallback, text wordmark).
- `site/dist/figma-boards.html`: the same components as 13 boards for Figma.

**Figma** (https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26): one page, "Design System", 13 boards left to right (cover, colour, themes, type, layout, icons, buttons, inputs, selection, content, in-car components, in-car home in four moods, app and web). Imported with `html_to_figma` (cssSelector `.board`) so text arrives in **Bentley**. **Bentley is now uploaded to Jake's Figma account (29 Nov), so use_figma can `loadFontAsync({family:'Bentley',style:'Light'|'Regular'|...})` and edit text directly.** Imported text renders with fallback glyphs until it is re-laid out: after any new import, re-set each text node's characters (toggle with a trailing space) to force Bentley to render. Backup plugin for the same job: `figma-plugin/` (import from manifest in Figma desktop). Layer names carry `{bg:…;fg:…;bd:…;mode:…;comp:…;v:…}` hints that a use_figma pass turns into variable bindings, modes and component sets; then a resolve pass stores resolved colours on bound paints (otherwise dark-mode bindings render as placeholder black). Variant sets keep per-variant text (no shared text property); Button has Label, Icon (instance swap) and Show icon. The Inter text styles in Figma are type tokens only: swap their family to Bentley in the desktop app.

## Master visual theme: light and glass (Jake, 29 Nov). Applies to every screen and component.
- **Light:** backgrounds are dark and lit by shafts of light (paint style `Light/Streak`, plus `Light/Cast` mood light). The Home screen keeps the crystal-blue light from the press imagery (`Torcal / Light background`). No hexagon or cube textures, no blocks of colour.
- **Glass:** surfaces are very light glass (`Glass/Fill`, background blur, sheen, a light shine along the bottom edge). **No outlines on cards or controls. No border radius** (all radius tokens resolve to 0). Rings are allowed only where the production UI uses them (mode icons, gauges).
- **Daylight = white paper, not glass (Jake, 30 Nov):** glass on black, paper on white. In Daylight, tiles and cards are white (`glass/tint-*` resolve to white at 90 to 100%) with a soft shadow tinted Bentley Green (`glass/shadow`, `glass/shadow-soft`, bound into `Glass/Panel`; `elevation-*` in code). Flat-design feel with a shadow, like the Nike app but green, never black or murky grey tiles.
- **Selected state:** a punchy gradient in the mode colour (`Accent/Fill`). Unselected: very light glass, no outline. Switch on = mode colour; switch off = a very dark version of the mode colour (`accent/subtle`). A selected list row has no fill: just the light streak and underglow beneath it (`Accent/Shine`, `Accent/Row`). The rest of a list is plain: no dividers.
- **Crease:** the head unit bends towards the console at y 1070 of 1592 (component `Torcal / Curved zone`). Below it is still touchable but curved: controls only, nothing straddles the line. Production screens scroll (e.g. the Settings menu), so the crease is a placement rule, not where the screen stops: items may continue below it, they just never sit on the line (Jake, 30 Nov).
- **Alerts and toasts = black-tinted glass (Jake, 30 Nov):** a glass surface (background blur, sheen, Glass/Panel effect) with a black tint (`glass/tint-dark-top` 62% to `glass/tint-dark-bottom` 48%) so they read over busy screens. Never a flat dark fill.
- **Six drive modes, one colour each. Jake's rules (30 Nov), these must not change:**
  - **Bentley = the core brand:** white on black in dark, Bentley Green on white in Daylight. Ice white and silver, no tint, no blue or purple. Accent #f2f4f7; strong gradient #ffffff to #c9cdd3 with **black** labels.
  - **Bentley mode stays white (Jake, 30 Nov):** white buttons, switches and selected states. Some blue may come through in the background light, but the strong blue belongs to Sport only. Never make Bentley navy.
  - **Comfort = the darker, redder orange:** strong gradient **#c43c00 to #c45200** (buttons, switches, selected tabs), background #991902 into black. **White labels and white switch knobs** (Jake, 30 Nov: "text needs to be white on the orange"); the gradient was darkened from #ee4903 to #ff8700 so white passes AA (5.26 and 4.61:1). Calm selected #b83a00 (5.76:1).
  - **Sport = production Torcal blue** (sampled from the Sport mode and Settings photos, 30 Nov): deep navy background #13207a into black, indigo partner #2a3fc4, periwinkle accent #7f9cff (7.9:1 on black), glow #3d6bff, strong gradient #2a44d0 to #3858e8 with white labels (7.4 to 5.6:1), calm selected #23339e (10.3:1), switch off #10184a. **Refresh = green** (#2a7d1e to #378526).
  - **Dirt & Trail = brown orange, never pink** (#9c4c15 to #a86523).
  - **AA everywhere (Jake, 30 Nov):** every label passes 4.5:1 at every point of its gradient (check.py tests start, mid and end). Gradient ends were darkened for Sport, Refresh and Dirt & Trail to get there.
  - **Glow base colours (saturated, 30 Nov):** comfort #ff5a0a, sport #2f7bff, refresh #4cb82e, dirt-trail #d2761f, snow-grass #c2e6d8 (tokens `glow-*`, Figma `accent/glow-*`).
  - **Snow & Grass = white, silver and a light emerald tint** (#e3eeea to #9dbfb3, black labels; crystal #d3e3de to #7fa79b).
  - Every mode has a **strong gradient** (`Accent/Fill`, variables `accent/neon-start`, `accent/neon-end`) used for switch on, selected tabs and segments, and action buttons, with labels in `text/on-neon`; a deep background (`accent/deep` into black); `accent`, `accent/secondary`, `accent/strong`, `accent/subtle`.
- Icons (1 Dec, supersedes 2 pt): master components are drawn at **1 px stroke**; set the weight in situ on the instance. Scaled copies (scale tool) multiply the stroke, so after any scale set the vector strokeWeight back to the wanted value (the API reports the rendered weight). Board 04 Icons = Sizes on top, then one A to Z Library, each icon + its name below, no box.
- **DS page layout (1 Dec evening, supersedes every earlier board number and row layout):** ONE line, left to right, y = 0. Nothing sits underneath anything. Six groups, each with a big title above its first board. Boards are numbered 00 to 24 in reading order; the kicker on each board repeats its number and group.
  - **Foundations:** 00 Cover `32:2`, 01 Colour `219:29993`, 02 Typography `35:2`, 03 Layout, radius and blur `36:2`, 04 Icons and telltales `37:2`, 05 Device frames `66:128`, 06 Logos `237:72363`.
  - **Core components, three themes** (identical sheet layout in each; only the styling changes): 07 Controls, Brand light `38:2` (masters), 08 Controls, Brand dark `313:25126`, 09 Controls, HMI `315:25557`, 10 Inputs, Brand light `51:220` (masters), 11 Inputs, Brand dark `313:25694`, 12 Inputs, HMI `315:26321`. Dark sheets are instances of the light masters in Semantic mode bentley `3:1`. HMI sheets are instances of the Torcal masters on board 17; an empty slot = an HMI component still to design.
  - **App, web and configurator:** 13 App components `110:1453`, 14 Web components `118:1615`, 15 Configurator components `124:2943`, 16 Configurator 2027 components `237:73813`.
  - **In-car, HMI:** 17 In-car components `42:2` (Torcal masters; each black section is set to mode bentley so they show in the real HMI look), 18 Kombi cluster `208:11808`, 19 HMI page templates, alerts and controls `260:77948`, 20 Detox dials `237:51603`.
  - **Next exercise, Glass (not Task 1):** 21 App components, Glass `308:25250`, 22 App kit, Glass `238:29720`, 23 Web components, Glass `308:25252`, 24 Configurator components, Glass `308:25254`.
  - **Archive (far right):** `33:2`, `313:25118` (earlier boards, comparisons, both deprecated tab bars), retired Selection `52:220` `308:25130` and Content `53:220` `308:25157`.
  - **Board anatomy (Jake, 1 Dec late, supersedes "overbake it"):** vertical auto-layout, padding 120. Header = kicker (group name only, no number, e.g. FOUNDATIONS) + title. NO intro line under the title, NO description under a section title, NO usage line under a component name. Sections: a title, then a wrap grid of cells. A cell = component name + the master. The usage text lives only in the component description (assets panel). Board frame names keep their numbers 00 to 24 for ordering. Telltale cells: black background, white name and meaning; one set only, in the icon library; strokes 2.
  - **Dark mode = white on black (1 Dec):** in every dark mode action/primary = brand/white, action/primary-pressed = mood2/bentley (silver), text/on-action = brand/black. Green is Daylight only. In tokens.json too (fails 0).
  - **Brand to HMI component map:** Button Primary / Secondary / Tertiary = Torcal / Button Super primary / Selected / Glass; Brand / Icon button, Switch, Radio, Tabs, Segment, Segmented control, Cell = the Torcal one of the same name; Brand / Toggle card = Torcal / Quick setting; Input field = Torcal / Input field.
  - **05 Device frames, In-car section (1 Dec late):** zones are plain shaded areas with a solid 1 px outline, never dashed, and one or two plain words each: Status bar, Content, Crease, Climate status; on the Kombi: Dial, Telltales, Range, Time, Mode and gear, Blocked by steering wheel. All head unit zones run edge to edge (status bar 1668 × 96, content 1668 × 974 down to the crease at y 1070, climate 1668 × 140 at the bottom); head unit and Kombi outlines are 1 px. No red home-indicator zones on the phone mockups. Below the zone diagrams: a Head unit templates row (Menu and two columns, Menu and one column, Full screen, Car off = instances of HMI / Page template) and a Kombi templates row (Welcome, Single dial, Two dials). iOS and Android system parts sit together in one System parts section here. Android status bar has a centred 24 px camera cutout (estimate).
  - **Kombi layout rules (1 Dec late, from a production photo of the Torcal cluster + Jake's wireframe 324:119629; supersedes earlier Kombi positions):** use the full width. Telltales sit at the outer edges: 35 fixed slots, 28 px, 40 px column pitch, 48 px row pitch, first row y 302; left block 6 columns from x 56 (turn signal left outermost, lights and aids, then yellow warnings); right block 4 columns, x 1724 to 1844 (turn signal right outermost, the 11 reds, key, service). Range readout x 56 y 254. Mode and gear x 1628, y 302 and 330. Time x 1336 y 452. Three shortcut icons top centre (car, navigate, play; 24 px at x 908, 948, 988, y 20). **Camera notch:** the driver-monitoring camera on the steering column blocks the bottom centre, a trapezoid x 652 to 1297, y 414 to 506: nothing important goes there. Message (IOD) slots y 64 to 234. Resting has no telltales. Two-dial view: both dials the SAME size as the single dial (500 box) and far apart (x 268 and x 1171, centres 518 and 1421); the map is a plain background strip between the dial centres (Kombi / Centre view, View=Map background, 904 × 506 at x 518), behind the dials, no circle mask, never left or right of the dials. On the zone diagram: Shortcuts zone top centre, "Blocked by driver camera" zone at the notch (these replace the two steering-wheel zones). Colour picker: brand, green, heritage, ink, signal and chrome primitives have fill, stroke and effect scopes.
  - **Figma quirk:** an instance set to another variable mode loses the opacity of a variable-bound paint (renders solid). On such instances use an unbound paint with the opacity.
  - **THREE SYSTEMS, THREE ROWS (Jake, 1 Dec night; supersedes the single-line layout and all board numbers above):** the story for the walkthrough is (1) a design system built on the brand book, light and dark, with the website, app and HMI designed from it in a flat brand style; (2) the HMI design system as the car is today (glass, drive modes, materials), kept and not deleted, with screens based on it; (3) a future system that combines the best of both: more glass, more brand. On the Design System page each system is one left-to-right row, 100 px between boards, each light and dark pair touching:
    - **Row 1, y 0: Foundations** 00 Cover `32:2`, 01 Colour `219:29993` (brand colours, core palette, status only), 02 Typography `35:2`, 03 Layout `36:2`, 04 Icons and telltales `37:2`, 05 Device frames `66:128`, 06 Logos `237:72363`; then **Brand design system** 07 Controls light `38:2` + dark `350:27664`, 08 Inputs light `51:220` + dark `313:25694`, 09 App `110:1453`, 10 Web `118:1615`, 11 Configurator `124:2943`, 12 Configurator 2027 `237:73813`.
    - **Row 2, y 16000: HMI design system, current in-car direction** H01 Colour, drive modes and materials `353:25829` (B Drive modes `219:30026`, E Materials `285:31773`), H02 Templates, head unit and Kombi `353:25835` (glass zone diagrams, Kombi / Base master, page template and Kombi view masters), H03 Controls `351:27545`, H04 Inputs `315:26321`, H05 In-car components `42:2`, H06 Kombi cluster `208:11808`, H07 Page templates, alerts and controls `260:77948`, H08 Detox dials `237:51603`.
    - **Row 3, y 31000: Future direction, Glass** F01 App `308:25250`, F02 App kit `238:29720`, F03 Web `308:25252`, F04 Configurator `308:25254`.
    - Jake deleted the Archive boards himself (old Switch 54:244 went with them: its 4 uses on App B Cabin are now orphans). Component count 321.
  - **In-car wireframes on 05 Device frames (section `353:25949`):** foundations show the head unit and Kombi as wireframes only, no glass. Jake's final style: NO outlines, NO black lines, NO crosses, only shades of neutral grey (screen #E0E0E0, bars #CDCDCD, panels #F6F6F6 with soft corners, dials #969696, telltale blocks #B0B0B0, climate bar #5A5A5A, notch #4A4A4A), small uppercase grey labels. Head unit: zones, Menu and two columns, Menu and one column, Full screen, Car off. Kombi: Welcome, Single dial, Two dials. They are drawings, not components.
  - **Still to do for task 1:** design the HMI in the flat brand style (Brand design system), not the glass style.
  - **09 App components, Navigation (1 Dec night):** iOS / Nav bar `357:23545` (Type=Large like Settings before it scrolls, Type=Standard with back, centred title; boolean props Back, Action 1, Action 2), iOS / Tab bar, Glass `157:29722` (moved here from the Glass board; Light and Dark, one variant per selected tab), Android / Top app bar `357:23566` (Large, Small; same boolean props), Android / Navigation bar `357:23677` (one variant per selected tab, pill behind the selected icon). All bound to semantic variables, so dark mode is a mode switch.
  - **10 Web components (1 Dec night):** every page-level component has Breakpoint=Desktop (1440) and Breakpoint=Mobile (390) variants in one set, side by side: Header (Light and Transparent), Anchor nav, Footer, Hero, Section intro, Feature split (Image left and right), Banner. Card, Feature list item and Button are fluid and have no breakpoint variants. Layout rule for component boards: groups go down the page, and inside a group each component has its own row, never dotted left to right.
  - **Configurator vs Configurator 2027:** 11 = the configurator Bentley has live today, rebuilt as components. 12 = a new concept configurator (editorial, image first, light and dark) used by the 68 screens on the Configurator 2027 page. F04 is a third, glass one.
  - **No floaty white-on-white components (Jake, repeated 1 Dec):** on a component board every component sits on a very light grey backing (chrome/50 #F7F8FA): component sets take it as their own fill, single components sit in a padded "Backing" frame. Components stack one under another in their group, never along a line. Placeholder copy is generic ("Title", not "Dashboard"). On 09 App components: groups run Navigation iOS, Navigation Android, Home screen, Actions and messages; App / Header and iOS / Nav bar actions (Edit, Close, Back, the two right icons) sit on Apple Liquid Glass buttons (instances of the remote Liquid Glass, Regular, Small).
  - **Platform bars use the official kit measurements (Jake, 1 Dec; measured from the kits, never estimated):** Apple iOS and iPadOS 27 kit `5GwNwnqXLazxdAo9jv5uoF` (Toolbar, Top, iPhone `1:54472`; Sheet, iPhone `10525:1632`) and Material 3 Design Kit `en0IxR4LhE4DVIGF2lPcMf` (example `56615:48333`). iOS top bar: 402 × 54, padding 0 / 16 / 10 / 16, glass buttons 44 × 44 (Liquid Glass, Regular, Small) with a 36 symbol area, 10 gap between separate buttons, title 17 / 22 centred at y 13; Large Title: controls row 44, gap 10, title 34 / 41 at x 16, bottom padding 10 (105 tall without a subtitle); a sheet uses the same top bar under a 16 grabber area. Android: small app bar 412 × 64, 48 targets at x 4 (leading) and x 360 / 312 (trailing), 24 icons, title 22 / 28 at x 56 y 18; large app bar 152 tall, title 28 / 36; navigation bar 412 × 64, indicator 56 × 32 radius 16 at y 6, icon 24 at y 10, label 12 / 16 at y 42; status bar 52 tall with a 24 camera cutout centred at y 18. Typeface stays Bentley, not SF Pro or Roboto. Head unit wireframes: Climate status is styled the same as the Status bar.
  - **Input outlines (Jake, 1 Dec):** every input state has a 1 px outline. State changes the outline colour only, never the weight (Active, Error and Error filled were 2 px before).
  - **Camera notch is centred:** x 637.5 to 1282.5 on the 1920 Kombi (it was 652, off centre). Kombi wireframe blocks use the Kombi / Base positions exactly: telltales 56,302 228 × 172 and 1724,302 148 × 172; mode and gear box 1620,294 93 × 90 with a two-line label so it never runs into the telltales.
  - **Logos in components (Jake, 1 Dec):** every logo anywhere is an instance of a Logo component from 06 Logos (Logo / Bentley Wings `237:72503`, Logo / B `237:72378`, Logo / App icon `237:72415`), mono, never an image fill and never the wings plus a separate BENTLEY text. The three masters were restored to the Logos board on 1 Dec (they sit under their tiles).
  - **Web header and footer, matched to the live-site capture (Reference page R7 `86:16416`, header `86:15935`, footer `86:16174`):** live header is 1728 × 112, links 13 px uppercase with 1.3 px letter spacing, centre logo 110 × 55 (wings with wordmark), right side Request test drive (outlined), Configurator, Locate dealer; footer logo 80 × 40. Ours at 1440: links 11 px, 28 gap left and 24 right, logo 110 wide centred with about 60 px clear on the left, so the links never touch or wrap under it; footer logo 96 wide; mobile header 64 tall with an 84 logo. bentleymotors.com returns 403 to automated fetches: use the capture, or ask Jake for assets.
  - **Web imagery:** only official Bentley photos from the live-site capture or Bentley Media. Largest available in the file are 1920 px wide (hero now uses the 1696 × 727 road shot). Photos of cars must show the whole car: use a CROP fill panned to the car, not a centred FILL (Feature split: green Torcal left, silver Torcal right).
  - **One configurator set (Jake, 1 Dec):** board `237:73813` is now "11 Configurator components" and its components are named `Config / …` (they were `Config 2027 / …`; used by the 68 screens on the Configurator 2027 page). The old current-site set (`124:2943`, used by 7 screens on the Screens page) moved to the ARCHIVE page. Rule: product boards (app, web, configurator) hold only what is specific to that product and NEST the foundation components (Button, tabs, inputs, icons, logos) as instances; they never redraw them. Known breaches still to fix: Web / Button duplicates the core Button; Config / Step, Step bar and Mode tab are redrawn tabs (270 Step instances on the Configurator 2027 page) and need a single-tab core component to nest; Brand / Tabs draws its own tab frames.
  - **Stacked layout everywhere:** on every component board, components stack down the page inside their group (grids are vertical), boards hug their width. Exception: the icon library and telltale grids wrap. Rows: Foundations and Brand y 0; HMI y 16000; Future y 43500.
  - **Principles sweep, 1 Dec:** spacing inside brand components snapped to multiples of 4 (93 values: 10 to 8, 14 to 12, 18 to 16, 22 to 20, 26 to 24, 34 to 32, 6 to 4, 2 to 4); Apple and Material parts keep their kit values. Corner radius on brand components is 0 except the things that are round by nature (switch, radio, hotspot dot, Android indicator, Apple glass).
  - **FILE PAGES (1 Dec afternoon; supersedes the row layout above):** `0 Start here` (map board `375:112412`), `1 Brand design system` (page `0:1`: Foundations, Brand components, plus the reference frame of today's configurator `124:2943` parked on the left), `2 HMI design system, as it is today` (H01 to H08), `3 Future direction, Glass` (F01 to F04), then Screens, Configurator 2027, Concepts pages, Reference, Benchmarking, Copy skill, ARCHIVE. The wrap-up plan and cut list are in `docs/wrap-up-plan.md`: read it first.
  - **Logos board:** each logo set sits once, as the master, with its variants placed over background tiles (frame "Tiles" in each section). No instance tiles.
  - **Web / Header breakpoints (from Jake's live-site screenshots):** Desktop 1440 (links 12 px, "About" not "About Bentley", 32 gap), Tablet 1024 (Models, Menu with icon, logo, Request test drive), Mobile 390 (Request test drive full width on top, then Models, logo, Menu), both themes. `Web / Menu` `373:23746` is the open menu. bentleymotors.com cannot be fetched by Claude (403, and a headless browser attempt was blocked by the permission system): ask Jake for an html.to.design import at the breakpoints needed.
  - **App nav bars include the status bar** (nested instances of iOS / Status bar and Android / Status bar from 05 Device frames, System parts). `Templates` section on 09 App components: Template / iOS, large title; iOS, standard; Android, large title; Android, small bar (full screens: status, nav bar, content, tab bar, home indicator or gesture bar).
  - **ONE PLACE PER COMPONENT (Jake, 1 Dec, hard rule):** a component is placed in this file once, and that placement is the master, in its documentation row. Never show instances in a row with the masters parked in a "Main components" section, and never keep a second copy on another board. Allowed repeats: (1) the Brand dark sheets, which are instances of the Brand light masters in dark mode; (2) real compositions that use components (phone mockups, mode cards, Kombi views, screens). Board ids now: 07 Controls = Brand light `38:2` (Brand / masters sit inside the Overview rows; Button set in the Button section), Brand dark `350:27664` (instance mirror, rebuild it from light with the mirror routine, never clone masters: cloning a board repoints its instances to cloned masters), HMI `351:27545` (the Torcal / masters themselves, moved here from In-car components). 08 Inputs = light `51:220`, dark `313:25694`, HMI `315:26321` (Torcal / Input field and Search field masters). Light, dark and HMI share one number. Other boards: 09 App, 10 Web, 11 Configurator, 12 Configurator 2027, 13 In-car components, 14 Kombi cluster, 15 HMI page templates, 16 Detox dials, 17 to 20 Glass.
  - **Kombi is nested (Jake, 1 Dec):** `Kombi / Base` `349:27787` is the master for everything except the dials (35 telltales, range, mode and gear, time, shortcuts, camera notch, transparent background). It lives once, under the zones on 05 Device frames. Every view = Kombi ambient instance, then (two-dial only) the map, then a Base instance, then the dials and messages on top. Change telltales or the notch in Base only. Resting hides the telltales in its Base instance. The view masters (Kombi / State, Kombi / Two-dial) and HMI / Page template live once, in the template rows on 05 Device frames.
  - **Switches:** no outline on the track in any theme, fill only (Brand / Switch off = gauge/track; Torcal / Switch has no ring).
  - Deleted 1 Dec as unused duplicates: old Checkbox, Radio, Segmented control, Tag, Status badge, Status card, List row, Notification, Tabs, Tab bar. Old Switch 54:244 kept in Archive (4 uses on App B Cabin). Component count 329.
  - Open: the three Logo masters (B, App icon, Bentley Wings) are deleted from the canvas (not by Claude); the tiles are orphan instances. Ask Jake before restoring.
  - **Safety rule after 1 Dec:** when re-homing nodes, never remove a node from a saved list of old children without checking `node.parent` is still the old parent and that it is not a component. A removed master stays reachable by id and can be re-appended (that is how 9 App masters were restored). Count components before and after every restructure (341 on 1 Dec).
  - Plan after the system is right (do not start until Jake picks screens): brand book on every touch point plus dark mode; current HMI and its system; HMI in light; everything else in dark; then the new direction.
- **Logos (30 Nov):** DS board 18 Logos, vector only. The B mark is the B from the Wings badge (`Logo / B`, `Logo / App icon`, and inside `Icon / Bentley B` for tab bars); never the B from the typeface.
- **Curated Experience is an on/off modifier inside each mode, not a theme.** On: the cabin follows the mode (light, sound, seats, sunroof, airflow, on-screen light). Off: the mode colour stays, glow and ambient switch off. Figma collection "Curated Experience" (On/Off) with `curated/glow` and `curated/ambient` (opacity, percent: 100/0). Bind glow and ambient layers' opacity to them. Board 01 sections B (drive modes) and C (Curated Experience) show this.
- Type: Bentley Light by default; Regular only for small labels and glance text.

## Brand book essentials
See `docs/brand-book-notes.md`. The most important rules:
- Exact colour codes: #183319, #DCD8C0, #FFFFFF, #040404.
- The Bentley typeface; Light and Regular are the main weights. Uppercase only for navigation, buttons and retailer names.
- **No AI-generated imagery or content in visuals.** Use official Bentley media or real photography.
- Don't use the word "luxury" in copy. "Extraordinary" is the brand promise: no synonyms.
- In the Bentley Wings logo, the central B always stays white.

## Tools and workflow Jake wants
- **Figma:** internal design files and specs, with variables synced from `tokens.json` (via the Figma MCP).
- **Claude (this repo and the artifact):** documentation and prototyping.
- **Optional:** a React Native (Expo) prototype of the Task 2 app, using `design-system/code/react-native/tokens.ts`.
- **Deliverable:** a PowerPoint deck of up to 8 slides. Plan: `docs/deck-plan.md`.

## Telltale and status colours (Jake, 30 Nov: "if it's regulation it needs to be exactly what the regulation mandates")
- **UN R121 5.4.1:** each telltale in Table 1 shows the colour named in column 5. R121 names the colour only (red, yellow, green, blue); it specifies **no hex and no chromaticity**, so the hex values are Bentley choices. R121 says "yellow", not amber.
- **Checked 30 Nov, all 35 telltales comply.**
  - Red: seat belt, hazard, oil, coolant, charging, airbag (R121 allows yellow and/or red).
  - Red per R13-H: brake failure and parking brake.
  - Yellow: rear fog, fuel, ABS, MIL, tyre pressure; ESC per R13-H.
  - Green: indicators, dipped beam, front fog, position lamps.
  - Blue: main beam only.
  - Not in Table 1 (door, steering, HV fault, reduced power, low battery, washer, key, service, cruise, ACC, lane assist, ready, cable, frost): ISO 2575:2004 clause 5 coding, per R121 5.4.2.
- **One set:**
  - Status colours ARE the telltale colours: success = green #3fcf6e, warning = yellow #ffb020, error = red #f2453d, info = blue #3d7dff. In Figma, telltale/* alias signal/*.
  - Daylight uses the same hues darkened for AA on white: #007d38, #946300, #d32021, #2563e3.
  - Never introduce a second status palette.
- **Board:** one board, a Dark strip (red, yellow, green, blue, white) and a Light strip (the same four plus ink #040404). Each swatch shows a name and a hex only.

## Materials (Figma 01 Colour > E Materials, component "Material", 30 Nov)
Colour then material. The board IS the components (no instances): set "Material" (dark, 10) and "Material / Daylight" (Paper, Paper raised). Every surface in the UI is one Material variant, and each variant holds all of its layers. Styles and effects are ingredients, never used on their own.
- **Dark:**
  - **Background:** behind every screen.
  - **Stage:** light for a car asset; the car is a separate Car / Render.
  - **Glass:** tiles, cards, buttons.
  - **Glass raised:** toast, alert, sheets; black-tinted.
  - **Recessed:** switch off, mode button off, inputs.
  - **Accent:** selected, switch on.
  - **Accent glow:** super primary.
  - **Accent flat:** app, web and watch.
  - **Highlight:** selected cell, row, tab.
  - **Crystal:** second direction.
- **Daylight:**
  - **Paper:** white, soft green shadow.
  - **Paper raised:** a deeper green shadow.
- The old E Surfaces, F Outlines and G Shadows boards are in the Archive frame.
- **Switch knob = white in every mode (Jake, 30 Nov).**
  - The track uses `accent/switch-*` (style Accent/Switch).
  - It equals the mode gradient, except Bentley (#848b93 to #6f767e) and Snow & Grass (#5f8f80 to #4c7f70), which are darkened so the knob reads at 3:1+.
- **Car assets are bare renders (Car / Render, View variants).** Glow and light come from Material / Stage. Torcal / Stage = Material Stage + Car / Render.
