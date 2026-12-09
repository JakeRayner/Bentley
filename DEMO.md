# Demo guide, Wed 16 Dec (Teams)

## Where the demos run
- **Live URL (once GitHub Pages is switched on):** https://jakerayner.github.io/Bentley/
  - Not live yet. The build is on the `gh-pages` branch. Switch it on in the repo: Settings, Pages, Source "Deploy from a branch", Branch `gh-pages`, folder `/ (root)`, Save. It takes about one minute.
- **Local fallback (works today):** `cd web && npm install && npm run dev`, then open the address it prints. Run this before the call and keep the tab open.
- Rebuild the Pages branch after any change: `cd web && npm run build`, then push the contents of `web/dist` to `gh-pages`.

| Page | Address after the base URL |
|---|---|
| Overview | `#/` |
| Brand design system | `#/brand` |
| HMI design system | `#/hmi` |
| Icons and telltales | `#/icons` |
| Logos and imagery | `#/logos` |
| Accessibility | `#/accessibility` |
| Glass | `#/glass` |
| In-car prototype | `#/prototype/in-car` |
| App prototype | `#/prototype/app` |

## Before the call
1. Open three tabs in this order: `#/brand`, `#/prototype/in-car`, `#/prototype/app`.
2. Browser at 100% zoom, bookmarks bar hidden, window full screen. Share the browser window, not the whole screen.
3. In-car tab: leave it on Home, Bentley mode, Dark, Fit.
4. App tab: press Start again so it is on the first screen.
5. Have the backup videos open in a player, paused at 0:00.

## Demo 0, the system (slide 3, 30 seconds)
1. `#/brand`. Point at the four brand colours and their codes.
2. Press Dark, then Light. Every component follows.
3. Say: one token file, exported from the Figma variables, drives this site and both prototypes.

## Demo 1, in-car home (slide 4, 1 minute 15)
1. `#/prototype/in-car`. Home is showing. Name the live widgets: range, cabin, next destination, route, media, drive mode. Point at the climate bar: status only.
2. Press Crease guide. Say: nothing crosses this line. Press it again to hide it.
3. Tap the Drive mode widget (Change mode). The Mode switch opens.
4. Press the right arrow key three times: Comfort, Sport, Refresh. The selected mode stays in the centre and the others rotate round it. The whole screen re-themes.
5. Toggle Curated Experience off and on.
6. Close with X (or Esc). Home is now in the last mode chosen.
7. Press Light, then Dark. Say: light exists for four modes, Figma's limit on theme modes stopped the other two.

## Demo 2, Task 2 app (slide 6, 1 minute)
1. `#/prototype/app`. Home is showing: greeting, lock state, range, cabin, drive mode, on the cut glass cards.
2. Tap PREPARE FOR DEPARTURE.
3. Set the cabin to 22, choose Comfort, choose 07:30.
4. Tap the confirm button. Home shows "Comfort is set for 07:30" and the cabin tile shows warming.
5. Say: the car is in the right mood before the door opens. Text sits on a solid plate, the crystal is on the edges.
6. Optional, if asked about accessibility: `#/accessibility`, switch on Reduce transparency.

## Backup videos to record (screen recording, 1080p, no audio)
Record these once the crystal photos are in, and keep them on the desktop.
1. `backup-1-brand-light-dark.mp4`, 20 seconds: Demo 0.
2. `backup-2-in-car-mode-switch.mp4`, 60 seconds: Demo 1, steps 1 to 6.
3. `backup-3-in-car-light-dark.mp4`, 15 seconds: Demo 1, step 7.
4. `backup-4-app-prepare-for-departure.mp4`, 45 seconds: Demo 2, steps 1 to 4.
5. `backup-5-glass-side-by-side.mp4`, 20 seconds: `#/glass`, scroll from the side by side to the material.

## If something breaks
- Page will not load: switch to the local tab, or play the backup video and talk over it.
- Teams lags on animation: use the videos for demos 1 and 2 and keep the live site for questions.
- Asked to see Figma: file BY-26, page "Shortlist" first, then "HMI design system - Screens".
