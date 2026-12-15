# PROGRESS-DECK (16 Dec). The HTML deck, 47 slides, rebuilt from the clean script.

Live: https://jakerayner.github.io/Bentley/?slide=1#/deck (N for notes, #/presenter for the run sheet).

## What it is

- `web/src/deck-script.js`: 47 entries, one per NEXT SLIDE cue in `claude-context/SCRIPT-CLEAN.md`, words verbatim. Times are the script's section timings scaled to 15:00 and split by words (slide 13, the live demo, takes the rounding).
- `web/src/pages/Deck.jsx`: 47 slides then appendix A1 to A6. Black by default, light only for slides 5 and 7 (Brand Book, website). Screen slides have no words on screen, only the mockup and the "AI-generated stand-in" caption.
- Diagrams as inline SVG: 4 process, 8 three themes, 14 home template (wireframe first, click for the design), 45 forum and delivery.
- Crossfades 22 to 27 (560 ms, play after 1.5 s or on click). Slide 38 clicks through four mood boards. `?step=1` in the URL opens a stepped slide on its end frame.
- `deck/slide-images.json`: per slide, the files used and what is still to come. `deck/script.md` regenerated (`node scripts/mkscript.mjs .`).

## Dropping in the Figma exports (no rebuild needed)

1. Export each section "Deck NN: ..." on the Figma page DECK SCREENS at 1920 x 1080 (3x, then downsize to 1920 or 3840 wide), as JPG.
2. Name it `sNN.jpg` (s01 to s47) and put it in `web/public/deck/g/` (and in the gh-pages branch under `deck/g/` for the live site).
3. Extra frames make a slide stepped and crossfaded (560 ms): `sNNb.jpg`, `sNNc.jpg`, `sNNd.jpg` follow `sNN.jpg` (or `sNNa.jpg` as the first frame). Slides 22 to 27 play the second frame by themselves after 1.5 s; any other slide (for example s11b, s38b to s38d) steps on a click or the next key.
4. The deck checks for these when it opens: an export replaces that slide's layout full-bleed, with no footer (the title stays in the notes). Then rebuild (`cd web && sh build-public.sh`) and publish, or copy the files straight into gh-pages `deck/g/`.
5. Refresh `deck/slide-images.json`: open the deck, run `JSON.stringify(window.__deckManifest)` in the console.

## Slide by slide

| # | Slide | Uses now | Waiting for |
|---|---|---|---|
| 1 | Title | bm-torcal-interior.jpg | s01.jpg export (optional) |
| 2 | The Bentley app and the Continental GT infotainment | bm-gt-interior.jpg | The Bentley app, 2018 to 2021 |
| 3 | The brief | SVG / text | s03.jpg export (optional) |
| 4 | Process | SVG / text | s04.jpg export (optional) |
| 5 | Brand and website, light | web-today.jpg | s05.jpg export (optional) |
| 6 | The HMI, dark | car-today.jpg | s06.jpg export (optional) |
| 7 | Website, app and HMI together | web-today.jpg, app-today.jpg, car-today.jpg | s07.jpg export (optional) |
| 8 | Design system, three themes | SVG / text | s08.jpg export (optional) |
| 9 | Car screen | f-dash.jpg, f-car-glass.jpg | s09.jpg export (optional) |
| 10 | App screen | f-app-glass.jpg, f-app-light.jpg, f-app-dark.jpg | Flat dark app home (Reduce Transparency), rebuilt |
| 11 | Website and configurator | f-web-torcal.jpg, ff-web-dark.jpg | Mobile 390 web slices |
| 12 | Curation Engine across car, app and web | sl-car-bentley.jpg, sl-car-day.jpg, sl-car-sport.jpg | App Refresh with preconditioning; Web Curation slice |
| 13 | Design system | s-home-glass.jpg | s13.jpg export (optional) |
| 14 | Home screen template | f-car-glass.jpg | s14.jpg export (optional) |
| 15 | Home screen and Kombi, in the car | f-dash.jpg, f-car-glass.jpg | Kombi in the glass system |
| 16 | Climate, car and app | f-car-climate.jpg | App climate |
| 17 | Car render home and charging | f-car-glass.jpg, f-charge.jpg, f-app-charge.jpg | s17.jpg export (optional) |
| 18 | Customising the controls | f-dash.jpg, f-car-edit.jpg | Controls customisation (choose the rings) |
| 19 | Rest states | f-comfort.jpg, f-idea-paper.jpg, f-idea-detox2.jpg | s19.jpg export (optional) |
| 20 | Media, CarPlay and nav | f-car-dark.jpg | Media, CarPlay and nav full views, CarPlay in the tabs |
| 21 | App and web | f-app-glass.jpg, f-web-torcal.jpg, f-web-home.jpg | s21.jpg export (optional) |
| 22 | Demo or animation, app and car side by side | f-car-glass.jpg, f-car-sport.jpg, sl-app-dark.jpg, sl-app-sport.jpg | Send to car: destination and song, start and end frames |
| 23 | Climate | f-car-glass.jpg, f-car-climate.jpg | App climate, closed and open |
| 24 | Doors and sunroof | f-app-glass.jpg, f-app-doors.jpg | Car doors and sunroof screen; App sunroof |
| 25 | Detox and splash | f-comfort.jpg, f-idea-detox2.jpg | App splash with the Bentley B |
| 26 | Set the car up from the app | f-car-edit.jpg, f-car-glass.jpg | App: edit the car home |
| 27 | Calendar to car | SVG / text | App calendar appointment; Car home, next appointment first |
| 28 | Ask Bentley and preconditioning | f-car-ask.jpg, f-app-askdef.jpg, w-prepare.jpg | App preconditioning, Refresh mode |
| 29 | Apps, car and app | f-car-dark.jpg | Apps by category, car and app |
| 30 | Synergies | SVG / text | Cayenne Electric and Li Auto reference frames |
| 31 | Renders | f-car-climate2.jpg, f-charge.jpg, f-app-doors.jpg | s31.jpg export (optional) |
| 32 | Everything together | f-car-glass.jpg, f-comfort.jpg, f-car-sport.jpg, f-charge.jpg, f-app-glass.jpg, f-app-light.jpg, f-app-dark.jpg, f-app-doors.jpg, f-app-charge.jpg, f-app-askdef.jpg, f-web-torcal.jpg, f-idea-paper.jpg | s32.jpg export (optional) |
| 33 | Part 2 | bm-crystal-light.jpg | s33.jpg export (optional) |
| 34 | Glass | f-ask-default.jpg, f-app-askdef.jpg | s34.jpg export (optional) |
| 35 | Metal and Stone | SVG / text | Metal and Stone car home; Metal and Stone app home |
| 36 | Wood and Copper | SVG / text | Wood and Copper car home; Wood and Copper app home |
| 37 | Flat | SVG / text | Flat car home; Flat app home |
| 38 | Mood boards | SVG / text | Mood boards: Glass, Metal and Stone, Wood and Copper, Flat (s38a to s38d) |
| 39 | All directions together | x-concepts.jpg | s39.jpg export (optional) |
| 40 | Surface options in situ | x-patterns.jpg | s40.jpg export (optional) |
| 41 | Flat | SVG / text | Flat (Solid) designs, car and app |
| 42 | More glass | f-idea-dials.jpg, f-idea-wall.jpg, f-idea-detox.jpg | s42.jpg export (optional) |
| 43 | Bentley glass and iOS glass | f-app-glass.jpg | iOS glass version of the same app home |
| 44 | Capture process | bm-crystal-cut.jpg, bm-crystal-hand.jpg, bg-inlay.jpg, f-car-glass.jpg | s44.jpg export (optional) |
| 45 | Making it real | SVG / text | s45.jpg export (optional) |
| 46 | Critical analysis and AI | SVG / text | s46.jpg export (optional) |
| 47 | Thank you | bm-torcal-dusk.jpg | s47.jpg export (optional) |

Placeholders ("Screen to come") on: 2 (old app), 16, 23 (app climate), 20 (media/CarPlay/nav), 24 (car doors and sunroof), 25 (app splash), 26 (app edit), 27 (both), 29 (app apps), 35, 36, 37, 41 (car and app), 43 (iOS glass). Slide 38 shows the four board titles on black until s38a to s38d land. Slide 30 is text until reference frames land.

## Bentley media images (bentleymedia.com, largest size, JPG q90)

Source page: https://www.bentleymedia.com/en/images. Originals via https://www.bentleymedia.com/attachment/<id>. Raw downloads in scratchpad/agentE-media/orig (not committed).

| File | Original | Width | Source | Used on |
|---|---|---|---|---|
| bm-torcal-interior.jpg | Torcal - 23.jpg | 3840 | https://www.bentleymedia.com/attachment/698a73c6-2ce1-4da1-a15e-905e5ad8dfd7 | 1 |
| bm-torcal-dusk.jpg | Torcal - 11.jpg | 3840 | https://www.bentleymedia.com/attachment/1255f635-cd9b-4b63-b798-92d6777df687 | 47 |
| bm-crystal-light.jpg | Torcal diamonds - 1.jpg | 3840 | https://www.bentleymedia.com/attachment/3a19e6cc-1956-4777-86f0-f82abadf40d6 | 33 |
| bm-crystal-cut.jpg | Torcal diamonds - 3.jpg | 1920 | https://www.bentleymedia.com/attachment/30d60ca3-2d6c-4f4d-8dd9-6edacb28f48d | 44 |
| bm-crystal-hand.jpg | Torcal diamonds - 4.jpg | 1920 | https://www.bentleymedia.com/attachment/adbbb772-aed9-4df8-bdac-80635e23e38b | 44 |
| bm-gt-interior.jpg | GT Rotating Display - Award - 3.jpg | 1920 | https://www.bentleymedia.com/attachment/f7f70d39-8ffa-4705-9320-fdad350490be | 2 |

## Not done

- Exports from Figma DECK SCREENS (none in the repo yet).
- Renders comparison with real Bentley photography: not added.
- The old Bentley app (2018 to 2021) image on slide 2: no public image found on bentleymedia.com.
