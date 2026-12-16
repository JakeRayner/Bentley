# Figma design system matched to the website, pass 2 (agent L, 17 Dec, after midnight)

File BY-26 `b1439ZjOEc1e7kGeahpbtl`. Link pattern: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=X-Y
Rules kept: nothing deleted that I did not make, nothing detached, nothing moved between pages, Kombi section and Kombi message components untouched.

## Counts
- Design System page: before 1,764 components in 239 sets; after 1,782 components in 239 sets (+18 new app components).
- New page: 0 components, 2,157 instances (masters stay where they are).

## 1. New page "DESIGN SYSTEM (matches website)" (done)
Page [1060:14710](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1060-14710), directly after "Design System". Five columns in the website's order, each with a Light half and a Dark half side by side. The Dark half sits on the dark infotainment background (instance of 76:202) and every example box is plain black. Titles and labels only, sentence case.
- Foundations [1060:14711](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1060-14711): Colour, Typography, Surfaces (backgrounds and tiles only; Dark shows the background and the dark tile from 1041:25028), Layout and frames (Dark: car frames 1056:226491 and 1044:51064), Motion (values), Icon library, Logos, Drive modes (Dark: all nine Curation screens from 1043:56886).
- Core components [1062:16968](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1062-16968): Buttons (Light set and Buttons / Dark as 1056:226816 and 1051:31276; no tertiary, no small), Inputs, Radio and checkbox, Switch, Tabs, Segmented control, Cell, Toggle card, Accordion.
- Vehicle [1063:17978](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1063-17978): Ask Bentley (no waveform), Car render, Centre view (the IODs), Dials, Vehicle controls (Battery Slab 3D only), Widgets (Light; Dark and Car, Dark).
- App [1064:30339](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1064-30339): Nav bar, Tab bar, iOS glass, Templates, then the new app screen parts (section 3).
- Web and configurator [1064:33643](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1064-33643): Header, Hero, Section intro, Feature split, Banner, Model slice, Technical detail, Curation Engine slice, Footer, Configurator step bar, option tiles, summary panel, car view (Theme=Light and Theme=Dark variants, desktop and mobile), Page template (1003:32805 and mobile; Dark = the same template with every slice set to Dark).
- How it is built: boards from the Design System page are copied and every master inside the copy is swapped for an instance of the original. Core, Vehicle and App Dark use the "/ Glass" masters (the Dark mode); Buttons and Web use "/ Dark" as briefed.
- Foundations that only exist in Light (Colour, Typography, Motion, Icon library, Logos) have a Dark copy made by recolouring the labels white on black.

## 2. Music widgets (done)
- All six Now playing masters (NEW DESIGNS: Solid M 714:2096, Solid L 714:2153, Glass M 714:2113, Glass L 714:2177, Car M 733:4378, Car Wide half 776:5695) already carried the Tame Impala artwork (image 9004f406...), and so do their instances in Light, Dark and Reduce transparency in 1040:33252 and on the Design System page.
- Fixed the masters that lacked it: In-Car / Widgets / Media / Light [865:14269](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=865-14269), Dark [865:14339](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=865-14339), Glass [865:14409](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=865-14409): same artwork fill, and the track text now reads Let It Happen, Tame Impala.

## 3. App components (done)
Holder "App / New app screen parts (17 Dec)" [1057:55724](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1057-55724) on the Design System page, App area (x 33586, y 15004), Light panel and Dark panel. Made from clones of the raw frames in the new app screens; the screens are not changed. Each has a one-line description.
| Component | Light | Dark |
|---|---|---|
| App / Vehicle title (reused, renamed from Vehicle Title / Light and / Glass) | 1016:35739 | 1016:35735 |
| App / Hero render block (Dark reused, renamed from App / Home Scene / Glass) | 1057:55727 | 1016:35730 |
| App / Quick Controls (reused as is: Solid = Light, Glass = Dark) | 1016:35749 | 1016:35743 |
| App / Widget grid | 1057:55740 | 1057:55749 |
| App / Climate visualisation header | 1057:55801 | 1057:55854 |
| App / Temperature pair | 1057:55857 | 1057:55866 |
| App / Seat and fan control row | 1057:55875 | 1057:55911 |
| Curation row (existing Widget / Solid and Glass / Curation mood / M, no new master) | | |
| App / Bottom sheet | 1057:55991 | 1057:56038 |
| App / Top-down car with door states | | 1057:56041 |
| App / Door action buttons | | 1057:56086 |
| App / Charging header (Battery Slab 3D) | | 1057:56089 |
| App / Prompt pill (existing, on PART 1 SCREENS) | | 1044:49629 |
| App / Prompt input bar | | 1057:56108 |
| App / Widget tile, remove | | 1057:56125 |
| App / Widget tile, add | | 1057:56131 |
| App / Car home preview | | 1057:56155 |
Superseded: 24 current-app masters now start their description with "Superseded: from the current app. Use ... instead." (App / Banner, Car Carousel, Doors Diagram, Greeting, Info Cell, Range, Remote Card, Vehicle Name And Status; Light, Dark and Glass). Nothing deleted. Header Tabs and Notification Row left as they are (no new replacement).

## 4. iOS glass, Dark (done)
Dark translucent fill (#121213 at 42%), background blur 24, 1 px inside edge white 16%, soft shadow, capsule kept.
- App / iOS Glass / Glass, Button 865:14872 and Bar 865:14873 (Design System page): this drives the DS iOS tab bar [865:14850](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=865-14850) and the nav bar buttons [884:13729](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=884-13729).
- App / Tab bar / iOS, Glass [157:29722](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=157-29722), the five Appearance=Dark variants (the ones the app screens use): the same look as overrides on the Liquid Glass layer. This set is on "Old masters, still used by NEW DESIGNS"; it is the only thing touched on that page, because the task named it. Figma's Glass effect could not be kept in those overrides (API refused), so they use the fill, blur and edge only.

## Not done / open
- App parts with no Light screen yet (doors, charging, Ask Bentley, edit car home) are Dark only.
- Quick Controls masters keep their names (Glass, Solid); a rename to Light / Dark is one line if wanted.
- Web Slice / Footer, Dark is still the off-black brown in Figma (the worklist item 17 is for the site).
- Vehicle column shows the six pages in the brief; Alerts, Drive mode, Glass tile, Labels, Map, Menus, Screen furniture and Telltales are not on the new page.
- Web column is tall (34,800 px) because every slice shows desktop and mobile.
