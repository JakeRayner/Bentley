# Progress: Web components and screens (Figma BY-26)

File: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26
Agent B, 15 Dec 2026, for the 16 Dec presentation.

## Task 1: Web components (done)

Page "Design System" (735:112575), new area titled "Web" at x 0, y 41500 (below the Examples rows, clear of every existing board).
Every set has Theme (Light, Dark, Glass) x Breakpoint (Desktop 1440, Mobile 390). Fills bind to Mode / Surface/Background and Mode / Text/Primary, hairlines to Mode / Line/Hairline; each variant sets the Mode collection explicitly, so the DS buttons inside follow the theme. Text uses Web/H1, H2, H3, Body, Caption (Web/Label only for buttons and navigation, it is uppercase). Radius 0. Light panels use effect style Card/White. Dark is flat (#040404 ground, #121212 panels, no blur). Glass is 22% black plus sheen, background blur 24, inner shadow, specular inner edge, soft drop shadow, no outline, on black with light streaks.

Row 1 (boards at y 42196):

| Component set | Set node | Board | Variants |
|---|---|---|---|
| Web Slice / Hero | [998:19818](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-19818) | 998:19819 | 6 |
| Web Slice / Section Intro | [998:19860](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-19860) | 998:19861 | 6 |
| Web Slice / Today, Flat Green (Breakpoint only) | [998:19886](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-19886) | 998:19887 | 2 |
| Web Slice / Feature Split (+ Image: Left, Right) | [998:38255](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-38255) | 998:38256 | 12 |
| Web Slice / Banner | [998:38325](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-38325) | 998:38326 | 6 |
| Web Slice / Model | [998:45703](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-45703) | 998:45704 | 6 |
| Web Slice / Technical Detail | [998:45857](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-45857) | 998:45858 | 6 |
| Web Slice / Curation Engine (+ Mode: Bentley, Comfort, Sport, Refresh) | [998:53098](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-53098) | 998:53099 | 24 |

Row 2 (boards at y 46300):

| Component set | Set node | Board | Variants |
|---|---|---|---|
| Web Slice / Header (wraps existing Web / Header) | [998:66218](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-66218) | 998:66219 | 6 |
| Web Slice / Footer (wraps existing Web / Footer) | [998:66795](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-66795) | 998:66796 | 6 |
| Web Configurator / Step Bar | [998:66922](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-66922) | 998:66923 | 6 |
| Web Configurator / Option Tiles (+ Type: Paint, Wheels) | [999:26118](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=999-26118) | 999:26119 | 12 |
| Web Configurator / Summary Panel | [999:26284](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=999-26284) | 999:26285 | 6 |
| Web Configurator / Car View | [999:26450](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=999-26450) | 999:26451 | 6 |

Section title 998:19759, intro line 998:19760.

Counts on the Design System page: before 1645 components in 225 sets; after 1755 components in 239 sets (+110 variants, +14 sets).

Curation Engine: the Mode property changes only the accent light (glow over the cabin, the ambient light line, the selected indicator). Accent colours come from the drive-mode colours already in the file (Bentley green or white, Comfort orange, Sport blue, Refresh green). Refresh adds a brighter light lift and reads "More fresh air and brighter light." Panels keep text black (Light) or white (Dark, Glass) in every mode.

Imagery: official only, image hashes reused from Reference R5, R6, R8 and the Torcal live capture (86:16888 driving shot, 73:160 and 73:161 studio, 86:17017 studio wide, 86:19030 cabin, 86:19031 studio side render, 86:19032 side cutout, 95:1350 wheel detail). No AI renders. Whole cars in frame.

## Task 2: Web screens (done)

New page "WEB SCREENS (16 Dec)" ([1000:11724](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-11724)), placed directly after "ALL DESIGNS". Every screen is built only from instances of the Task 1 sets; each frame has a black label above it.

a) Torcal model page, slices alternating themes (Glass header, Glass hero, Light section intro, Light feature split, Dark technical detail, Glass Curation Engine, Light model slice, Dark banner, Dark footer):
- Desktop 1440: [1000:11725](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-11725)
- Mobile 390: [1000:12239](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-12239)

b) Same page as the live site does it today, with the flat green slice (Light header, Dark hero, Today flat green, Light model, Light feature split, Today flat green, Light footer), Desktop: [1000:12523](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-12523)

c) Curation Engine in all four modes side by side, Desktop:
- Glass: Bentley [1000:12989](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-12989), Comfort [1000:13018](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13018), Sport [1000:13047](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13047), Refresh [1000:13076](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13076)
- Light (extra row): Bentley [1000:13106](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13106), Comfort [1000:13132](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13132), Sport [1000:13158](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13158), Refresh [1000:13184](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13184)

d) Configurator, paint step (step bar, car view, paint option tiles, summary panel):
- Light Desktop [1000:13211](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13211), Glass Desktop [1000:13332](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13332)
- Light Mobile [1000:13465](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13465), Glass Mobile [1000:13578](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1000-13578)

## Not done / notes

- Nothing from the brief is left undone.
- Mobile banner: panel sits below the photo (no overlap) so the car stays whole; photo is cropped to the car side of the official wide image.

- Paint names on the option tiles (Electrum, Moonbeam, Beluga, Glacier White, Verdant, Orange Flame) are Bentley paint names; only Electrum is confirmed from the file for Torcal.
- "Standard wheel" tile is a crop of the official studio side render; label is generic.
