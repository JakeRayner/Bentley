# PROGRESS (Opus, 16 Dec night). Read this first after any context reset, then carry on from "Next".

## MUST DO BEFORE FINISHING AND SENDING
- REMIND JAKE: password-protect the deck so it is not public (it is on public GitHub Pages now). Recommend how, then do it on his say.

## Rules for every Figma step
Never move frames between pages. Clone to the target, verify, leave the original. Never detach. Delete nothing. Old masters page untouched.

## Done
- 1b check: SCRIPT-CLEAN.md has the same 47 slides in the same order as SCREEN-GAP-REPORT.md. No changes. "Flat" direction renamed "Solid (no material)".
- Surface options in situ: ALL DESIGNS board https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=988-5074 (Jake's original tile beside each option, outlines removed, rings use the card surface, outline versions set aside in their own row, Solid B white on white with dark icons).
- PART 2 SCREENS (16 Dec) page, provisional picks Glass G, Metal A, Wood A, Solid B. Each direction's cards and rings are bound to paint + effect styles "Part 2 / <Direction> / Card": changing the style swaps the pick everywhere.
  - Slides 34 to 37: Glass https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-14416 + https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-14759, Ask Bentley on glass https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-28411 + https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-28582; Metal https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-15640 + https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-15983; Wood https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-16144 + https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-16328; Solid https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-16917 + https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-17259.
  - Slide 38 mood boards (Jake's four, centred titles): https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-29258 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-29260 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-29262 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-29264.
  - Slide 39 all directions, slide 41 Solid designs https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-28875, slide 43 Bentley glass vs iOS glass https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-28969 + https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=993-29113.

- C (repo and site), commit b50e20e: theme roles Light / Glass / Dark (Dark = flat accessible, Reduce Transparency fallback, app follows the phone) across tokens, code, site, docs and CLAUDE.md (old lines marked "Superseded 16 Dec"); glass tokens matched to the widget library; widget library page; motion tokens (slow 560); Bentley glass vs iOS glass page; Part 2 materials as Proposal; docs/brand-book-rules.md and docs/brand-book-audit.md (11 fixes). check.py pass (0 contrast fails), ds-audit.py pass (0), site/dist offline (no http URLs).
  Open from C: in-car widget titles in Figma are still block capitals; tokens/build_tokens.py has #000000 in three Figma-bound places; the global skill copy in ~/.claude/skills could not be updated (permission).

- C (Figma web), commit c320b61: 14 web component sets on the Design System page (Hero, Section Intro, Today flat green, Feature Split, Banner, Model, Technical Detail, Curation Engine with Mode, Header, Footer, configurator Step Bar, Option Tiles, Summary Panel, Car View), Theme x Breakpoint, bound to Mode variables. Design System page components 1,645 to 1,755, sets 225 to 239. WEB SCREENS (16 Dec) 1000:11724: Torcal page Desktop 1000:11725 and Mobile 1000:12239, today with flat green 1000:12523, Curation four modes (Glass and Light), configurator paint step Light and Glass, Desktop and Mobile. Reviewed: good.

- D (new screens), commit 8ab4acd: NEW SCREENS (16 Dec) 993:17401, slides 10, 17 to 20, 22, 24 to 29, 31 (see PROGRESS-SCREENS.md). New widgets section 996:16138 (Charging, Charging stop, Ask Bentley, Wellbeing detail, Sunroof, Doors in Glass and Solid, plus car S/M versions). Reviewed 996:99059 and 996:99257: good.
- Sentence case on the widget library masters: 11 car widget titles and the hotspot master label switched from uppercase to sentence case (buttons keep capitals, as the Brand Book allows). Every instance updates.

- Web follow-ups (commit 44992df): six Bentley Media images (largest public size, 1562 to 3000 px; originals need a press login) set on the web component image layers; every web slice is full width with content in a padded "Container" (desktop 120 / 96, mobile 24 / 64); WEB SCREENS templates now 0-gap; new Web / Page template Desktop 1003:32805 and Mobile 1003:33101 on the Design System page. Reviewed: good.

- A and B (Figma audit and consolidation), commit 569e6df: FIGMA-AUDIT.md frame-level (129 rows). ALL DESIGNS: 47 slide sections (HAVE 36, MISSING 2: slides 2 and 44, DECK ONLY 8). DECK SCREENS: 47 "Deck NN" sections in mockups; mockup component "Deck / Car interior mockup" 999:16841. Page tidy done ("ARCHIVED, Car and app screens"). Components now 2,389 / 303 sets (was 2,247 / 289): +110 / +14 web sets, +19 new widgets, +1 mockup, +12 accidental copies of section 810:6078's local components (inside 998:59159 and hidden 1003:45333; unused, safe to delete).
- Fixes after review: quick control master labels to sentence case; stray Kombi inset hidden on Deck 15.

- E (deck): 47 slides in clean-script order, notes word for word, 15:00, black editorial style, Bentley Light, mockup-only screen slides, SVG diagrams 4 / 8 / 14 / 45, crossfades 22 to 27, wireframe-then-design on 14, AI stand-in captions, run sheet rebuilt, Bentley Media images on 1, 2, 33, 44, 47. Live: main-B50nXStH.js. Drop-in: web/public/deck/g/sNN.jpg shows full-bleed.

- Jake (late): the deck stays pure HTML; no whole-slide exports from DECK SCREENS (stopped, nothing pushed). Deck now gets individual 3x screen exports composed in HTML, with Jake's in-car mockup 995:72077 (cabin photo 995:72078, head unit box 832, 336, 332 x 317): in situ first, then the screen large. In progress (deck agent).

- Deck live with real screens (main-DWmDskgR.js): per-screen 3x exports in web/public/deck/screens/, Jake's cabin mockup on car slides (in situ, then large), all 47 slides render (local check, no errors). Still without a screen: 2 (old app), 30 (benchmark picks), 44 (capture photos).
- FABLE-TASKS-FINAL.md written (polish only, Part 2 and NEW SCREENS pages).

- Live design system updated (main-DGiMEliI.js, commit 0ad6688): theme roles on the live site (in-car Light and Glass only, Dark = flat solid tile), widget library rebuilt from Figma (30 widgets, S/M/L, app and car sizes, three themes), glass tokens matched, Themes / Bentley glass and iOS glass / Brand Book audit pages, web slices Model / Technical detail / Curation + Page template, Part 2 removed from the design system. ds-audit 0, check.py pass. Deck intact after the republish (checked slide 17 live).

- Two modes (Jake, late): Light and Dark (= the glass), with Reduce transparency as an accessibility switch inside Dark. Deck Part 1 shows two modes (slide 8 "One system, two modes", slide 10 steps), live main-8ejee_wn.js.
- Figma design system (commit be42a7b): Mode collection Light / Dark (glass) / "Dark, reduce transparency" (fallback); Motion collection 1011:24208; Modes board 1013:33095; Widget library board 1014:33150 (128 instances); Screen parts board 1017:35366 (+9 components); descriptions on 391 DS components and 79 widget masters; EXAMPLES rebuilt from instances, section 1021:24664 (old ones kept in 1021:24663). Components on the DS page 1,755 to 1,764. Reviewed: good.
  Open: components still named "/ Glass" for Dark (rename is Jake's call); no Light car widgets; hotspot ring has no Light version.

- Figma: Dark examples on the ChatGPT glass plates (car a483..., phone 164d...): car home 1021:24666, Kombis 1021:24882 / 1022:38207, app home 1022:39248, Modes board Dark column 1013:33132, widget board Dark columns 1015:35173 / 1015:33836. Light and reduce transparency unchanged. Open: blurred light-streak ellipses still on top in those board columns; website Dark examples keep slice backgrounds.
- Live site (running): structure restored to pre-tonight nav (extra pages out), Light page background Heritage with white containers, all text on Heritage black, contrast sweep, Dark examples on the glass plates.

- Fable deck pass (Jake's spoken feedback + finalise brief): Title Case titles, captions on screen slides, AI labels removed from slide footers, auto animations removed (click steps only, no flicker), cabin mockup only on slides 9, 15, 17; slide 2 My Bentley app photo (jakerayner.com), slide 5 website + app, slide 6 Torcal press photo, slide 8 split Light / Dark, slide 10 Light / Dark / Reduce transparency with labels, slide 12 simplified, slide 13 light home + text links, slide 25 detox 77:305 + splash with the wings logo, Part 2 mood board before each direction, glass plate behind dark slides. PDF backup deck/bentley-deck-16-dec.pdf. Readiness review deck/readiness-review.html (live at /review/). Figma page ALL DESIGNS renamed KEY SCREENS and moved first. Components 2,672 / 333 sets.
- Not done: Figma rollback (version history is manual), three-theme Themes page (site follows the two-mode instruction), KEY SCREENS rebuild (renamed ALL DESIGNS instead), script cue edits.

## Doing (parallel agents, each writes its own progress file)
- Design system repo + site (section 5): design-system/, site/, docs/brand-book-rules.md, brand-book-audit.md. Agent A.
- Web components (Design System page, "Web" boards) + WEB SCREENS (16 Dec) page: PROGRESS-WEB.md.
- New car and app screens (slides 10, 17 to 29, 31) on NEW SCREENS (16 Dec): PROGRESS-SCREENS.md.
- Audit every frame, ALL DESIGNS rows 1 to 47, DECK SCREENS mockups, page tidy: PROGRESS-FIGMA.md.

## Next
1. When the agents finish: review screenshots of each new page, fix what's below the bar.
2. Deck (E): rebuild to 47 slides from SCRIPT-CLEAN.md with 3x exports from DECK SCREENS, SVG diagrams (4, 8, 14, 45), crossfades 22 to 27, AI stand-in captions, Light font, no clipping. Screenshot every slide.
3. F: demo route check, animation pairs, prototype only if time.
4. Finish: FABLE-TASKS-FINAL.md, counts, final reply.
