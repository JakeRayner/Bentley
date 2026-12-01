# Bentley assessment: state of play, Tue 1 Dec 2026 (late evening)

## The job
- Bentley Senior UX Designer assessment. Deck (8 slides max, 15 min + about 10 min Q&A) due Thu 3 Dec at night, hard limit Fri 4 Dec 5pm. Assessment Mon 7 Dec, 11:00, Crewe. Competency interview follows, so STAR answers are needed at the weekend.
- Brief, Task 1: a global design system plus an in-car home screen, an app landing page and a web page. Task 2: an unconstrained app concept. Also: workflow across teams and sign-off, critical analysis, AI use disclosed, what I would improve with more time.
- In-car specifics from the brief: Curation Engine (lighting and UI colour moods), climate status on the home screen, customisation with its risks discussed, VW Group shared apps, centre display 1668 x 1592.
- Work lives in Figma file BY-26 and the public GitHub repo JakeRayner/Bentley (keep it public; keep the recruiter's email out of it).

## The story I want to tell (three stages)
1. As it is today: the production HMI (glass), live site, current app and configurator, captured and rebuilt as a working design system.
2. Brand design system (Task 1): foundations and components built strictly on the brand book, light and dark, with web, app, in-car and configurator screens designed from it.
3. Future direction (Task 2 and beyond): Glass, taking the best of both.
I am deliberately going beyond the brief (several app and in-car screens, not one), but one hero screen per task must lead and the rest is labelled as further exploration.

## What exists in Figma now
- Page "Brand design system": Cover, Colour, Typography, Layout, Icons and telltales, Device frames, Logos, Imagery, Controls (light and dark), Inputs (light and dark), App components (light and dark), Web components (light and dark), Configurator components (light and dark), plus a reference board of the live configurator parts.
- Page "HMI design system": the same boards mirrored in the dark in-car theme, plus HMI-only boards (drive modes and materials, head unit and Kombi templates, in-car components, Kombi cluster, page templates and alerts, Detox dials).
- Page "Screens, HMI design system": a grid of four head unit screens (Settings split view, Home, Mode switch, Car menu with ride height) and four cluster screens (Welcome, Resting, Single dial, Two-dial with map), each in six dark drive modes and four light ones. App, web and configurator rows sit below, to be reviewed next.
- Page "Screens, Brand design system": the four core head unit screens rebuilt flat from brand components (light and dark), a flat Kombi, and app, web and configurator screens. The per-mode grid has not been built for the brand theme yet.
- Pages "Review, app designs" (186 screens) and "Review, in-car designs" (67 screens): every Bentley concept that used to sit beside a competitor screenshot. "Benchmarks, app" and "Benchmarks, car" now hold only the competitor references.
- Older pages still to prune: Screens, Configurator 2027, Concepts, Concepts from benchmarking, Future direction (Glass).

## Decisions and rules I have set (the things to remember)
Brand book (brand.bentley.co.uk), which the brand system must obey:
- Four primary colours only, exact codes: Bentley Green #183319, Heritage White #DCD8C0, White #FFFFFF, Black #040404. The digital palette is behind a login, so my extension is a proposal.
- Bentley typeface, Light and Regular most used. Uppercase only for navigation, buttons and retailer names. Headlines sentence case, tracking -15, no widows.
- Bentley Wings always with the BENTLEY wordmark, minimum 80 px, clear space 20%, brand colour backgrounds only, the central B always white. The B alone is for the car badge and digital applications. App icon is the B on Bentley Green only.
- Photography: candid, people at ease, natural light, 28 to 75 mm, invisible grade. No AI-generated imagery at all. The Imagery board uses real Bentley Media press photos.
- Tone: explorer archetype, plain and confident. Avoid "luxury", "peerless" and similar superlatives. Numbers to ten in words.
Design system craft rules:
- One master per component, placed once; documentation boards show the masters, not copies. A change to a master must show everywhere.
- Light and dark versions of everything; nothing white on white or black on black.
- Every icon is one shape, 1 pt line, and always the same colour as its label. Telltales are 2 pt with fixed regulated colours.
- Every colour is linked to a variable. The palette is Core (white, black, green, heritage, greys), Modes, Status and telltales. The automatic theme variables stay hidden.
- No explanatory paragraphs on boards, except the rule lists I asked for (logos, imagery, telltales).
HMI look:
- Six drive modes, one colour each: Bentley (white on black), Comfort (bright orange #EE4903 to #FF8700), Sport (blue), Refresh (green), Dirt and Trail (bright orange #F58A1F), Snow and Grass (silver and pale emerald). Curated Experience is an on/off modifier, not a colour.
- Dark theme is glass on black with very soft, diffused light streaks (blur 140 everywhere). Selected rows glow softly, as in the production photos.
- Light theme is white paper with soft shadows (a light neumorphism), not glass: no streaks, no vignette, only a hint of the mode colour.
- Mode selector: the selected mode sits in the centre with a glassy white ring and the others rotate around it; the Bentley B never has a circle.
- No glow or floor shadow around car renders.
- Nothing straddles the crease in the head unit screen; the home screen shows climate status because the controls are physical.
My position on AI for the deck: AI was used for asset creation, batch work, automation and pace, not for creativity or ideation. "Asset creation is a necessary but insufficient condition for hit creation" (source to verify before quoting).
Ideas banked: set the Curation mode from the app before getting in; watch-linked dial faces, where buying the real watch is the only way to unlock its dial in the car.

## Known gaps
- Figma allows ten theme modes, so light Dirt and Trail and light Snow and Grass cannot exist alongside the others.
- The light cluster screens and the light Mode screen still carry dark artwork and are not right yet.
- The brand theme has no per-mode screen grid yet, and the brand controls have no proper in-car size (they are scaled up).
- The extra watch dials are parked.
- About 250 concept screens need cutting down to roughly nine heroes plus up to six extras.
- Not started: the deck, the prototype, the videos, the guerrilla test (five people, one change logged), STAR answers.

## Plan from here
- Wed 2 Dec: sign off the in-car screens, then app and web; pick the hero screens; deck draft (8 slides); prototype and videos of the Task 2 hero; guerrilla test in the evening.
- Thu 3 Dec: rewrite the deck in my own words, rehearse to 15 minutes twice, send it that night.
- Fri 4 Dec: buffer until 5pm. Weekend: STAR answers. Mon 7 Dec 11:00: assessment.

## Useful to discuss at a high level
- Which single hero leads each task, and how much "beyond the brief" to show without looking unfocused.
- How to tell the three-stage story in 8 slides and 15 minutes.
- How to present the brand book breaches I found in my own first pass, and fixed, as evidence of rigour.
- How to frame customisation risk: customise content (widgets, order), not brand (colour and type stay fixed apart from the Curation moods).
- How to explain workflow and sign-off across brand, HMI, engineering and VW Group shared apps.
