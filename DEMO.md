# Demo guide, Wed 16 Dec (Teams)

Base URL: **https://jakerayner.github.io/Bentley/**
It goes live once GitHub Pages is switched on: repo Settings, Pages, Source "Deploy from a branch", Branch `gh-pages`, folder `/ (root)`, Save. About one minute. The build on `gh-pages` was tested from a `/Bentley/` sub-path with no errors and no missing files.

| What | Link |
|---|---|
| Design system, overview | https://jakerayner.github.io/Bentley/#/ |
| Brand design system, colour (light and dark switch top right) | https://jakerayner.github.io/Bentley/#/brand/colour |
| Brand component, Button configurator | https://jakerayner.github.io/Bentley/#/components/button |
| In-car design system, drive modes | https://jakerayner.github.io/Bentley/#/hmi/drive-modes |
| In-car component, Mode selector | https://jakerayner.github.io/Bentley/#/hmi/mode-selector |
| Accessibility | https://jakerayner.github.io/Bentley/#/accessibility |
| Glass | https://jakerayner.github.io/Bentley/#/glass |
| Presentation (browser deck) | https://jakerayner.github.io/Bentley/#/deck |
| Prototype, in-car | https://jakerayner.github.io/Bentley/#/prototype/in-car |
| Prototype, in-car, presenter view (screen only) | https://jakerayner.github.io/Bentley/?demo=1#/prototype/in-car |
| Prototype, app (Task 2) | https://jakerayner.github.io/Bentley/#/prototype/app |
| Prototype, website | https://jakerayner.github.io/Bentley/#/prototype/web |

**Local fallback (works today, and uses the real Bentley typeface if the font files are in `web/public/fonts/`):**
`cd web && npm install && npm run dev`, then open the address it prints and add the same `#/...` paths.

The public site uses a fallback typeface and a neutral logo placeholder, because the licensed files were removed. For the call itself, the local version looks more like Bentley. Decide which to share.

## Before the call
1. Open four tabs in this order: `#/deck`, `#/brand/colour`, `#/prototype/in-car`, `#/prototype/app`.
2. Browser at 100% zoom, bookmarks bar hidden, full screen. Share the browser window, not the whole screen.
3. In-car tab: Home, Bentley mode, Dark, Fit. Press P for presenter view.
4. App tab: press Start again.
5. Backup videos open in a player, paused at 0:00.

## The deck (`#/deck`)
- Right arrow, space or click moves on. Left arrow goes back. N shows the speaker notes. `#/deck/4` opens slide 4.
- Slides 3 to 6 each have a button that opens the matching demo. "Back to design system" (top left) or the browser Back button returns.
- Print to PDF from the browser for a static copy (one slide per page).

## Demo 0, the system (slide 3, 30 seconds)
1. `#/brand/colour`. Point at the four brand colours and codes.
2. Press Dark, then Light (top right).
3. Open Button in the sidebar. Change Variant, then the theme in the configurator.
4. Say: one token file from the Figma variables drives this site and every prototype.

## Demo 1, in-car home (slide 4, 1 minute 15)
1. `#/prototype/in-car`. Name the live widgets. Point at the cabin widget and the climate bar: status only, the controls are physical.
2. Tap Navigation in the shortcut row. A panel opens. Tap Back.
3. Press M (or tap the Drive mode widget). The Mode switch opens.
4. Press the right arrow three times: Comfort, Sport, Refresh. The selected mode stays in the centre, the others rotate, the whole screen re-themes.
5. Toggle Curated Experience.
6. Press Esc. Home is in the last mode chosen.
7. Press L for light, L again for dark. Dirt and Trail and Snow and Grass have no light theme and say so.
8. Optional: turn on Crease guide to show that nothing crosses the line.

## Demo 2, Task 2 app (slide 6, 1 minute)
1. `#/prototype/app`. Home: greeting, lock state, range, cabin, drive mode on the cut glass cards.
2. Tap PREPARE FOR DEPARTURE. The sheet slides up.
3. Tap Warmer once, choose Comfort, choose 07:30.
4. Tap "Set Comfort for 07:30". Home confirms and the cabin tile shows warming progress.
5. Optional: tap the Navigate tab and "Send to Torcal".

## Demo 3, website (slide 5, only if there is time, 30 seconds)
1. `#/prototype/web`. Scroll the hero, then use the sub-navigation to jump to Torcal S.
2. Open one row of the ownership accordion.

## Backup videos to record (1080p, no audio)
1. `backup-1-brand-light-dark.mp4`, 20 s: Demo 0.
2. `backup-2-in-car-mode-switch.mp4`, 60 s: Demo 1, steps 1 to 6.
3. `backup-3-in-car-light-dark.mp4`, 15 s: Demo 1, step 7.
4. `backup-4-app-prepare-for-departure.mp4`, 45 s: Demo 2.
5. `backup-5-website.mp4`, 30 s: Demo 3.

## If something breaks
- Page will not load: switch to the local tab, or play the backup video and talk over it.
- Teams lags on animation: use the videos for demos 1 and 2.
- Asked to see Figma: file BY-26, page "Shortlist" first, then "HMI design system - Screens".

## Republishing after a change
`cd web && ./build-public.sh`, then copy the contents of `web/dist` onto the `gh-pages` branch as a new commit and push (no force push).
