# Progress: Part 1 app and web screens (agent J, 15 Dec night, for 16 Dec 08:00)

Figma BY-26, page PART 1 SCREENS (1039:86043). Sections named "APP AND WEB: <topic>", x 0, y 60000 downward.
Link pattern: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=X-Y
Built by duplicating Jake's frames and editing the copies; widgets and controls are instances. Bentley B tab icon swapped for Icon / Home in every copy. No stand-in or proposal labels.

## App (done)
| Item | Frame | Link |
|---|---|---|
| 1 App home, Light (white shadow quick controls) | 1040:32816 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1040-32816 |
| 1 App home, Dark | 1040:32838 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1040-32838 |
| 1 App home, Dark, Reduce transparency (flat #121212) | 1040:32860 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1040-32860 |
| 2 App climate, Dark (car cabin render and airflow, temperatures, seat heat and ventilation, Auto / A/C / Sync / Defrost, Curation mood, bottom sheet, no tab bar) | 1041:16568 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1041-16568 |
| 2 App climate, Light | 1041:25709 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1041-25709 |
| 3 App doors and sunroof, Dark (Unlock and open, Close and lock, Open) | 1041:42385 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1041-42385 |
| 4 App charging, Dark (side view, green Battery Slab 3D, Charging / Charge limit / Scheduled) | 1043:53053 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1043-53053 |
| 5 App Ask Bentley, Dark (small orb, four prompt pills, text box) | 1044:38663 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1044-38663 |
| 6 App edit car home, Dark (preview, active tiles with drag handles and remove, library grid with add) | 1044:49640 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1044-49640 |
| 7 App send to car, Dark | 1044:51542 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1044-51542 |
| 8 App home in Curation modes: Bentley, Comfort, Sport, Refresh, Dirt and Trail | 1045:44345, 1045:44381, 1045:44417, 1045:44453, 1045:44489 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1045-44344 |
| 9 App splash, Dark, wings logo | 1047:41520 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1047-41520 |

New local component: App / Prompt pill / Dark 1044:49629 (in the Ask Bentley section).

## Notes
- The Curation mood widget (Jake's component) still shows the B as the Bentley mode icon; left as it is.
- Edit car home preview is the existing car home thumbnail (still shows the old ring set).
- Button labels are upper case inside the DS button component; left as they are.

## Web components fixed (Design System page)
- Web Slice / Hero 998:19818, Dark variants: headline panel is the dark HMI card style (no blur), button is the white-outlined Secondary. Light was already photo, white shadow card, green primary. Glass variants untouched and not used.
- Dark panels in Web Slice / Banner, Technical Detail and Web Configurator / Step Bar, Summary Panel, Car View controls: flat #121212 replaced by the same dark card style.
- Web / Card / Dark 871:12964: full-width image, 16 px padding around the text half, dark card surface.
- Web Configurator / Option Tiles 999:26118 (Light and Dark, Paint and Wheels, both breakpoints): each tile is a card (white with shadow, or dark card); selected is a 2 px border around the whole tile.
- Web Configurator / Car View 999:26450 (Light and Dark): render uses the cut-out car, cover fill, so it never stretches.

## Web screens (done)
Section "APP AND WEB: Web Torcal page" 1051:32380. Slices at 0 gap: header, hero, intro, feature split image left, feature split image right, image mosaic in a padded container, technical detail, model, banner, footer. Header matches the hero's mode. Dark pages sit on the dark infotainment background.
| Screen | Frame | Link |
|---|---|---|
| Torcal page, Light, Desktop 1440 | 1051:32381 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1051-32381 |
| Torcal page, Dark, Desktop 1440 | 1051:32661 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1051-32661 |
| Torcal page, Light, Mobile 390 | 1051:32985 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1051-32985 |
| Torcal page, Dark, Mobile 390 | 1051:33147 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1051-33147 |

Section "APP AND WEB: Web configurator, paint step" 1051:33375.
| Screen | Frame | Link |
|---|---|---|
| Configurator paint, Light, Desktop | 1051:33376 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1051-33376 |
| Configurator paint, Dark, Desktop | 1051:33588 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1051-33588 |
| Configurator paint, Light, Mobile | 1051:33487 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1051-33487 |
| Configurator paint, Dark, Mobile | 1051:33814 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1051-33814 |

## Web notes
- Dark Model slice and Dark configurator summary still use the white filled primary button from Buttons / Dark; only the hero was changed to the outlined button.
- The second feature split reuses the Curation Engine copy and cabin image already in the file.
- The earlier WEB SCREENS (16 Dec) frames pick up the component fixes through their instances; they were not otherwise edited.
- Selected paint tile is about 4 px taller than its neighbours on desktop.
