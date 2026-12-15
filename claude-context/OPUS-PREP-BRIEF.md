# Opus prep brief: screens, design system and deck readiness (15 Dec, evening)

Jake presents on Teams at **8am Wed 16 Dec**: 15 minutes, then 10 minutes of Q&A. This brief covers everything that has to be true **before** the final Fable deck pass. Fable is NOT used in this job. Opus does all of it.

Read the whole brief before touching anything.

---

## 0. Rules (non-negotiable)

- **Delete nothing.** Not in Figma, not in the repo. Anything unwanted moves to an archive page or folder.
- **Never detach instances, and never move component masters off the design system pages.** Count components before and after every restructure, and report both numbers. Follow the safety rule in CLAUDE.md: check `node.parent` before removing anything from a list of old children.
- **Don't touch the "Old masters, still used by NEW DESIGNS" page.** List which masters on it are still referenced, and from where.
- **Writing:** British English, no em dashes, never the word "luxury", "extraordinary" with no synonyms. Use the `bentley-writing` and `bentley-copy` skills for any words.
- **Design rules:** use the `bentley-design-system` skill. Run `python3 scripts/ds-audit.py` and `python3 scripts/check.py design-system/tokens.json` before calling anything done.
- **Facts:** verify them, and use public material only. Unverified claims are labelled PROPOSAL (see section 9).
- **No AI imagery passed off as real.** The car renders, the Ask Bentley orb and the ChatGPT material backgrounds are stand-ins. Any frame that uses them gets an "AI-generated stand-in" caption on its deck slide.
- **Repo:** branch `presentation-16-dec` only. Pull first, push often, and never force-push or push to main.
  - Licensed Bentley font and logo files never go in the repo.
  - `claude-context/private.local.md` (which holds the recruiter's email) is never read into output and never committed anywhere else.
- **Tokens:** use superpowers `writing-plans` then `executing-plans`. Skip `brainstorming`, and no subagents. In Figma, use `get_metadata` and screenshots, not full `get_design_context`, unless you need the detail.

---

## 1. Read first

1. **Working script**, with Jake's slide headers and notes (bold SLIDE, "Show…" and "Animation…" lines, and italic deck notes): https://docs.google.com/document/d/1rJ4G-kwjo-EHJRsZWZ59zONT_CuDCh_z0lccJ6UOxBc/edit
2. **Clean script**: the spoken words, with green "NEXT SLIDE" cues giving the slide order: https://docs.google.com/document/d/1Qtwjp8xrxSrBVAudlLLSjyAjGZXUg6MxgGUaQKGukAA/edit
3. `CLAUDE.md`, `NEXT_STEPS.md`, `claude-context/STATUS*`, `FABLE-TASKS.md`, `SCREEN-SHOPPING-LIST.md`, `docs/brand-book-notes.md`, `docs/deck-plan.md`, and `brief/UX_Technical_exercise.pdf`.
4. **Figma file** `b1439ZjOEc1e7kGeahpbtl`. Key nodes:
   - widget library (the quality bar for widgets): `712-1524`
   - car templates and wireframes, including the crease: `908-15669`
   - card surface options: `904-14261`
   - Fable's latest working page: `743-4844`
   - Opus Part 2 page: `963-12837`, with components P2 / Card `963-12838`, P2 / Ring Control `963-12839` and P2 / Climate Bar `963-12840`
   - Apple iOS 27 kit: `5GwNwnqXLazxdAo9jv5uoF`, node `5584-32008`

**The quality bar is Jake's own glass screens:** the "Tame Impala" home, the rest states and the Comfort variants, together with his widget library. The look is subtle Apple-style glass on black, with real renders and imagery, and 10% outlines at most. No boxy outlined cards, no all-caps text tiles, no neon battery.

---

## 2. The story the screens must support

**Part 1, Task 1: one design system, three themes, aligned to the Brand Book.**
- **Light:** the Brand Book. Bentley Green and Heritage White on white.
- **Glass:** leads. It's how the car looks today, and it's the app's default.
- **Dark:** flat and accessible. It's used for the web's dark slices, and as the app's fallback when Reduce Transparency is on. It is **no longer** the black car style; the car is glass.
- **The app follows the phone:** phone in dark mode gives glass, phone in light mode gives light, and the owner can override.
- **The web is built from slices.** Each slice can be light, dark or glass, on desktop and mobile.
  - Jake's critique of the live site: it goes from textured glass into flat dark green slices that feel out of character.
  - Show the redesigned slices, plus one "today" slice for comparison.
- **The Curation Engine works on top of every theme.** The mood changes the light and accent, never the legibility.
  - Modes: Bentley, Comfort, Sport, Refresh. Car only: Dirt & Trail, Snow & Grass.
- **Motion:** one set of timings across car, app and web.
- **The app follows native iOS and Android patterns.**
- **Widgets are universal across car and app.**

**Part 2, Task 2: a new direction.** Authentic surfaces captured from real cabin materials, in four directions:
- Glass (cut crystal)
- Metal & Stone
- Wood & Copper
- Flat, as the control

Each direction shows the same layout and the same widgets. Light and glass are the two themes in Part 2; dark goes. Text passes AA in both. The capture process covers the Torcal and Cumbria Crystal, partners, light, photograph and film, then turning the captures into design system materials. Jake would pick glass, without ruling out the others.

---

## 3. Phase A: audit the whole Figma file

Inventory every page and every top-level frame. Current pages:
- DECK SCREENS, NEW DESIGNS, EXAMPLES
- Design System, Mood Board, Reference
- 1 Car, 2 App, 3 Web and Configurator, 4 Watch, Widgets and Other Devices
- NEW STYLE: 5 Crystal Style, 6 Concepts, New Theme, Cut Light explorations, 7 Bentley Glass Design System, 8 Car Widgets
- ALSO TO REVIEW: Review Map, Presentation deck, Exports
- RESEARCH: Benchmarks in-car, Benchmarks app, Benchmark summary, Copy skill
- ARCHIVE: Archive, Old masters still used by NEW DESIGNS, WHITEBOARD, Part 2: material directions, Car and app screens, Archive first pass

**Warning:** "Part 2: material directions" and "Car and app screens" sit under the ARCHIVE divider, but they may be the latest Opus and Fable work. Treat them as source material until you've checked them.

Tag each frame with:
- **its type:** car, Kombi, app, web, configurator, Part 2 direction, design system, benchmark, reference or wireframe
- **who made it:** Jake, Fable's latest pass, Fable's first pass, Opus, or older work
- **its quality:** READY, NEEDS WORK (say what) or JUNK
- **whether it's built from design system components:** yes, partly or no

**Review Fable's last glass round specifically.** Check `743-4844`, "Car and app screens" and the card surface options. Say what is good enough to use, measured against Jake's bar.

Write the result to `claude-context/FIGMA-AUDIT.md`.

---

## 4. Phase B: consolidate the Figma file

Jake wants fewer pages, with screens that pair together sitting next to each other.

**Create one page, `ALL DESIGNS`, directly under DECK SCREENS.** Lay it out as rows, one row per feature or slide, in clean script order. In each row, the car head unit, Kombi, app (iOS, plus Android where it exists) and web or configurator versions sit side by side, so the pairs read across. Each row has a title label.
- **Part 1 rows** come first.
- **Part 2 rows** follow: one row per direction, with car and app side by side, the mood board at the start of the row, and card surface options at the end.
- **Move** the best version of each frame onto this page. Move superseded versions to Archive. Use frames from NEW DESIGNS, EXAMPLES, 1 Car, 2 App, 3 Web and Configurator, 5 Crystal Style, 6 Concepts, Cut Light explorations, 8 Car Widgets, and the two pages under the ARCHIVE divider.
- **Leave a grey `MISSING: <slide name>` placeholder frame**, at the right size, wherever a screen doesn't exist yet.

**DECK SCREENS** gets one section per slide, holding duplicates of the chosen ALL DESIGNS frames placed in mockups:
- a car interior mockup for head unit and Kombi slides
- phone frames for app slides
- browser frames for web slides

Follow Jake's deck note: **show screens in situ on the car mockup, not as squares.** If there's no car interior mockup, make one from public Bentley press imagery, or flag it as MISSING.

**Pages after consolidation:**
- **Keep as working pages:** Design System, 7 Bentley Glass Design System (see Phase C), Mood Board, Reference, and the research pages.
- **Report on each of these** and recommend whether it can be archived: NEW DESIGNS, EXAMPLES, 1 Car, 2 App, 3 Web and Configurator, 4 Watch and Other Devices, 5 Crystal Style, 6 Concepts, Cut Light explorations, 8 Car Widgets, Review Map, Presentation deck, Exports, Copy skill, WHITEBOARD.
  - Once their content is moved, rename each one to start with `ARCHIVED, ` and move it below the archive divider.
  - Don't delete any page.
- **Final page order:**
  1. DECK SCREENS, ALL DESIGNS
  2. a divider, then Design System, 7 Bentley Glass Design System, Mood Board, Reference
  3. a divider, then the research pages
  4. a divider, then everything archived

---

## 5. Phase C: design system changes (Figma and the web design system)

The design system has to match the screens and the script. Do these in Figma (variables, components, the Design System pages) and in the repo (`design-system/tokens.json`, `scripts/gen_tokens.py`, `design-system/code/`, `site/src/`), then rebuild.

1. **Theme roles.** Document and implement light, glass and dark exactly as in section 2.
   - Dark becomes the flat, accessible theme. The black car components stop being the dark theme; the car's look is glass.
   - Add the Reduce Transparency fallback and the "app follows the phone" rule to the docs: README, `platforms.md`, and the site's Themes page.
   - Update `CLAUDE.md` with the new rule, and mark the superseded lines as superseded rather than deleting them.
2. **Glass aligned to Jake's designs.** Restyle the design system's glass surfaces, cards, controls and widgets to match Jake's widget library `712-1524` and his glass screens: the subtle fill, background blur, sheen and outlines of 10% or less. Compare the result with **7 Bentley Glass Design System**, recommend whether to merge it in as the glass theme, and do the merge if it's clearly the same system. Keep the masters in place.
3. **Widgets into the design system.** Every widget in `712-1524` becomes a design system component with Theme (Light, Glass, Dark) × Size variants, for car and app, and is documented on the site.
4. **Web components.** Build the web slices as components: hero, feature split, banner, section intro, Curation slice, model slice and configurator parts.
   - Each comes in Light, Dark and Glass, at Desktop 1440 and Mobile 390.
   - Include one "today" flat green slice for the comparison.
   - Use official Bentley imagery only (live-site capture or Bentley Media), with full cars cropped properly.
5. **Every component used on a deck screen exists in the design system.**
   - Walk every frame on ALL DESIGNS that a deck slide uses, and list each element that isn't an instance of a design system component.
   - Either make it a component in the design system and swap the screen to use it, or note why not.
   - This includes the P2 / Card, Ring Control and Climate Bar components from the Opus Part 2 page.
6. **Brand Book audit.**
   - Write `docs/brand-book-rules.md` from the Brand Book: colours, typeface and weights, uppercase rules, logo rules, imagery rules, tone, banned words.
   - Audit the design system against it, and write the results to `docs/brand-book-audit.md`.
   - Fix every failure you can, and list the rest. The script claims "everything in the design system has been audited against the Brand Book", so this must be true.
7. **Motion.** One set of timing tokens across car, app and web, documented on the site.
8. **Bentley glass vs iOS glass.** Add a short documentation section with the two side by side, as material for the Part 2 slide.
9. **Part 2 materials.** Add the four directions (Glass, Metal & Stone, Wood & Copper, Flat) as surface materials or themes in Figma, labelled PROPOSAL, with the captured-surface backgrounds.
   - Use only the ChatGPT `*_BACKGROUND_*` files, never STAGE or FLAT.
   - Each comes in light and glass, and all text must pass AA.
10. **Rebuild and check.**
    - Rebuild: `scripts/export.py design-system/tokens.json design-system/code`, then `node site/build.mjs`.
    - Run `check.py` and `ds-audit.py`.
    - Republish `site/dist/artifact.html` to the existing private artifact **only if** Jake's session allows it. If not, say so.
    - Confirm `site/dist/index.html` works offline for the live demo.

---

## 6. Phase D: screens. Map have against need, then build what Opus can

For every slide below, record in `claude-context/SCREEN-GAP-REPORT.md`:
- the ALL DESIGNS frame or frames, with node IDs
- the status: HAVE, NEEDS FIXING (say what) or MISSING
- whether the screen is built from design system components

Then **build or rework everything you can** from design system components:
- rework and assembly
- wireframes, templates and diagrams
- app and web screens built from components
- glass screens rebuilt on the updated design system glass
- Kombi views from the existing masters

Leave for Fable **only** brand-new glass or material hero work that needs polish beyond what you can reach. Write that list as a ready-to-paste, token-cautious Fable prompt at the bottom of the report. It should build on Jake's frames and widget library, with exact sizes and themes.

**Sizes:**
- car head unit: 1668 × 1592 (the crease is at y 1070; nothing straddles it)
- Kombi: 1920 wide
- iPhone: 402 wide (plus Android at 412 where needed)
- web: 1440 and 390

### Slide list (clean script order)

**Part 1**
1. Title
2. The old Bentley app and Continental GT infotainment. Public images only.
3. The brief
4. Process diagram: discovery, benchmarking and research, then exploration, then review and refine, then final design
5. Website, light: a live-site capture
6. HMI, dark: Torcal press image
7. Website, app and HMI together, showing the gap
8. Design system, three themes: light, dark and glass, each labelled with its job
9. Car screen, glass: Jake's home
10. App screen in glass and in light, plus a small flat dark Reduce Transparency example. Note: Jai asked for his reference screens to be redesigned, so these should visibly be those screens rebuilt in the system.
11. Website and configurator: slices in light, dark and glass, desktop and mobile, plus the old flat green slice for comparison
12. Curation Engine across car, app and web: the HMI mode screens, the app showing Refresh with Curation preconditioning on, and a web Curation slice that changes colour with the mode
13. Design system: a site screenshot (it's a live demo slide)
14. Home screen **template or wireframe** first: two zones, with the hero above the crease and the widget zone below. Then the populated home.
15. **Head unit plus Kombi together in the car mockup.** Jai supplied a Kombi, so include one.
16. Climate: the car climate bar expanded (it's status only, because the controls are physical) next to the app climate and Curation screen
17. Car render home with the ring controls (doors, frunk, boot, lowering for loading, sunroof, charge port) plus the charging screen
18. **Controls customisation screen**: choosing which controls sit around the car
19. Rest states: the car render in the mode's light, a clock and a photo, or the time only
20. Full views for media, CarPlay and nav, with CarPlay added to the top tabs
21. App next to web
22. App and car side by side: a drive mode change, and a destination or song sent from the app landing in the car. This is a demo or an animation, so give it start and end frames.
23. Climate: two frames, bar closed and then open, car and app
24. Doors and sunroof: the same 3D car screen in both, two frames
25. Detox mode in the car next to the app splash screen, using the same Bentley B
26. Set the car up from the app: widget editing on the phone, then the result in the car
27. Calendar: the appointment in the app, then the destination at the front of the car home
28. Ask Bentley (an assistant that plans the route and charging) and Curation preconditioning, app and car
29. Apps screen, car and app, organised by category like the Porsche App Centre: music, video, gaming, smart home
30. Synergies: Porsche Cayenne Electric and Li Auto references from the benchmarks
31. Renders: car render views (doors, air, tyre pressure, charge)
32. Overview of everything as tiled screens

**Part 2**

33. Part 2 opener: inspired by Bentley's Extraordinary Materials page
34. Glass: car and app, including the Ask Bentley orb
35. Metal & Stone: car and app
36. Wood & Copper: car and app
37. Flat: car and app
38. Mood boards, one frame per direction (four)
39. All directions together
40. Flat designs
41. More glass designs
42. Bentley glass vs iOS glass on app screens
43. Capture process: Torcal and Cumbria Crystal (public Bentley imagery), partners, the captures
44. Making it real: a simple diagram of the forum (brand, HMI, engineering, digital, retail, material experts, the dealership) and delivery (validated before launches and marketing, OTA landing with the matching app release, the car on a version for a model cycle). Opus builds this.
45. Critical analysis and AI. Text-led, plus the list of AI stand-ins.
46. Thank you

---

## 7. Phase E: shape the deck (Opus, as a draft for Fable's final pass)

Don't do the final visual polish; that's saved for one Fable pass. Do:

- **Export 3x PNGs** of every DECK SCREENS slide frame to `deck/assets/`, named by slide number. If the repo is public, check that no licensed font file or logo source goes in. Rendered screens are fine.
- **`deck/slide-map.md`:** slide number, script cue, assets, caption (including "AI-generated stand-in" where needed), and a layout note.
- **Draft the diagrams as clean SVGs:** process (slide 4), three themes (slide 8), home template (slide 14) and making it real (slide 44).
- **Update the HTML deck skeleton** (`web/src/` or `deck/`, wherever it lives) so its slide order and speaker notes match the clean script. Placeholders are fine.
- **Write the Fable deck prompt** at the bottom of `deck/slide-map.md`. It must carry Jake's deck rules word for word:
  - "more slides to toggle through designs is ok better than trying to squeeze them in and make them too small"
  - "good to show them insitu on the car mockup not just as squares"
  - show the wireframe first, then the design
  - an overview tile at the end
  - use the Bentley Light font more
  - no clipping
  - 3x PNGs
  - better diagrams
  - animations as two-frame crossfades

---

## 8. Phase F: prototypes, animations and demo prep (only after A to E)

1. **Animations.** For each pair in slides 22 to 27, make sure the start and end frames exist, so the deck can crossfade them. Real animation only if time is left, in this order: app to car interaction, then climate expand.
2. **Prototype (optional, ranked last).** App and car side by side in the browser, built from the design system code: change mode, send a destination. Only if A to E are done.
3. **Demo route.** Write `claude-context/DEMO-ROUTE.md`: a 90-second walk of the design system site (offline `site/dist/index.html`), then Figma, with the exact pages and order.

---

## 9. Facts: use these, don't invent others

**Verified:**
- The Torcal is Bentley's first EV, revealed 23 Sept 2026.
- It's on the VW Group PPE (Premium Platform Electric), shared with the Porsche Cayenne Electric.
- Curation Engine modes are Bentley, Comfort, Sport and Refresh. Refresh means more fresh air and brighter light.
- Cumbria Crystal's hand-cut crystal was filmed for the Torcal's display graphics.
- No front passenger screen.
- Physical controls sit below the screen: climate, volume and a rotary dial.
- The Porsche App Centre offers app categories (music, entertainment, video, gaming, smart home), and availability varies by market.

**Unverified, so label as PROPOSAL or leave out:**
- that the Torcal runs Android Automotive OS (assumed)
- OTA on the Torcal (say "assuming")
- seat sensors and wellbeing data
- whether the air vents are software-controlled
- a Bentley capture room (say "a capture room")
- specific Chinese group apps (use categories only)

---

## 10. Output and stopping point

Push these files:
- `claude-context/FIGMA-AUDIT.md`
- `claude-context/SCREEN-GAP-REPORT.md` (with the Fable screen prompt at the bottom)
- `docs/brand-book-rules.md`
- `docs/brand-book-audit.md`
- `deck/slide-map.md` (with the Fable deck prompt at the bottom)
- `claude-context/DEMO-ROUTE.md`
- an updated `CLAUDE.md`

Then reply to Jake with a short summary:
- component counts before and after
- what moved in Figma
- the design system changes made
- the number of slides HAVE / NEEDS FIXING / MISSING
- what's left for Fable, and its estimated size
- anything you couldn't do, and why

**Do not start Fable.** Jake reviews first.

---

## 11. Addendum (15 Dec, 18:05): surface shortlist, do this before Phase B

Jake has narrowed the Part 2 card surfaces to the ones he likes on board **979-15956** (NEW DESIGNS). He also added one more glass option, which shows the direction glass should lean.

- **Ignore the labels under the options.** Jake has tweaked them since. Describe each one from its actual properties (fill, blur, stroke, tint), and relabel it as "Glass A, B, C", "Wood A…" and so on.
- **B0, surface options in situ (do it first).** For each direction, place every shortlisted surface on the **same two screens**: a duplicate of Jake's glass car home (1668 × 1592) and the app home (402 wide). Use only the matching `*_BACKGROUND_*` plate for each direction.
  - Lay them out side by side, one row per direction, on ALL DESIGNS (Part 2 rows).
  - Change only the card surface. Keep the layout, widgets and content identical, so the comparison is fair.
  - Check AA on each one.
  - Then **stop and ask Jake to pick one per direction.**
  - Don't apply a final style before he picks.
- **After he picks:** apply the chosen surface to that direction's car and app screens (slides 34 to 37), and add it to the design system as a PROPOSAL material.
- **The exploration is a deck slide:** "Surface options in situ" sits after "All directions together" in the script. Keep the B0 rows tidy enough to export at 3x.
- **Metal vs Metal & Stone:** the surfaces are metal only, and there's no stone yet. Flag it in the report. Jake will decide whether to add a stone option or rename the direction to "Metal" in the script and the deck.
- **The 16 first-pass frames** from "Car and app screens" (Groups 1 to 3) were lost in a failed move. They're recoverable from Figma version history. Don't try to rebuild them. Jake will restore them himself if he wants them.
