---
name: bentley-widgets-and-avatar
description: "Bentley BY-26 Page 28 (694:82724): widgets (Solid light/dark, Glass, three native in-car), car home in six modes + doors screen, app home light/dark/glass, Ask Bentley avatar = glass B with 36 splines; Jake's corrections (14 Dec 2026)"
metadata:
  node_type: memory
  type: project
  originSessionId: f7fa31e4-0b77-4c74-bac2-56ce6b83e063
  modified: 2026-12-15T01:00:57.669Z
---

Built 14 Dec 2026 on Page 28 (694:82724) of BY-26 (b1439ZjOEc1e7kGeahpbtl). Everything here follows [[bentley-follow-the-system]] (radius 0, 4 px spacing, text black or white, Bentley Light).

**What exists**
- Widgets section 712:1524: boards Light 712:1525 (masters), Dark 712:1542 (instances in mode bentley), Glass 712:1559 (masters). `Widget / Solid|Glass / <name> / S|M|L`, 27 widgets. App and iPhone sizes in points: S 175, M 370 x 175, L 370, padding 20, gaps in 4s.
- In-car widgets are NATIVE components, never scaled instances: `Widget / Car / Navigation / M` 733:4356, `Now playing / M` 733:4378, `Range and charge / S` 733:4395 (608 x 292 and 292 x 292, padding 32, type 24 / 28 / 32 / 64). Row at y 1096, x 56 / 688 / 1320, gap 24. Only these three exist in car size.
- Car section 716:2191: `Home with widgets, <mode>` x 6 (Bentley is component 718:3742), Ask Bentley listening 718:3524, `Home, doors` 733:4983 (top-down render, six tap targets), dashboard view 718:3743, `Home / Hotspot` 723:4038.
- App section 717:3109: light 717:3312, dark 724:4997, glass 717:3120, iPhone home screen 717:3529, `App / Quick control / Solid|Glass`.
- Avatar section 710:1524: `Assistant / Ask Bentley` 711:1685 (Idle, Listening, Thinking, Speaking) and a row showing it in each drive mode 732:4309.

**Jake's corrections, in order (all 14 Dec)**
- Avatar: rejected a blue prism, then an amber layered triangle, then five options ("none look anything like what I sent"). What he wants: the Bentley B in glass on a glass disc, ringed by 36 glass splines, seen straight on, light shining through, colour from the drive mode (bound to `accent`). His wireframe is 705:108471. Quality bar: the Breitling watch on the Detox board. Read his reference literally before designing. Final tweaks: splines square cut (plain rectangles, no chamfer), no outlines and no ring, no sparkle or glints, the B solid white (not glass).
- Scaling widget instances by 1.6 gave 25.6 px padding: "We work in multiples of 4". Hence native in-car components.
- No drive mode name in the corner of the car home. Car render 1343 wide at x 176, y 252 (Place rescaled 1.2209 to -171, -432).
- Tap targets are full circles (allowed: radius is 0 or full). Car hotspots: glass circle, icon at 1 px, label underneath in caps, Bentley Light 24, soft shadow, no pill. Labels name the quick-tap function: Charge, Doors, Boot, Climate. Doors opens the top-down view.
- Rounded versions were deleted at his request ("everything's squared now"); the extra Radius mode is gone.
- Bentley Light nearly everywhere; Regular only for the odd main thing. Real song in the media tile (Life on Mars?, David Bowie).
- Stale bound paints: re-setting a text fill to the same variable can render placeholder grey. Bind to another variable first, then back.

- Avatar, latest brief (evening): "really shiny, like jewellery, not flat design, almost photorealistic", black disc behind, splines not all the same, the arc (lower semicircle + short upper arc) is the thinking / spinning state, two marks (B and Bentley Wings). Now Mark (B, Wings) x State, eight variants. Jake's plan after this Figma pass: build it in code to get the real crystal and motion.

- Avatar, later still: crystals must be see-through and all the same length; "the colour doesn't sit inside them, it comes from deep within"; they only refract it; he prefers the B over the Wings. Set is now Appearance (Dark, Light) x Mark x State; Light is B only.
- Car home, evening: buttons sit AROUND the car, never on it, and only in a controls state (tap the car, it zooms a little, buttons appear); default home has none. No Interior button. Pagination is dashes (current 100%, others 30%): DS master 104:1416 changed. Only Bentley mode is needed for new car work. New section 743:4844 holds Home + dark app side by side, controls, widget pages 2 and 3, edit mode. Ten native `Widget / Car / ...` components. Range is 322 mi at 86% (Bentley's figure: up to 375 miles).
- App: no "Curated Experience on" line. Show the dark app next to the car screen: the point is consistency between the render in the car and in the app.

- AVATAR DECIDED (late 14 Dec): Jake dropped the crystal splines and chose a glass orb he generated in ChatGPT, "what I want to use for the agent for now". `Assistant / Ask Bentley` 711:1685 is now Mode (Bentley, Comfort, Sport, Refresh) x State, built from his four PNGs (`~/Bentley-private/assets/ask-bentley/`), and lives on the Design System page (0:1), board 12 In-car components, section 754:23190. Do not go back to the splines or triangle unless he asks.
- Drive mode scenes: keep them quiet (scene 50% + vignette) and the car neutral grey; Bentley mode is plain black, Comfort keeps its sparkles. Progress bars use the mode accent like the route line. The app must use the same glass tiles and the same hotspot-style circle buttons as the car; app and car show the same widgets (Navigation M, Now playing M, Range S).

- App content (evening): directions and music do not belong in the app. App home = one full-width tile then pairs, like the benchmark apps (range and charge, cabin, tyres, where the car is parked). Jake wants a Bentley version of each benchmark app screen: built so far Charging 762:5334, Controls 762:5470, Vehicle 762:5607, Climate 762:5747, Location 762:5894 (glass). Suggested prompts are icon + words with no box. Edit mode: holding a widget shows that widget's types above, with category tabs. Every drive mode keeps a floor reflection under the car.

- Car home, latest: hotspot buttons ARE shown by default, placed around the car like the Porsche reference (this reverses "none by default"). Widgets under the crease are a mixed grid like Porsche, not always one row: in-car sizes Small half 204 x 134, Wide half 652 x 134, Wide full 652 x 292 (plus the older S 292 and M 608 x 292), gap 24. Jake wants Porsche-style quick actions (find a charging station, find parking, change the light), settings, phone favourites.
- The glass paint and effect styles were renamed by the design system session (`Card/Glass` now); look styles up by name at run time and fall back to an existing widget's fills.

- In-car widget type (Jake, late 14 Dec): titles are 32 px block capitals in Bentley Light ("we're in a car, so it needs to be a bit bigger"), header icons 36 x 36, and he wants the icons filled, not outlined. Edit mode: the selected choice and the held widget carry a 1 px white border, minus badge top right; picker tiles must fit 292 tall; tabs are Vehicle, Navigation, Media, Cabin, Intelligence, Detox (no "Car").

- Render-led screens (late 14 Dec): `Climate, detailed` 787:8565 uses the interior render at saturation 0 "so it looks like a 3D model", with air streams and the climate bar expanded into a big panel; Jake wants it to show where 3D renders come in. `App, doors` 789:6886 mirrors the car doors screen. App screens that mirror a car screen should use the same render and the same round buttons.

- Climate has PHYSICAL controls below the screen: never design on-screen climate controls. The detailed climate screen is Jake's own 777:114245 (interior render, air streams, an enlarged status bar only).
- Home customisation ideas (15 Dec, for Jake to build on): section "Home ideas, dials, wallpaper and image tiles" with a Car / Wallpaper / Dials switch: car with dial tiles 810:6446, wallpaper and clock 810:7001, detox dials 810:7418, image and watch tiles 810:7965. Dials come from 781:15078 on the FINAL page (plain layers, not components). Always keep content clear of the crease at y 1070. All six drive mode homes carry the controls around the car.

- Late 14 Dec, Jake: NO Ask Bentley widget in a card ("it looks odd in a card"; the assistant appears when you hold the steering wheel button or speak). All four Ask Bentley widget masters deleted; never rebuild them. His own home 854:188939 (section 743:4844, replaces instance 743:4845) shows the bare orb in that slot, so the other home grids match it; whether the orb stays on the home at all is unconfirmed.
- Round buttons are RINGS (Jake's style from 854:188950): no fill, no blur, no shadow, 2.5 px inside stroke, white angular gradient at 40%. On `Home / Hotspot` 723:4038, the chips in Phone, Favourites, Next appointment, Navigation L, and `App / Quick control / Glass` (1.5 px). Use it for every round button.
- Home customisation, Jake's model: above the crease is the owner's "wallpaper" (car render or a photo), the clock can be switched on or off; or three dials with the time in the centre and only the large music player with no glass. His wallpaper frame 854:189497. Section 810:6078 now sits at x 4852 with a Comfort row: Home 865:12339, Idea 1 865:12531, Wallpaper 865:12885, Dials 865:13036, Idea 4 865:13342. Comfort version = clone, mode 3:2, Place swapped for the Comfort Place 716:2426, Mode light #FFB25A.
- Home template "centre clock" (Jake, 15 Dec): a clock in the middle of the row overlapping the tile each side; those tiles get extra padding on the clock side. Built as Comfort 865:13342 and Bentley 886:18957: tiles 766 x 292 at x 56 and 846, clock 336 centred at x 834 (y 1074 to 1410, under the crease; Jake's was 400 and crossed it), clock-side padding 180, dashes at y 1428. Masters `Widget / Car / Image / Split left` 886:18915, `Range and charge / Split right` 886:18921. Jake's image tiles hold the photo as the component fill in CROP mode: after a resize, recompute imageTransform or the picture stretches.
- Before placing a new section, check the page for Jake's loose frames: my ideas section had landed on top of his orb frames 791:118554 to 791:118556.

**Design system rebuilt in Figma (BY DS, night of 14 Dec): check before any new build**
- The system now lives on the page "FINAL Design System" (735:112575). The old Design System page is deleted. Components there are named as the site, with a prefix (In-Car /, App /, Web /) and the mode last (Light, Dark, Glass). Use these for anything new.
- The old masters my screens use (Torcal / Status bar, Climate strip, Map compact, Page dots, Tabs, Button, Car / Render, Icon components, Assistant / Ask Bentley and so on) moved to the page "Old masters, still used by NEW DESIGNS" (806:25657) with the same node ids. Existing instances still resolve.
- Page 28 is now called NEW DESIGNS.
- Styles: `Materials/Glass/Fill` and `Glass/Panel` are gone. Use effect styles `Card/Glass` and `Card/Glass raised`. Text styles are `Web/`, `App/`, `In-Car/`.
- Variables: bind only to the collections Colour, Mode, Spacing, Radius. Collections named "zz Old, ..." still feed existing layers (the ids I used, such as text/primary 3:52 and accent 3:56, are in those) and must not get new bindings. Look the new variables up by name before building.
- Detail: design-system/DESIGN-SYSTEM.md section 6 and the session log.
- Second rebuild (BY DS, early 15 Dec, after Jake's feedback): the orb is now a system component, `In-Car / Ask Bentley / States / Dark` (and Glass), with Default, Thinking, Speaking, made from Jake's three orbs (NEW DESIGNS 791:118556, 791:118555, 791:118554). The four-colour orb images are gone from the site; my screens still use the old `Assistant / Ask Bentley` 711:1685. Buttons and inputs are 390 wide by default; icon buttons are rows of the one Buttons set (icon and text, icon at 390, icon square 56).
- Jake's Figma rules (DESIGN-SYSTEM.md section 6): auto layout, not grids or absolute positions; clipping off unless it crops a picture or rounds a device screen; no bare wrapper frames; a part used inside another part is an instance of the real component, never a copy.
- BY DECK exports my frames for the deck (718:3743, 743:4845, 754:5104, 743:6294, 716:2659, 718:3524, 810:7001, 810:7418, 777:114245, 789:6886). If one of them changes, tell BY DECK so the export is refreshed.

**Still open**
- The system button (320 x 56) is too small to read on the head unit, so car screens use it rescaled 1.5 (480 x 84). The rules say one size set: needs Jake's decision.
- Widget, hotspot and avatar masters are not yet on the Design System page (0:1) or the site, see [[bentley-everything-in-ds]].
- Avatar is a vector build with no motion. Album art is the crystal photo, not the record cover.
