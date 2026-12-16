## 16 Dec, 02:45, BY DECK: final-script deck and site work list published

- Deck rebuilt to the final script: 39 slides (title, 36 NEXT SLIDE cues, live demo, divider). Notes word for word from SCRIPT-FINAL-16-DEC.md. Commit dca5ac4. Live bundle main-B2Am_0de.js.
- The deck agent stopped before committing (a permission refusal on reading a screenshot); the main session screenshotted all 39 slides, checked them and published.
- Site work list (items 1 to 15 and 17) committed by the site agent (f5380a4) and published in the same build. The site agent died on a login error during its last screenshot check, so its final checks (contrast, ds-audit, check.py) are not confirmed.
- Figma: Kombi and IODs on the widget surface, deck pairs (1f40edf); design system page matching the website, app components, music artwork, iOS dark glass (601be8a).
- Running: editable deck slides in Figma on a new page "DECK SLIDES (editable)".
- Not done: deck/script.md, deck/slide-images.json, PDF backup, password gate on the deck. Slide 33 (card surface options) shows the Figma board on a pale grey square.

# PROGRESS-DECK (16 Dec). The HTML deck, 47 slides, rebuilt from the clean script.

Live: https://jakerayner.github.io/Bentley/?slide=1#/deck (N for notes, #/presenter for the run sheet).

## What it is

- `web/src/deck-script.js`: 47 entries, one per NEXT SLIDE cue in `claude-context/SCRIPT-CLEAN.md`, words verbatim. Times are the script's section timings scaled to 15:00 and split by words (slide 13, the live demo, takes the rounding).
- `web/src/pages/Deck.jsx`: 47 slides then appendix A1 to A6. Black by default, light only for slides 5 and 7 (Brand Book, website). Screen slides have no words on screen, only the mockup and the "AI-generated stand-in" caption. Pure HTML: every screen is a real Figma frame exported on its own (scale 3, JPG q88, car screens 5004 wide, 3336 when over 2.5 MB; tall web pages kept at 2x and the first 2400 px) into `web/public/deck/screens/<slide>-<name>.jpg`, composed in Deck.jsx. Car screens show first in Jake's cabin mockup (Figma 995:72077, photo `deck/g/cabin-mockup.jpg`, head unit box x 832, y 336, 332 x 317), then a click shows them large on black. Phones sit in a black device frame (radius 56, 12 px bezel; Android 412 wide), web pages in a thin browser bar.
- Diagrams as inline SVG: 4 process, 8 three themes, 14 home template (wireframe first, click for the design), 45 forum and delivery.
- Crossfades 22 to 27 (560 ms, play after 1.5 s or on click). Slide 38 clicks through four mood boards. `?step=1` in the URL opens a stepped slide on its end frame.
- `deck/slide-images.json`: per slide, the files used and what is still to come. `deck/script.md` regenerated (`node scripts/mkscript.mjs .`).


## Views and clicks

Each slide with `views` crossfades (560 ms) from one view to the next on a click or the next key. Slides 12, 22 to 27 move some views on by themselves after 1.5 s (`auto`). `?slide=N&step=K` opens view K.

Whole-slide exports (sNN.jpg in deck/g) are no longer used, by Jake's decision; the fallback code stays but no sNN files are added.

## Slide by slide (from deck/slide-images.json)

| # | Slide | Views | Images | Still to come |
|---|---|---|---|---|
| 1 | Title | 1 | bm-torcal-interior.jpg |  |
| 2 | The Bentley app and the Continental GT infotainment | 1 | bm-gt-interior.jpg | The Bentley app, 2018 to 2021 |
| 3 | The brief | 1 | SVG / text |  |
| 4 | Process | 1 | SVG / text |  |
| 5 | Brand and website, light | 1 | web-today.jpg |  |
| 6 | The HMI, dark | 1 | car-today.jpg |  |
| 7 | Website, app and HMI together | 1 | web-today.jpg, app-today.jpg, car-today.jpg |  |
| 8 | Design system, three themes | 1 | SVG / text |  |
| 9 | Car screen | 2 | cabin-mockup.jpg, 09-car-home.jpg |  |
| 10 | App screen | 2 | 10-app-today.jpg, 10-app-glass.jpg, 10-app-light.jpg, 10-app-flatdark.jpg |  |
| 11 | Website and configurator | 4 | 11-web-desktop.jpg, 11-web-mobile.jpg, 11-web-today.jpg, 11-config-1.jpg, 11-config-2.jpg, 11-config-3.jpg, 11-config-4.jpg |  |
| 12 | Curation Engine across car, app and web | 4 | cabin-mockup.jpg, 12-car-mode-a.jpg, 12-app-refresh.jpg, 12-car-mode-b.jpg, 12-web-curation-1.jpg, 12-web-curation-2.jpg, 12-web-curation-3.jpg, 12-web-curation-4.jpg |  |
| 13 | Design system | 1 | s-home-glass.jpg |  |
| 14 | Home screen template | 2 | 14-template.jpg, 09-car-home.jpg |  |
| 15 | Home screen and Kombi, in the car | 2 | cabin-mockup.jpg, 09-car-home.jpg, 15-kombi.jpg |  |
| 16 | Climate, car and app | 2 | cabin-mockup.jpg, 16-car-climate.jpg, 16-app-climate.jpg |  |
| 17 | Car render home and charging | 2 | cabin-mockup.jpg, 17-car-home.jpg, 17-car-charging.jpg, 17-app-charging.jpg |  |
| 18 | Customising the controls | 2 | cabin-mockup.jpg, 18-car-controls.jpg |  |
| 19 | Rest states | 2 | cabin-mockup.jpg, 19-rest-1.jpg, 19-rest-2.jpg, 19-rest-3.jpg |  |
| 20 | Media, CarPlay and nav | 4 | cabin-mockup.jpg, 20-full-1.jpg, 20-full-2.jpg, 20-full-3.jpg |  |
| 21 | App and web | 1 | 10-app-light.jpg, 11-web-desktop.jpg |  |
| 22 | Demo or animation, app and car side by side | 4 | cabin-mockup.jpg, 22-car-a.jpg, 22-car-b.jpg, 22-app-send.jpg, 22-car-sent.jpg |  |
| 23 | Climate | 4 | cabin-mockup.jpg, 09-car-home.jpg, 16-car-climate.jpg, 16-app-home.jpg, 16-app-climate.jpg |  |
| 24 | Doors and sunroof | 3 | cabin-mockup.jpg, 24-car-doors.jpg, 24-app-doors.jpg, 24-car-sunroof.jpg, 24-app-sunroof.jpg |  |
| 25 | Detox and splash | 3 | cabin-mockup.jpg, 25-car-detox.jpg, 25-app-splash-ios.jpg, 25-app-splash-android.jpg |  |
| 26 | Set the car up from the app | 3 | cabin-mockup.jpg, 09-car-home.jpg, 26-app-edit.jpg, 26-car-result.jpg |  |
| 27 | Calendar to car | 3 | cabin-mockup.jpg, 09-car-home.jpg, 27-app-calendar.jpg, 27-car-next.jpg |  |
| 28 | Ask Bentley and preconditioning | 3 | cabin-mockup.jpg, 28-car-ask-1.jpg, 28-app-ask.jpg, 28-car-ask-2.jpg, 28-app-precon.jpg, 12-app-refresh.jpg |  |
| 29 | Apps, car and app | 2 | cabin-mockup.jpg, 29-car-apps.jpg, 29-app-apps.jpg |  |
| 30 | Synergies | 1 | SVG / text |  |
| 31 | Renders | 2 | cabin-mockup.jpg, 31-car-tyres.jpg, 16-car-climate.jpg, 24-car-doors.jpg, 17-car-charging.jpg |  |
| 32 | Everything together | 1 | 09-car-home.jpg, 17-car-charging.jpg, 22-car-b.jpg, 25-car-detox.jpg, 10-app-glass.jpg, 10-app-light.jpg, 10-app-flatdark.jpg, 24-app-doors.jpg, 17-app-charging.jpg, 28-app-ask.jpg, 11-web-desktop.jpg, 20-full-2.jpg |  |
| 33 | Part 2 | 1 | bm-crystal-light.jpg |  |
| 34 | Glass | 3 | cabin-mockup.jpg, 34-car-glass.jpg, 34-app-glass.jpg, 34-car-ask.jpg, 34-app-ask.jpg |  |
| 35 | Metal and Stone | 2 | cabin-mockup.jpg, 35-car.jpg, 35-app.jpg |  |
| 36 | Wood and Copper | 2 | cabin-mockup.jpg, 36-car.jpg, 36-app.jpg |  |
| 37 | Flat | 2 | cabin-mockup.jpg, 37-car.jpg, 37-app.jpg |  |
| 38 | Mood boards | 4 | 38-board-1.jpg, 38-board-2.jpg, 38-board-3.jpg, 38-board-4.jpg |  |
| 39 | All directions together | 1 | 34-car-glass.jpg, 35-car.jpg, 36-car.jpg, 37-car.jpg |  |
| 40 | Surface options in situ | 1 | 40-surfaces.jpg |  |
| 41 | Flat | 3 | cabin-mockup.jpg, 41-car-1.jpg, 41-app-1.jpg, 41-car-2.jpg, 41-app-2.jpg |  |
| 42 | More glass | 2 | cabin-mockup.jpg, 42-1.jpg, 42-2.jpg, 42-3.jpg, 42-4.jpg |  |
| 43 | Bentley glass and iOS glass | 1 | 43-a.jpg, 43-b.jpg |  |
| 44 | Capture process | 1 | bm-crystal-cut.jpg, bm-crystal-hand.jpg, bg-inlay.jpg, f-car-glass.jpg |  |
| 45 | Making it real | 1 | SVG / text |  |
| 46 | Critical analysis and AI | 1 | SVG / text |  |
| 47 | Thank you | 1 | bm-torcal-dusk.jpg |  |

Only slide 2 (the old Bentley app, 2018 to 2021, no public image) still shows a "Screen to come" box. Slide 44 uses the Bentley media crystal photos and the AI material plate; slide 30 is text (no Cayenne Electric or Li Auto frames).

## Figma frames exported

09 854:188939; 10 754:5104, 717:3312, 1001:21868, 111:10144; 11 1000:11725, 1000:12239, 1000:12523, 1000:13211, 1000:13332, 1000:13465, 1000:13578; 12 716:2425, 716:2659, 999:29180, 1000:12989, 1000:13018, 1000:13047, 1000:13076; 14 908:15675 (zones wireframe, child of 908:15669); 15 744:5965; 16 777:114245, 717:3120, 762:5747; 17 996:99059, 996:99257, 996:99470; 18 998:11330; 19 998:26708, 998:26894, 998:27034; 20 998:39433, 998:39669, 998:39888; 22 998:46148, 998:46169, 998:45862, 998:45963; 24 733:4983, 789:6886, 998:65099, 998:65287; 25 865:13036, 998:66927, 998:66933; 26 999:11541, 999:11330; 27 999:28789, 999:28911; 28 947:8322, 947:8620, 948:8730, 999:29340; 29 1000:11330, 1000:11581; 31 1001:25897; 34 993:14416, 993:14759, 993:28411, 993:28582; 35 993:15640, 993:15983; 36 993:16144, 993:16328; 37 993:16917, 993:17259; 38 993:29258, 993:29260, 993:29262, 993:29264; 40 988:5074 (scale 1); 41 993:28875, 993:28899, 993:28921, 993:28945; 42 810:6446, 810:7965, 694:82860, 865:12531; 43 993:28969, 993:29113; cabin 995:72078 (scale 2).

To refresh a screen: re-export the frame at scale 3 as PNG, convert to JPG q88 with the same file name in web/public/deck/screens/, rebuild, publish.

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

- Slide 2: the old Bentley app image (none public).
- Slide 30: Cayenne Electric and Li Auto reference frames.
- Slide 43: the two app screens are shown without labels; which one is iOS glass is in the notes only.

## 16 Dec, 21:30 feedback pass (section 4 of FEEDBACK-16DEC-2130.md, no new screens)

48 slides now: slide 31 Benchmarking added after Synergies (notes split from Synergies, words unchanged; 0:05 each, total 15:00).
- Dark slides use the dark infotainment background (Figma 1038:204410, `deck/g/bg-dark.jpg`), not the glass plate.
- 3 images per brief item; 4 new process diagram; 6 HMI collage; 7 Torcal press photo as the HMI; 8 Dark half on the dark background, Light in black text, no title or fallback line.
- 13 tilted mosaic of design system pages, widget boards (Figma 712:1525, 712:1559 as `wl-*`, `wd-*`) and app screens.
- 30 Torcal next to the Porsche Cayenne Electric (Figma 238:29918, Porsche AG); 31 benchmarks 238:30078, 239:37535, 239:49088... (`bench-1..4`), credits on the slide.
- 33 mosaic of web, app and HMI screens; 45 full-bleed crystal with the steps in a card; 46 new forum and release diagram; 47 an image per point; 48 centred close with Q&A.
- PROPOSAL removed from 12-app-refresh, 24-app-sunroof, 24-car-sunroof, 27-car-next, 28-app-precon, 29-app-apps, 29-car-apps (painted out in the JPGs).
- Stepped slides show small dots beside the slide number.
- Still to do (needs Jake's approval of new screens in Figma): 12 all five modes, fewer pairs on 22, 28, 29, renders in dark with the green battery, "AI-generated stand-in" text baked into some screen exports.
