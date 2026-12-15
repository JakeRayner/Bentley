# Part 2 material directions and car + app screens: plan

> Executed inline (executing-plans), no subagents. Spec: Jake's brief and notes, 16 Dec (chat), mood boards Flat, Glass, Metal & Stone, Wood & Copper.

**Goal:** Figma pages "Part 2: material directions" and "Car and app screens" in BY-26, built from three master components with a Material property, ready for the 8am deck.

## Global constraints
- Car 1668 x 1592, app iOS 402 x 874. Bentley type (text styles In-Car/…, App/…), radius 0 (full only for rings), 4 px spacing, text black or white, DS icons at 1 px.
- Card anatomy: icon, label, one value, one line of context, one action.
- Plates: plain dark (or light) placeholder rectangle named "Plate: [material] [car/phone] [dark/light]", labelled "AI-generated stand-in for a captured surface". Flat has no plate.
- PROPOSAL label on anything not a confirmed Torcal feature (seat heart sensors, mood sensing, scent, learning habits, calendar push, remote music, Apple Health).
- Confirmed: four modes (Bentley, Comfort, Sport, Refresh); Refresh = more fresh air, brighter lighting; grounded in sensory neuroscience.
- Glass surfaces are left for Fable: layout and components only. List in claude-context/FABLE-TASKS.md.
- Add only in Figma. Never edit or delete the owner's nodes.

## Tasks
1. **Components** (Part 2 page, section "Components"): `P2 / Card` (Material x Mode x Size), `P2 / Ring Control` (Material x Mode x Size), `P2 / Climate Bar` (Material x Mode). Backgrounds are DS Surfaces instances (Card White / Black / Glass); Metal adds a knurled diamond edge; Wood adds a hairline copper edge. Text properties Label, Value, Context, Action; icon swap. Check: screenshot of the set.
2. **Group 1** (Car and app screens, Glass layout): car home controls state (rings next to Doors, Frunk, Boot, Squat, Sunroof, Charge port; minimise control; tabs at top; climate bar), car rest states x4 (widgets, clock + photo + charge, wallpaper, black with time), car charge (side view + Battery Slab 3D + charge cards), app charge, app home, app Curation preconditioning. Check: screenshot.
3. **Group 2:** Ask Bentley car + app (plan a trip and a charge to arrive on time), app widget editing (car home layout from the phone), calendar to car (app rule + car home with destination card at the front).
4. **Group 3:** app wellbeing (Apple Health, seat data, PROPOSAL), app music queued to the car.
5. **Directions** (Part 2 page): car + app home per direction (Flat light, Flat dark, Glass, Metal, Wood), then a comparison frame with the same app home in all four. Contrast ratios annotated.
6. **Docs:** FABLE-TASKS.md, STATUS.md (deck feedback, done, proposed not designed), session log, push.
