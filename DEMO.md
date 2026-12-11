# Demo run sheet: Teams, Wed 16 Dec, 15 minutes

Everything is on one site: **https://jakerayner.github.io/Bentley/**

Checked at a 1920 x 1080 browser size: 31 pages, three prototypes, eight slides and four appendix slides, with no console errors and no dead clicks.

## Before the call (5 minutes)
1. Open the presenter page: https://jakerayner.github.io/Bentley/#/presenter . It links every screen of the talk, in order.
2. Open the deck in a second tab: https://jakerayner.github.io/Bentley/?slide=1#/deck
3. Set the browser window to full screen and share that window in Teams, not the whole screen.
4. Click once inside the page before using keys, so the page has keyboard focus.
5. Have the five backup clips open in a folder.

## Minute by minute
| Time | What | Where | Keys or clicks |
|---|---|---|---|
| 0:00 | Slide 1. Closing the gap. Say the opening line | `?slide=1#/deck` | Right arrow for next |
| 0:30 | Slide 2. The ask, and how I approached it | | |
| 2:00 | Slide 3. Two visual languages | | |
| 3:30 | Slide 4. One system, four materials | `?slide=4#/deck` | |
| 4:45 | **Live: design system** (45 s) | Button "Open the design system" on slide 4 | Sun and moon switch, then a component with Brand and In-Car. Foundations, Cut Light Patterns if asked. Browser Back |
| 5:30 | Slide 5. Task 1: car, app and web | `?slide=5#/deck` | |
| 7:15 | **Live: in-car** (1:15) | Button "Run the in-car demo" | S: mode switch. M three times: modes change. Esc: home. L: light. Browser Back |
| 8:30 | Slide 6. Where it goes next: Cut Light | `?slide=6#/deck` | |
| 9:15 | **Live: Cut Light** (1:15) | Button "See it live" on slide 6 | Scroll to Together. Change the drive mode, then the sun and moon switch. Browser Back |
| 11:00 | Slide 7. Cut, not frosted | `?slide=7#/deck` | |
| 12:30 | Slide 8. How it ships, and what I would improve | | |
| 15:00 | Questions | Appendix slides A1 to A4 (keep pressing Right after slide 8), then the presenter page backups | A4 has the button "Run the app demo" (1, 2, 3, then L). Today, Directions, Glass capture, Glass accessibility, Website |

The deck remembers its slide in the address, so browser Back returns to the slide you left.

## Keys
| Where | Key | Does |
|---|---|---|
| Deck | Right arrow or Space, Left arrow | Next, previous |
| Deck | N | Speaker notes |
| In-car | M (or arrows) | Next drive mode |
| In-car | S | Mode switch screen |
| In-car | L, G, P | Light or dark material, glass layer, presenter view |
| App | 1, 2, 3 | Compare the three options |
| App | L, G | Light or dark material, glass layer |
| Design system | G, L, / | Brand or In-Car, light or dark, search |

## Live links
- Design system: https://jakerayner.github.io/Bentley/
- Example screens: https://jakerayner.github.io/Bentley/#/examples
- Today (not in the navigation): https://jakerayner.github.io/Bentley/#/today
- Directions (not in the navigation): https://jakerayner.github.io/Bentley/#/directions
- Glass capture: https://jakerayner.github.io/Bentley/#/glass/capture
- Glass accessibility: https://jakerayner.github.io/Bentley/#/glass/accessibility
- In-car prototype, presenter view: https://jakerayner.github.io/Bentley/?demo=1#/prototype/in-car
- App prototype, option 3: https://jakerayner.github.io/Bentley/?opt=3#/prototype/app
- Website prototype: https://jakerayner.github.io/Bentley/#/prototype/web
- Deck: https://jakerayner.github.io/Bentley/?slide=1#/deck
- Presenter page (not in the navigation): https://jakerayner.github.io/Bentley/#/presenter

## If the URL fails
1. **Run it locally** (about 1 minute, works offline once installed):
   ```
   git clone -b presentation-16-dec https://github.com/JakeRayner/Bentley.git
   cd Bentley/web && npm install && npm run dev
   ```
   Open the address it prints. Every link above works with that address in place of `https://jakerayner.github.io/Bentley/`.
2. **Slides as images:** `deck/images/slide-01.png` to `slide-08.png` and `slide-A1.png` to `slide-A4.png`, 1920 x 1080. Share the folder in a viewer.
3. **Clips:** play the backup video for the demo that failed and talk over it.

## Five backup videos to record tonight
Record at 1920 x 1080, browser full screen, 60 to 90 seconds each, no sound.

1. **Design system and materials.** Open `#/foundations/materials`. Scroll slowly through Components, In-Car Home and App Landing. Click Controls in the menu. Press G (In-Car), then G (Brand). Click Drive Modes.
2. **In-car, drive modes.** Open `?demo=1#/prototype/in-car`. Wait 2 s. Press S. Press M five times, 2 s apart. Press Esc. Press L. Press M twice. Press L.
3. **App, materials and the three options.** Open `?opt=3#/prototype/app`. Wait 2 s. Click Flat paper, Black and glass, Embossed white, Cut crystal, 3 s apart. Press 1, wait 3 s. Press 2, wait 3 s. Press 3.
4. **App, set a departure.** Open `?opt=3#/prototype/app`. Tap Prepare for departure. Tap Warmer twice. Tap Sport. Tap 08:00. Tap Set Sport for 08:00. Wait 6 s for the cabin to warm. Tap the second tab, then the first.
5. **Website.** Open `#/prototype/web`. Scroll slowly to the bottom. Click the Ownership tab in the page. Open two of the accordion rows. Scroll back to the top.

## Publishing a change
```
cd web && sh build-public.sh
```
Then copy `web/dist` over the `gh-pages` branch and push it with a normal commit. Pages updates in about a minute.
