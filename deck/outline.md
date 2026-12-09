# Deck outline: 8 slides, 15 minutes, Teams, Wed 16 Dec

Speaker notes are prompts, not a script. Say them in your own words.
Timings add up to 15:00 and include the two live demos (2:15 in total).
Images are in `deck/images/`. Live URLs and click paths are in `DEMO.md`.

| # | Time | Title | On the slide | Frame or demo |
|---|---|---|---|---|
| 1 | 1:00 | One Bentley, three stages | Title, the three stages in one line each, one hero thumbnail per task | `01`, `03`, `04`, `05` as four thumbnails |
| 2 | 1:30 | As it is today | Production HMI, site, app and configurator, rebuilt as a working design system. Callouts for what the audit found | `08-hmi-home-all-modes.png`, `07-hmi-mode-switch-all-modes.png` |
| 3 | 2:00 | Brand design system | Four brand colours, type, logo rules, light and dark, one token file feeding Figma and code. Breaches found and fixed | `11-logos-board.png` plus the live site, Brand page (30 s) |
| 4 | 2:30 | Task 1, in-car home | Hero at 1668 x 1592 with climate status. Live demo of mode switch and re-theming | `01-task1-in-car-home.png`, then demo 1 (1:15) |
| 5 | 1:45 | Task 1, app and web | App landing light and dark, web page with photography, story and specifications | `03`, `06`, `04` (crop the web page to three sections) |
| 6 | 2:30 | Task 2, Glass: cut, not frosted | The idea in one line, real cut crystal photos, the material, the app flow. Live demo | Your crystal photos, `05-task2-concept-base.png`, then demo 2 (1:00) |
| 7 | 2:00 | How it ships: workflow and sign-off | One diagram: brand, HMI, engineering, VW Group shared apps, with the sign-off gates. Customisation rule | Diagram to draw from `design-system/governance.md` |
| 8 | 1:45 | Critical analysis, AI and next | What works, what does not, how AI was used, what I would do with more time | Text only, plus one before and after of a fixed breach |

Total: 1:00 + 1:30 + 2:00 + 2:30 + 1:45 + 2:30 + 2:00 + 1:45 = 15:00

## Speaker notes

### 1. One Bentley, three stages (1:00)
- The brief asked for a global system plus three screens and one free concept. I answered in three stages.
- Stage one: as it is today. Stage two: a brand design system built on the brand book. Stage three: where it could go, Glass.
- One hero screen leads each task. Everything else is labelled as further exploration.
- I went wider than the brief on purpose, to prove the system stretches, and I will say where I stopped.

### 2. As it is today (1:30)
- I rebuilt the production HMI, site, app and configurator as components, so I was critiquing something I could change, not screenshots.
- Six drive modes, one colour each, across four head unit screens and four cluster screens, dark and light.
- What the audit found: the home screen is a launcher with nothing live on it, the app buries service, status colours are off brand.
- The cluster reference is a petrol layout and the brief is an EV. One system has to cover both lifecycles.

### 3. Brand design system (2:00)
- Built strictly on the public brand book: four colours with exact codes, the Bentley typeface, Wings always with the wordmark.
- Light and dark for every component. Every colour is a variable. One master per component, so one change shows everywhere.
- One token file exported from the Figma variables feeds the live site and the prototypes (show the site for 30 seconds).
- Rigour: I audited my own first pass against the brand book and fixed the breaches. Examples: Wings shown without the wordmark, a B inside a circle, app icons in several colours, the banned word in copy, a dark green on black logo.
- The digital palette sits behind a login, so my extended palette is a proposal and labelled as one.

### 4. Task 1, in-car home (2:30, demo 1 inside)
- A home screen, not a launcher: range, cabin climate, next destination and route are live above the crease.
- Climate is status only on the screen because the controls are physical, beside the display.
- Nothing straddles the crease. Glanceable content sits above it, touch targets below.
- Demo: change the drive mode and the whole interface re-themes. Colour changes, structure does not. Then light and dark.
- Shared VW Group apps sit inside the same frame and take the tokens, so they look native without being rebuilt.

### 5. Task 1, app and web (1:45)
- App landing: greeting, the car, lock state, range and cabin in one view. Service has a person attached and sits at the top.
- It follows iOS conventions (tab bar, sheets) and is still clearly Bentley through colour, type and the B.
- Web: heavy photography, the range story and the specifications on one page, from the same components.
- The link between them: plan on the phone and send to the car.

### 6. Task 2, Glass: cut, not frosted (2:30, demo 2 inside)
- Everyone is doing frosted glass. Bentley already has a better material: hand cut crystal.
- Cut, not frosted: sharp facets, highlights and refraction, no blur. I photographed real cut crystal as the source. No AI imagery.
- Text always sits on a solid plate. The crystal lives on edges and highlights, so contrast stays at AA.
- Demo: set the Curation mode from the app before getting in, then prepare the cabin.
- Reduced motion and reduced transparency both have a static, solid fallback.

### 7. How it ships: workflow and sign-off (2:00)
- Four groups, four different change routes: brand layer (Brand Communications only), semantic layer (UX/UI Forum), platform layer (platform lead), components (contribution model).
- Four sign-off gates for a programme: direction (Head of Design), foundations (UX/UI Forum, with VW Group alignment), components and screens (tested, then product owner and engineering), vehicle validation (distraction and legibility on the real display, then HMI release).
- VW Group shared apps: we supply tokens and a frame, they keep their flows. Agree the contract early.
- Customisation: customers customise content (widgets, order, favourites), never brand (colour and type stay fixed, apart from the Curation moods).
- The risks I am managing: distraction, inconsistency across shared apps, brand dilution, QA load, multi-driver profiles.

### 8. Critical analysis, AI and next (1:45)
- What works: one source of truth, mode re-theming, light and dark. What does not yet: light themes for two modes, in-car sizes for brand controls, no validation in a vehicle.
- AI: used for assets, batch work, automation and pace. Not for ideas. The direction, the cuts and every correction were mine.
- One concrete example of each: an automated contrast check across ten themes, and a place I overrode it.
- With more time: test in a simulator, motion principles across platforms, accessibility audit with real users, the cluster for both powertrains.
- Close on the role: this is how I would run the system with your teams.

## Still needed from you
- Your crystal photos for slide 6 (drop them in `web/public/assets/glass-capture/` as well, see its README).
- The workflow diagram for slide 7.
- One real testing quote and one change made because of it, if the guerrilla test happens before the 16th.
- Confirm the source of the "asset creation is a necessary but insufficient condition" line before quoting it. If you cannot, paraphrase and do not attribute.
