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

## Follow-up 1: Bentley Media imagery (done)

Source: https://www.bentleymedia.com/en/models/torcal (images are served at https://www.bentleymedia.com/image/{id}). The largest public size is the plain URL with no parameters; width and height parameters do not go above it. Original high-resolution downloads sit behind the "My Collection" download, which needs a login, so these are the largest public sizes. Files are in the session scratchpad folder bentleymedia/.

| File | Source URL | Pixels | Used on |
|---|---|---|---|
| BM-hero-torcal-driving-ad7d0fb3.jpg | https://www.bentleymedia.com/image/ad7d0fb3-9f6e-4468-a2b8-07efe19ea5a0 | 2500 x 1406 | Hero (all themes, both breakpoints) |
| BM-feature-crystal-grille-f1edc40e.jpg | https://www.bentleymedia.com/image/f1edc40e-21bf-4941-96c8-02d1e1c464b0 | 2133 x 1254 | Feature split, "A floating diamond grille" |
| BM-tech-torcal-driving-88ad10a7.jpg | https://www.bentleymedia.com/image/88ad10a7-4df5-4dd1-a8d7-841d5d774352 | 2500 x 1406 | Technical detail photo |
| BM-cabin-door-light-46a4d22f.jpg | https://www.bentleymedia.com/image/46a4d22f-e06e-4153-83a0-98ff643d17c1 | 1562 x 1080 | Curation Engine stage (cabin ambient light) |
| BM-model-torcal-black-studio-98c426be.jpg | https://www.bentleymedia.com/image/98c426be-1334-4f06-bed4-944e316f13c6 | 2500 x 1406 | Model slice |
| BM-banner-torcal-black-studio-2b9afc85.jpg | https://www.bentleymedia.com/image/2b9afc85-ad68-41b2-98da-28bba58a4cff | 3000 x 1728 | Banner |

All are FILL; the frame ratios keep each whole car in frame. They were set on the component image layers, so the WEB SCREENS pages and the page templates pick them up through their instances.
Kept from the file: configurator car view (R6 configurator renders, since Bentley Media has no side-profile studio render) and the 22-inch wheel tile.
Uploaded but not used: the door sill detail 3ec12bfa (2500 x 1562).
Only 20 Torcal images on Bentley Media are public. None of them is a lime-green studio shot or a wide cabin interior.

## Follow-up 2: full-width slices and page templates (done)

- Every web slice root is full width (1440 / 390, Theme background or full-bleed photo) and holds its content in a child frame named "Container":
  - Desktop padding is 96 top and bottom, 120 at the sides; mobile is 64 top and bottom, 24 at the sides.
  - Hero and Banner keep the photo full bleed, with the panel in the Container (banner desktop 0/120/96/120, mobile 24/24/64/24; hero mobile 0/24/64/24).
  - Step bar padding is 120 at the sides.
  - Sets changed: Hero, Section Intro, Today Flat Green, Feature Split, Banner, Model, Technical Detail, Curation Engine, Step Bar.
- Hero desktop: the panel is now a 480 px left column, so it never covers the car.
- WEB SCREENS templates 1000:11725, 1000:12239 and 1000:12523 are slices edge to edge with 0 gap and 0 padding (lower rows moved down to suit).
- New on the Design System page, under the Web boards (y 49800), with title 1003:32804:
  - Web / Page template / Desktop: [1003:32805](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-32805)
  - Web / Page template / Mobile: [1003:33101](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-33101)
  - Both are the slices stacked full width at 0 gap: Glass header, Glass hero, Light intro, Light feature split, Dark technical detail, Glass Curation, Light model, Dark banner, Dark footer.
- The component counts are unchanged by the follow-ups: the page templates are frames of instances, not components.
