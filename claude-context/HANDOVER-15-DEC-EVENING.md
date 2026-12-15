# Handover: Bentley technical exercise, 15 Dec 2026, 19:45

Everything from the script-and-planning chat, so another Claude can pick up the script, screens and deck. Read this, then `CLAUDE.md`.

## The situation
- **Who:** Jake Rayner, Senior UX designer (Debenhams Group). Previously at Bentley 2018 to 2021 (created the first UX Playbook).
- **Status:** passed the Bentley Motors Senior UX Designer competency interview (7 Dec).
- **Presentation:** the technical exercise, on Teams, **Wed 16 Dec, 8am**. 15 minutes, then 10 minutes of Q&A (outside the 15).
- **The deck:** HTML deck, not PowerPoint (Jake's call). It isn't sent in advance unless they ask. Jake doesn't want to ask Jai any more questions.
- **Panel:** Jai Bolar (Head of Holistic, UI and Strategic Design, the hiring manager) and Ian Briggs (Functional Manager, in-car).
- **Jake's rules:**
  - British English, no em dashes, never "luxury", "extraordinary" with no synonyms
  - verify facts, public material only
  - delete nothing
  - honest pushback, concise
  - no tables in chat
  - use his words verbatim when he asks
- **Repo and file safety:** the licensed font and logos never go in the repo. The recruiter's email stays out of everything.

## The documents (the script drives everything)
1. **Detailed script with Jake's notes** ("Bentley 16 Dec: final script (15 min)"): https://docs.google.com/document/d/1rJ4G-kwjo-EHJRsZWZ59zONT_CuDCh_z0lccJ6UOxBc/edit
   - Bold SLIDE / Show / Animation lines are slides.
   - The italic notes are instructions to Claude about the deck and screens.
   - It has 16 comments. They're all handled in the text, but the connector can't resolve them, so Jake needs to resolve them by hand.
2. **Clean script** ("script only (read this)"): spoken words, with green NEXT SLIDE cues and grey "cut if over" lines: https://docs.google.com/document/d/1Qtwjp8xrxSrBVAudlLLSjyAjGZXUg6MxgGUaQKGukAA/edit
3. **Review script** (newest, in Jake's format): bold `SLIDE N - description`, then his words, with no headers or times. 47 slides: https://docs.google.com/document/d/1PBGdZz-NZDipTuZ9d-fCReW6eXuGtIqxNrrm2OLo_Fw/edit
4. **Older long draft** ("Bentley presentation script (16 Dec)", `1nA7zIRiWygVPoW2sUzPB-o0N4f_2T60-KCMDwmCbsoo`). Untouched.

**Repo copies** (made because the other session couldn't open Google Docs): `claude-context/SCRIPT-DETAILED-WITH-NOTES.md` and `claude-context/SCRIPT-CLEAN.md`, exported 18:35. If Jake edits a Google Doc, re-export it.

**Timing warning:** the clean script is about 2,300 spoken words, which is around 16 to 17 minutes. It needs about 2 minutes cut.
- The cut lines save about 45 seconds.
- Next candidates: the section 7 extras (detox and splash, calendar, the wearable line) and the renders slide.
- The live design system demo is capped at 90 seconds.
- Do a timed read-aloud.

## The story
**Part 1 (Task 1): one design system, three themes, aligned to the Brand Book.**
- **Opener and the gap:** Jake's Bentley history, the playbook versus in-car tension, then the brief and his process (discovery and benchmarking, exploration, review and refine, final). The gap today: the brand and website are light, the HMI is dark, and the app sits in the middle with no dark mode.
- **Light** is the Brand Book: Bentley Green #183319 and Heritage White #DCD8C0 on white.
- **Glass** leads. It's the car, and it's the app's default.
- **Dark** is flat and accessible. It's used for the web's dark slices, and as the app's fallback when iOS Reduce Transparency is on. It's no longer the black car style.
- **The app follows the phone:** phone in dark mode gives glass, light mode gives light, and the owner can override.
- **Web is built from slices.** Each can be light, dark or glass, on desktop and mobile. Jake's critique: the live site goes from textured glass into flat dark green slices "that feel flat and out of character next to the glass".
- **Curation Engine:** on top of every theme. The mood changes light and accent, never legibility.
- **Design system:** a live demo of the site, then Figma. It's built fundamentals first (variables, controls, components, screens), it's a two-way street, and Figma MCP and agents build the code. Motion has one set of timings. The app follows native iOS and Android patterns. Widgets are universal. Everything has been audited against the Brand Book (this still has to be made true; see the to-do list).
- **Home screen:** two zones. The hero sits above the crease (y 1070): 3D car, dials and watch faces, detox, photo gallery. The widget zone sits below.
- **Kombi:** included lightly, because Jai supplied one. Same dials, telltales and mode light.
- **Climate:** status only in the car, because the controls are physical. An expanded view lines up with the app.
- **Car render home:** ring controls (doors, frunk, boot, lowering for loading, sunroof, charge port, which leads into charging), customisable.
- **Rest states:** after 30 seconds the screen rests.
- **Top tabs:** nav, media and CarPlay sit along the top edge as a finger rest.
- **Principle:** technology adds value (no passenger display).
- **Same feature, car and app:**
  - climate
  - doors and sunroof
  - detox and splash (same B)
  - set the car up from the app
  - calendar to car
  - **Ask Bentley:** plans the route and charging, learns habits
  - **Curation preconditioning:** temperature, light and music waiting
  - **the wearable you don't have to wear** (PROPOSAL, cut if over)
  - **group apps by category,** like the Porsche App Centre
- **Synergies:** the Cayenne Electric shares the PPE platform with the Torcal. Li Auto is the industry reference.
- **Renders:** real ones would need a proper render pipeline from CAD.

**Part 2 (Task 2): a new direction.**
- **The idea:** authentic surfaces captured from real cabin materials, inspired by Bentley's Extraordinary Materials page.
- **Four directions:** Glass (cut crystal), Metal & Stone (see the open question), Wood & Copper, and Flat as the control.
- **Themes:** light and glass, with dark gone. All AA.
- **Mood boards:** one per direction.
- **The subtlety point:** too heavy is busy. Surface options are shown in situ: "a few percent of opacity".
- **Flat:** calm, but it's what the Chinese and American tech brands do, so it doesn't make Bentley different.
- **Glass:** Jake would pick it, without ruling the others out.
- **Bentley glass vs iOS glass:** iOS-only native glass, so either harmonise or customise.
- **Capture process:** Bentley filmed light through Cumbria Crystal hand-cut crystal for the Torcal's display graphics. Make that a process: develop surfaces with partners, light and photograph them, turn them into design system materials, then build the UI on top.
- **Making it real:**
  - a design forum (brand, HMI, engineering, digital, retail) for alignment and buy-in, not just sign-off
  - internal design reviews
  - engineering feasibility while design pushes the art of the possible
  - the dealership (configurator, showroom screens)
  - material experts
- **Delivery:** validated before launches and marketing activations. OTA lands with the matching app release. The car stays on a version for a model cycle.
- **Customisation risks:** it's content, not brand.
- **Critical analysis:** ambitious, and a week isn't enough. Glass is harder to build and test, and the render pipeline is out of design's control. Missing: deeper benchmarking, living with the cars, more prototyping, owner testing, technical feasibility reviews, alignment with the other identity teams.
- **AI disclosure:** used for speed, assets, batch work and prototypes, not ideas. The car renders, Ask Bentley orb and material backgrounds are AI-generated stand-ins ("I don't have the CAD or a capture room at home"). With more time: test with owners, check glanceability in a real car, capture real surfaces.
- **Close:** one system where product and brand shape each other, plus a capture process.

## Brief coverage (checked against the brief PDF and Jai's WhatsApp)
Covered:
- one design system for car, web and mobile, aligned to the Brand Book
- an in-car home, an app landing page and a web page
- the Kombi
- Task 2 unconstrained
- Curation Engine, climate as status, customisation risks, VW Group shared apps, consistent animation, the app fitting its platform, platform lifecycles (delivery paragraph), web photography and selling the brand
- workflow and sign-off, critical analysis, AI disclosed, improvements with more time

**One gap to add:** Jai asked for his provided screens to be redesigned. Slide 10 should show his reference screens rebuilt, plus one line saying so (only if true).

## Facts
**Verified:**
- The Torcal is Bentley's first EV, revealed 23 Sept 2026.
- It's on the VW Group PPE (Premium Platform Electric), shared with the Porsche Cayenne Electric.
- Curation Engine: Bentley, Comfort, Sport, Refresh. Refresh means more fresh air and brighter light.
- Cumbria Crystal hand-cut crystal was filmed for the Torcal's display graphics.
- No front passenger screen.
- Physical controls sit below the screen.
- Porsche App Centre: app categories (music, entertainment, video, gaming, smart home), availability varies by market.

**Unverified, so PROPOSAL or leave out:**
- Android Automotive on the Torcal
- OTA on the Torcal (say "assuming")
- seat sensors and wellbeing data
- whether the air vents are software-controlled (say "aim the air")
- a Bentley capture room (say "a capture room")
- specific Chinese group apps (categories only)

## Figma (BY-26, `b1439ZjOEc1e7kGeahpbtl`)
**Key nodes:**
- Jake's widget library (the quality bar): `712-1524`
- car templates and crease: `908-15669`
- card surface board (Jake's shortlist): `979-15956`
- surface options in situ: `988-5074`, on the new ALL DESIGNS page `988:5072`
- Jake's car home `854:188939`, app home `754:5104`
- Fable's working page: `743-4844`
- Opus Part 2: `963-12837`
- Kombi masters: `744:5701`

**The quality bar is Jake's own glass screens:** the "Tame Impala" home, the rest states and the Comfort variants. Subtle Apple-style glass on black, real renders, 10% outlines at most. No boxy cards, all-caps tiles or neon.

**Surface shortlist (relabelled from actual properties):**
- Glass A to G. **G** has no fill, native glass and a bright inner edge, and is Jake's favourite direction.
- Wood A to C
- Metal A
- Flat A (black) and B (white). Flat B has a white status bar bug.
- All AA.
- **Provisional picks:** Glass G, Wood A, Metal A, Flat B. Jake hasn't confirmed.

**Sentence-case labels** ("Range", not "RANGE"): the Brand Book allows uppercase only for navigation, buttons and retailer names.

**Open question:** "Metal & Stone" has no stone surface. Either add a stone option or rename the direction to "Metal".

**Lost frames:** 16 first-pass frames were lost in a failed move. They can be recovered from version history, but they were rejected work.

**Rule now:** never move frames between pages. Duplicate the frame, verify the duplicate, then archive the original.

**Page plan:**
- DECK SCREENS, then ALL DESIGNS (one row per slide, car / Kombi / app / web side by side, grey MISSING frames where nothing exists)
- Design System, 7 Bentley Glass Design System, Mood Board, Reference
- research
- archive
- Don't touch "Old masters, still used by NEW DESIGNS".

## Repo (JakeRayner/Bentley, branch `presentation-16-dec`; never main, never force-push)
- `claude-context/OPUS-PREP-BRIEF.md`: the full brief, including section 11 on surfaces.
- `SCRIPT-DETAILED-WITH-NOTES.md`, `SCRIPT-CLEAN.md`
- Written by the other session:
  - `SCREEN-GAP-REPORT.md` (19 HAVE, 21 NEEDS FIXING, 7 MISSING)
  - `FIGMA-AUDIT.md` (page level only)
  - `deck/slide-map.md`
  - `DEMO-ROUTE.md`
- Expected next: `PROGRESS.md` and `FABLE-TASKS-FINAL.md`.
- `script-final.md` is superseded.

## Workflow and token plan
- **Opus (unlimited)** does the bulk: audit, consolidation, design system changes, screens, deck shaping.
- **Fable:** about 75 to 76% of Jake's Max limit is used. Save it for one screens-polish pass and one deck-polish pass, only after Opus is done and Jake trusts the result.
- **ChatGPT** made the material background plates. Use only the `*_BACKGROUND_*` files.

**The first Opus run only did the surfaces board.** It couldn't open the Docs, ran out of context, and was cautious after the frame loss. It was re-briefed at 18:35 with a "start now, no questions" prompt:
- fixes: the scripts in the repo, PROGRESS.md checkpoints, duplicate-then-archive
- order: A audit every frame, B consolidate, C ALL design system changes, D build its own Fable list itself, E rebuild the deck, F demo, animations and prototype
- finish with FABLE-TASKS-FINAL.md and two Fable prompts

## To-do, in order
1. **Opus run** (in progress): check PROGRESS.md and its summary.
2. **Design system changes**, Figma and site:
   - theme roles
   - glass and widgets matched to `712-1524`, with Glass G's edge
   - widgets as components (Light / Glass / Dark × sizes)
   - new web components: hero, feature split, banner, section intro, model, Curation slice, technical detail, header, footer, configurator parts; 1440 and 390; plus the "today" flat green slice
   - every screen component in the design system
   - `brand-book-rules.md` plus the audit
   - motion tokens
   - Bentley vs iOS glass
   - Part 2 materials
   - rebuild the site, then run check.py and ds-audit.py; the offline site for the demo
3. **Screens:** all 47 slides (the list is in OPUS-PREP-BRIEF section 6 and the review doc). Biggest gaps:
   - web slices and configurator
   - climate pair
   - controls customisation
   - media, CarPlay and nav
   - apps screen
   - animation frame pairs
   - Kombi in the car mockup
   - car interior mockup
4. **Jake:** confirm the surface picks and the Metal question.
5. **Fable pass 1:** screen polish, only from FABLE-TASKS-FINAL.md.
6. **Fable pass 2:** deck polish. Jake's deck rules, word for word:
   - "more slides to toggle through designs is ok better than trying to squeeze them in and make them too small"
   - "good to show them insitu on the car mockup not just as squares"
   - "SHOW the wireframe first, then the design"
   - an overview tile at the end
   - also: the Bentley Light font, no clipping, 3x PNGs, better diagrams, animations as two-frame crossfades, "AI-generated stand-in" captions
7. **Timed read-aloud,** then cut to 15:00. Rehearse the 90-second demo.
8. **Before 8am:** test the Teams screen share. Have a PDF of the deck as a backup.
