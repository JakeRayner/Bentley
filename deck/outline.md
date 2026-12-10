# Deck outline: 8 slides, 15 minutes, Teams, Wed 16 Dec

Three beats: the gap today, one system with four materials, where it goes next.
One point per slide. The headline is the point. Notes are prompts, not a script.

The browser deck is at `#/deck` on the site and follows this outline. Slide images are in `deck/images/slide-01.png` to `slide-08.png`. The run sheet is in `DEMO.md`.

Opening line: "When I was here in 2019, the playbook and the in-car UI were always pulling in different directions. This is how I'd close that gap."

| # | Time | Beat | Headline (the one point) | On the slide | Live |
|---|---|---|---|---|---|
| 1 | 1:00 | Open | Closing the gap | The opening line, the three beats | |
| 2 | 2:00 | 1 | Two visual languages that do not talk to each other | Web, app and in-car side by side, with what differs | |
| 3 | 2:00 | 2 | One system, four materials | The three-step fix and the 2 by 2: Current row is Task 1, Next row is Task 2 | Materials page, 45 s |
| 4 | 2:30 | 2 | In the car: a live home on dark glass | Task 1 hero, drive mode re-theme, the brand book forced into the car | In-car demo, 1:15 |
| 5 | 1:30 | 2 | On phone and web: the brand book, with a dark mode | App landing light and dark, web page | |
| 6 | 2:15 | 3 | Three ways to bring the car's material to the app | Options 1, 2 and 3 with outdoor contrast, 3 marked as the pick | App demo, 1:15 |
| 7 | 1:45 | 3 | Cut, not frosted | Glass capture in four steps, two tunings, the thesis | |
| 8 | 2:00 | Close | How it ships, and what I would improve | Sign-off, customisation, AI, more time | |

Total: 15:00, with 3:15 of live demo inside it.

## Speaker notes

### 1. Closing the gap (1:00)
- Say the opening line. It is the whole talk in one sentence.
- The brief: a global system, three screens, one free concept.
- Three beats: the gap, one system with four materials, where it goes next.
- One hero per task. The rest is further exploration.

### 2. Two visual languages that do not talk to each other (2:00)
- Web and app follow the brand book. The app only loosely, and there is no dark mode.
- The car is a different language: dark glass, no Bentley Green.
- Forcing the brand book into the cabin looks wrong. That is why I built a separate in-car system.
- These are my Figma rebuilds of the live site, the app and the production display.

### 3. One system, four materials (2:00)
- The system is not light or dark. Tokens, type, spacing, icons, grid and behaviour are the same everywhere.
- On top sits one switch, the material: flat, glass, embossed, crystal. Components never change structure.
- Current row is Task 1: flat paper for web and app, black and glass for the car and app dark mode.
- Next row is Task 2: flat becomes embossed, frosted glass becomes cut crystal.
- Dark text is Heritage White, not pure white, and Bentley Green stays the accent, so dark is never a plain inversion.
- The car only ever ships dark. Web and app use both.
- Live, 45 s: the Materials page, then the app prototype with L.

### 4. In the car: a live home on dark glass (2:30)
- Range, cabin, next destination and route above the crease. Touch below it.
- Brand book type, colour and tone, on the car's own material.
- Climate is status only, because the controls are physical.
- Demo, 1:15: S for the mode switch, M to change mode, L for light. Colour changes, structure does not.

### 5. On phone and web: the brand book, with a dark mode (1:30)
- App: the car, lock state, range and cabin in one view.
- The dark mode is black and white, on the same tokens. The brand book does not have one yet.
- Web: photography, story and specification from the same components.
- Platform conventions are kept on iOS and Android.

### 6. Three ways to bring the car's material to the app (2:15)
- 30 seconds on the options, then the demo.
- 1, Liquid Glass: native and cheap, but generic, and iOS only. Android stays flat, so Android owners get a different Bentley.
- 2, the car's glass copied across: consistent, but tuned for a dark cabin, so it goes muddy outdoors.
- 3, the pick: the same crystal, tuned for small screens. Same on iOS and Android.
- Key line: "A Bentley-owned material works the same on iOS and Android. Platform glass doesn't."
- Demo, 1:15: press 1, 2, 3, then L, then set a departure.

### 7. Cut, not frosted (1:45)
- Everyone has frosted glass. Bentley already has hand-cut crystal.
- I photograph real crystal myself: facets, a highlight map, a refraction map. Nothing generated.
- Text sits on a solid plate, so it passes AA in light mode outdoors, the hardest case.
- Land the thesis: this is the brand book learning from the car.

### 8. How it ships, and what I would improve (2:00)
- Sign-off: Brand Communications for the brand layer, the UX/UI Forum then vehicle validation for the car, the platform lead for engineering.
- Volkswagen Group shared apps take our tokens and frame, and keep their flows.
- Customisation: content yes, brand no. Risks are distraction, inconsistency and dilution.
- AI: assets, batch work and pace. Not ideation.
- With more time: a driving simulator, contrast measured on devices outdoors, light themes for the last two drive modes.

## Still needed from you
- Crystal photographs for slide 7 and the Glass surfaces (see `web/public/assets/glass-capture/README.md`: drop in `facet.jpg`, `edge.jpg`, `caustic.jpg`).
- Check every claim on slide 2 against what you know of the live site and app. They are read from my rebuilds.
- The contrast figures on slide 6 are calculated, not measured on a phone. Say so if asked.
