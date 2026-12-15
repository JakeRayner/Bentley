# Figma design system matched to the web design system (agent G, 16 Dec)

File BY-26 `b1439ZjOEc1e7kGeahpbtl`, page "Design System" 735:112575 and EXAMPLES 736:4487.
Link pattern: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=X-Y
Rules kept: nothing deleted that I did not make, nothing detached, nothing moved between pages, protected pages untouched.

Counts before (Design System page): 1,755 components, 239 sets.

## 1. Variables (done)
- Collection "Mode" keeps its three modes Light, Dark, Glass (the API cannot reorder or describe modes; the roles are in each variable's description and on the Themes board).
- Surface/Card: Dark was white 7% (the old black car style) and is now Mono/Dark surface #121212, opaque. Glass was white 13% and is now Black 22% (the widget library glass).
- New in Mode: Surface/Card raised (white / #121212 / Black 48%), Effect/Background blur (0 / 0 / 24), Effect/Outline opacity (100 / 10 / 10).
- New in Colour: Mono/Dark surface #121212.
- New collection "Motion" (1011:24208): Duration/instant 100, quick 200, base 320, slow 560, deliberate 800, ambient 1200 (ms), code syntax var(--duration-*).
- Descriptions on every Mode, Colour, Spacing, Radius and Motion variable.
- Effect styles: Card/Glass and Card/Glass raised now blur 24 with the widget top edge (white 14% / 20%) and the widget shadow (was blur 28); descriptions on all six Card styles; Card/Black marked superseded (Dark is flat).
- Note: DESIGN-SYSTEM.md section 6 says "four collections only"; Motion makes five. Flag for the web agent / Jake.

## 2. Themes board (done)
- "Foundations / Themes" [1013:33095](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1013-33095), top of the page (y -4400, above Foundations). Three columns Light, Glass, Dark, each bound to the Mode variables by setting the column's mode (so the board itself proves the variables): icon (sun, B, moon), job, who uses it, a widget instance (Range and charge M) and the primary button from that theme, spec card. Rule cards: the app follows the phone, Reduce Transparency, car, web, motion. Theme switch row with the library icons.

## 3. Widgets board (done)
- Section title "Widgets and screen parts" 1014:33149 (y 57000) and board "Vehicle / Widget library" [1014:33150](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1014-33150).
- Four columns of instances (masters stay where they are): Light [1015:33149](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-33149) 32 Solid widgets in daylight mode; Glass [1015:33836](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-33836) 36 Glass widgets on black with light streaks; Dark [1015:34564](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-34564) 32 Solid widgets in the dark mode; Car [1015:35173](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1015-35173) 28 Widget / Car at car size. 128 instances, each titled "Name, size", grouped Drive, Comfort, Curation, Media and people, Car and home.
- Missing versions noted on the board: no Solid (Light/Dark) Charge limit M, Scheduled charging M, Location M and L; no Light car widgets (all Widget / Car are Glass); no car size for Trip energy, Climate, Massage, Air quality, the Curation widgets, Torcal L, Service, Home gate, Location.
- Note: the Dark widget is the Solid widget in the old theme's dark mode (Ink 100 #181714 tile), not #121212. Flat and opaque, so it meets the Dark rule; the hex differs from the web Dark surface.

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
