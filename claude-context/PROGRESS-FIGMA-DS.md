# Figma design system matched to the web design system (agent G, 16 Dec)

File BY-26 `b1439ZjOEc1e7kGeahpbtl`, page "Design System" 735:112575 and EXAMPLES 736:4487.
Link pattern: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=X-Y
Rules kept: nothing deleted that I did not make, nothing detached, nothing moved between pages, protected pages untouched.

Counts (Design System page): before 1,755 components in 239 sets; after 1,764 components in 239 sets (+9 new components, listed in section 4). Components and sets with no description: 0.

## Model (Jake, 16 Dec, overrides the three-theme brief)
Two modes: **Light** (Bentley Green and Heritage White on white; phone in light mode) and **Dark** = the shiny dark glass on black, exactly Jake's glass widgets (phone in dark mode, and the car). **Reduce transparency** is not a theme: an accessibility switch inside Dark (iOS Reduce Transparency, the Android equivalent, and an HMI setting) that turns components flat: #040404 canvas, #121212 surfaces, no blur, no transparency.
- Variable collection "Mode": modes renamed to Light (764:6), **Dark** (764:8, the glass values) and **Dark, reduce transparency** (764:7, the flat fallback, labelled as an accessibility fallback in every description). Mode order is Light, Dark reduce transparency, Dark: the API cannot reorder modes.
- Component names are unchanged: "/ Glass" components are the Dark mode, "/ Dark" components are the reduce transparency fallback. Every description now says so (368 on the Design System page, 57 on NEW DESIGNS). Renaming 1,700 components was left alone so the site, the web agent and existing screens keep their names; flag if Jake wants the rename.

## 1. Variables (done)
- Collection "Mode" keeps its three modes Light, Dark, Glass (the API cannot reorder or describe modes; the roles are in each variable's description and on the Themes board).
- Surface/Card: Dark was white 7% (the old black car style) and is now Mono/Dark surface #121212, opaque. Glass was white 13% and is now Black 22% (the widget library glass).
- New in Mode: Surface/Card raised (white / #121212 / Black 48%), Effect/Background blur (0 / 0 / 24), Effect/Outline opacity (100 / 10 / 10).
- New in Colour: Mono/Dark surface #121212.
- New collection "Motion" (1011:24208): Duration/instant 100, quick 200, base 320, slow 560, deliberate 800, ambient 1200 (ms), code syntax var(--duration-*).
- Descriptions on every Mode, Colour, Spacing, Radius and Motion variable.
- Effect styles: Card/Glass and Card/Glass raised now blur 24 with the widget top edge (white 14% / 20%) and the widget shadow (was blur 28); descriptions on all six Card styles; Card/Black marked superseded (Dark is flat).
- Note: DESIGN-SYSTEM.md section 6 says "four collections only"; Motion makes five. Flag for the web agent / Jake.

## 2. Modes board (done, relabelled to two modes)
- "Foundations / Modes" (was Themes) [1013:33095](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1013-33095), top of the page (y -4400, above Foundations). Columns Light, Dark (glass), and Reduce transparency (labelled "Accessibility fallback inside Dark, not a theme"), each bound to the Mode variables by setting the column's mode (so the board itself proves the variables): icon (sun, B, moon), job, who uses it, a widget instance (Range and charge M) and the primary button from that theme, spec card. Rule cards: the app follows the phone, Reduce Transparency, car, web, motion. Mode switch row: sun Light, moon Dark, sliders Reduce transparency.

## 3. Widgets board (done)
- Section title "Widgets and screen parts" 1014:33149 (y 57000) and board "Vehicle / Widget library" [1014:33150](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1014-33150).
- Four columns of instances (masters stay where they are), relabelled to the two-mode model: Light [1015:33149](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-33149) 32 Solid widgets in daylight mode; Dark [1015:33836](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-33836) 36 Glass widgets (the Dark mode) on black with light streaks; Car, Dark [1015:35173](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-35173); last, Dark, reduce transparency [1015:34564](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-34564) 32 Solid widgets in the dark mode (the accessibility fallback); Car [1015:35173](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-35173) 28 Widget / Car at car size. 128 instances, each titled "Name, size", grouped Drive, Comfort, Curation, Media and people, Car and home.
- Missing versions noted on the board: no Solid (Light/Dark) Charge limit M, Scheduled charging M, Location M and L; no Light car widgets (all Widget / Car are Glass); no car size for Trip energy, Climate, Massage, Air quality, the Curation widgets, Torcal L, Service, Home gate, Location.
- Note: the reduce transparency widget is the Solid widget in the old theme's dark mode (Ink 100 #181714 tile), not #121212. Flat and opaque, so it meets the rule; the hex differs from the web fallback surface.

## 4. Screen parts (done)
- Board "Vehicle / Screen parts" [1017:35366](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1017-35366) (y 64000): every part on the Part 1 deck screens (from an inventory of DECK SCREENS slides 1 to 33), with all variants as instances, a title, a what-and-when line and where the master lives. Groups: Car home and Kombi [1017:35369], Car render, Ask Bentley and charging [1018:36018], App [1018:36347], Website and configurator [1018:37662]. 182 instances. System equivalents shown beside the old masters (status bar, climate strip, page dots, car render views, Ask Bentley states, tab bar, nav bar, home indicator, battery slab). Web slices are already on the page (Web area, y 41500, and Web / Page template 1003:32805).
- New components (holder "Screen parts, masters (new 16 Dec)" 1016:35709, x 4592 y 64000), made from clones of raw frames on Jake's screens (his screens not swapped):
  - In-Car / Home Stage / Glass 1016:35710 (the Place frame: scene, scrims, render, shade, light)
  - In-Car / Home Hotspots / Front 3/4 1016:35719 (the Hotspots frame, five Home / Hotspot instances)
  - In-Car / Ask Bentley / Home Orb / Glass 1016:35726 (the Assistant frame and its mode light)
  - App / Home Scene / Glass 1016:35730 (Scene, Scrim, Car / Render)
  - App / Vehicle Title / Glass 1016:35735 and / Light 1016:35739 (the Vehicle frame)
  - App / Quick Controls / Glass 1016:35743 and / Solid 1016:35749 (the Quick controls row)
  - In-Car / Vehicle Controls / Charge Cable / Glass 1016:35755 (re-homed: the master 945:18283 used 7 times on the deck is on no page)
- Descriptions: 391 components and sets on the Design System page that had none now have one (what it is, when to use it, the theme); 79 widget and quick control masters on NEW DESIGNS. Masters on "Old masters" are not edited (rule), so their what-and-when lines are on the board instead; NEW SCREENS masters (the 16 Dec widgets) also left without descriptions (page not to be edited).
- Renamed 959:24326 "Battery Slab 3D / Glass" to "/ Dark": it sits on the Dark board and the real Glass set is 952:17476.
- Findings for later: Part 1 screens still use 18 old masters (Torcal / Status bar, Climate strip, Page dots, Car / Render, Assistant / Ask Bentley, iOS status bar, tab bar, the previous Button set and others) instead of the system equivalents; the configurator slide uses Config Glass parts from an ARCHIVED page.

- DS component fixes found while building: In-Car / Alerts and Messages / Kombi Message / Glass was a solid tile with a full white outline: now the glass card (Black 22%, sheen, Card/Glass, outline 10%). Kombi Message / Light was a dark tile: now white paper (Card/White), black text and icons.

## 5. Examples (done)
EXAMPLES page 736:4487. The 37 old examples are untouched inside section "Superseded examples (before 16 Dec)" [1021:24663](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1021-24663). New section "Examples from the design system (16 Dec)" [1021:24664](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1021-24664), above it. Every frame is built from instances only.
- Car Dark / Head unit, Home [1021:24666](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1021-24666): Home Stage, Home Hotspots, the four car home widgets, Home Orb, system Status Bar, Climate Strip and Page Dots (Glass). Matches Jake's 854:188939.
- Car Dark / Kombi, Drive [1021:24882](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1021-24882) and Kombi, Park [1022:38207](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-38207): Kombi Ambient, the Telltales layout (1920 x 506), speed dial, two Kombi Messages (navigation, media), camera area; Park has the side render and P.
- Car Light / Head unit, Home [1022:39068](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-39068), Kombi, Drive [1022:38425](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-38425), Kombi, Park [1022:38642](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-38642). There are no Light car widgets, so the Light home uses Solid Navigation M and Now playing M at car scale (x 1.67); the Home / Hotspot ring has no Light version and reads faintly on white.
- App Dark / Home [1022:39248](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-39248) (glass, as 754:5104), App Light / Home [1022:39365](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-39365) (as 717:3312), App Dark, reduce transparency / Home [1022:39482](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-39482) (as 1001:21868: Solid widgets and quick controls in the dark mode, flat tab bar).
- Website Light / Torcal page, Desktop [1022:56734](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-56734), Website Dark / Desktop [1022:57281](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-57281), Light / Mobile [1022:57800](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-57800), Dark / Mobile [1022:58114](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1022-58114): clones of Web / Page template with every slice set to Theme=Light or Theme=Glass (the Dark mode).

## 6. Review (done)
Screenshots taken of the Modes board, the Widgets board, the Screen parts groups, every new example and the examples section. Fixed on the way: board backgrounds, icon modes, button labels, Kombi layout, Kombi Message Glass and Light, Light screen parts made transparent so they follow the screen.

## Not done / open
- Component names still say "/ Glass" (Dark) and "/ Dark" (reduce transparency); descriptions explain it. A full rename is a decision for Jake.
- Old masters (18 used on Part 1 screens) have no descriptions added (page not to be edited); their what-and-when lines are on the Screen parts board.
- NEW SCREENS widget masters (996:16138) left without descriptions (page not to be edited).
- No Light car widgets, no Light hotspot ring, no Solid Charge limit / Scheduled charging / Location: listed on the Widgets board.
- The 7 deck instances of Charge Cable still point at the off-page master 945:18283; the re-homed copy is 1016:35755.
- DESIGN-SYSTEM.md section 6 says four variable collections; Motion makes five, and the doc still describes three themes. The web agent owns that file.
