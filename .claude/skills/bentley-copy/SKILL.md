---
name: bentley-copy
description: Write interface and design-system copy (headers, labels, buttons, errors, empty states, component docs, in-car and app screens) in two layers. Layer 1 is plain, functional UX writing in the style of the Porsche Design System. Layer 2 adds Bentley tone of voice where it fits, without changing the information. Use for any screen, component or documentation text for the Bentley Digital design system or the Task 2 app.
---

# Bentley copy: two layers

Every piece of copy is written twice, in this order.

1. **Layer 1, Function.** What is it, what does it do, what happens next. Plain, short, unambiguous. Modelled on the Porsche Design System's documentation and microcopy. This layer must stand alone: if layer 2 were deleted, nothing would be lost.
2. **Layer 2, Voice.** The same information with Bentley's tone of voice, only where the moment allows it. Layer 2 may change feeling, never facts, never length by much, never the action.

Layer 1 always wins a conflict. Voice is added to a clear sentence. It never rescues an unclear one.

## Hard rules (project and brand book)

- British English (colour, optimise, personalise). No em dashes anywhere. Use a full stop, comma or colon.
- Never write "luxury", "peerless", or similar clichés. The brand book names these as things to avoid, even though its own vision statement uses the word.
- "Extraordinary" is the brand promise. Use it sparingly, never as an endline or sign-off, never replace it with a synonym, and never put it in an error, a label or a status.
- No exclamation marks. The brand book says "Don't sound over-excited."
- Sentence case for headings and body. Uppercase only for navigation, buttons and retailer names (set by style, not typed in capitals: write "Start navigation", let the token uppercase it).
- Numbers: words up to and including ten, figures from 11. Use "No." not "#". Units as the brand book lists them: mph, km/h, kWh, kW, Nm, mm, in. "0 to 60 mph in 3.8 seconds" in body copy, "0 - 60 mph" only in lists of figures.
- Dates in full: "7 December 2026". Times as 24 hour in the car, 12 or 24 hour in the app to match the device.
- Write "Bentley" or "Bentley Motors". Do not shorten, pluralise or possessivise it in UI.
- Do not invent product facts, specifications, features or dates. If a fact is not in the brief, the repo or a cited public source, mark it `[TBC]`.
- Copy that describes imagery must not imply AI-generated content. Never write placeholder copy that claims a photo or film is something it is not.

## Step 1: set the register before writing

| Moment | Layer 1 | Layer 2 |
|---|---|---|
| Safety, warnings, telltales, driving state, failures, permissions, payments, legal | Full | **None.** Function only. |
| Forms, validation, settings, toggles, navigation, tables, filters | Full | **None** to a touch. Labels stay neutral. |
| Confirmations, empty states, loading, first run, onboarding | Full | **Light.** One short human line. |
| Curation mode descriptions, welcome, journey and trip summaries, owner stories, hero sections | Full | **Full.** Explorer voice, still short. |
| Mulliner commissions and bespoke content | Full | **Dial back the playfulness.** Let the craft speak. |

In the car, the driver reads this in a glance. Cap in-car lines at roughly six words for a label or status and one short sentence for a message. Never add voice to anything the driver must act on while moving.

## Layer 1: Function (Porsche-style)

Learned from the Porsche Design System's public docs (designsystem.porsche.com). Take the structure, not the wording.

**Naming**
- Page, board and component titles are bare nouns: "Button", "Input text", "Inline notification", "Climate", "Charging". No verbs, no marketing in titles. Sentence case for Bentley (Porsche uses Title Case: do not copy that).
- Section names are short nouns: "Usage", "When to use", "Anatomy", "States", "Accessibility", "Related components".
- A component description is one sentence, present tense, third person: "A button starts an action, such as saving a setting or confirming a booking."

**Do and don't lists** (component usage docs)
- Fixed "Do" and "Don't" headings. Each item is one imperative sentence with a reason when it helps: "Use one primary button per view, so the main action is clear." "Don't use a button to navigate to another page. Use a link."
- No rule without a reason that a designer or developer could repeat.

**Labels and actions**
- Buttons: verb first, one or two words, says the outcome. "Save", "Start route", "Book a visit". Never "OK", "Submit", "Click here", "Yes/No" on their own.
- Pair destructive confirmations with named actions: "Delete route" and "Keep route", not "Yes" and "No".
- Field labels: one to two words, always visible. Placeholder never replaces a label. Use a helper line for format: "Use the format 07123 456789".
- Mark the exception, not the rule: write "(optional)" on optional fields and not asterisks, unless every field but one is optional.
- Toggles and settings name the thing, not the verb: "Digital detox", "Heated seats". State is shown by the control and read by the screen reader as "on" or "off".
- Icon-only controls always get an accessible name: "Close", "Climate", "Volume".

**Errors and validation** (Porsche's pattern, in order)
1. Say what happened, in plain words. No codes in the visible message.
2. Say how to fix it.
3. Optional, only if the moment allows: one human touch.
- Show it next to the field. Never rely on colour alone. Remove it once corrected.
- Example: "Enter your 16 digit card number. It looks like a few digits are missing."
- Server or system failure: say what is not working, what the user can do, and whether their work is saved. "We can't load your routes. Your saved routes are safe. Try again in a moment."

**Notifications and status**
- Heading is the event, in under six words. Description is one sentence with the next step.
- Use the same verb for the same action everywhere (Save, not Save here and Store there). Keep a glossary and extend it.
- Loading: say what is loading, only if it takes more than a second. "Loading your routes".
- Empty states: say what belongs here and how to add it. "No saved routes yet. Plan a route to see it here."

**Accessibility text**
- Text must work at 200% size, without colour, and read well aloud.
- Link and button text makes sense out of context.
- Plain reading age. No jargon, no abbreviations unless they are on the dashboard (kWh, mph) or the brand book's list.

## Layer 2: Voice (Bentley)

Source: Brand Book, Tone of Voice, Brand Personality and Brand Core pages (brand.bentley.co.uk, public).

**Character.** The Explorer: real, down to earth, straight talking, proud of the achievement but never arrogant. Simple, confident, authentic. A good storyteller who has been to places many haven't and doesn't shout about it.

**The four values as writing instructions**
| Value | In writing | Avoid |
|---|---|---|
| Exhilarating | Capture energy in the facts. Let the reader's imagination do the rest. | Sounding over-excited. |
| Effortless | Easy, human, conversational. Write as if to one person. "If you wouldn't say it, don't write it." | Formal, corporate, marketing-speak. |
| Excellence | Every sentence crafted and edited. Less is more. | Waffle. Anything that adds nothing. |
| Elegance | Relaxed ease. One well-chosen adjective beats a string of them. | Bragging, shouting, adjective stacks. |

**The principles, applied to UI.** Be honest. Let your copy smile (a flicker of warmth, not a joke). Create dialogue (address the person, invite the next step). Drive the action. Make it personal. Write for explorers. Avoid stereotypes. Tell extraordinary stories (only in story slots, see the table above).

**Rules for adding voice to a layer 1 line**
1. Keep every fact, number, state and action from layer 1. Voice adds feeling, it never adds or removes information.
2. Same length or one short clause longer. If voice makes it twice as long, cut it.
3. At most one flavoured phrase per screen region. Restraint is the voice.
4. Prefer sensory, specific words (light, quiet, warmth, journey, discover, calm) over abstract praise. Never "amazing", "stunning", "perfect", "unrivalled" as filler.
5. Warmth comes from the person (you, your, we), not from adjectives.
6. Where the brand book says "don't overload with information upfront", reveal in layers: headline first, detail on request.
7. Never make a functional moment feel like an advert. The brand book's "avoid purely functional" applies to touchpoints that can carry story, not to a warning or a form error.

**Quick transformation recipe**
1. Write the layer 1 line.
2. Ask: is this a story or discovery moment? If no, stop.
3. Replace the most generic word with one precise, sensory one.
4. Add at most one short human clause, in second person.
5. Re-read aloud. Delete anything you wouldn't say.
6. Check the fact list is unchanged.

## Worked examples (illustrative, mark as proposals)

Format: Layer 1 (Function) then Layer 2 (Voice). Information identical.

| Component | Layer 1 | Layer 2 | Note |
|---|---|---|---|
| Page title | Charging | Charging | No voice on a title. |
| Primary button | Start route | Start route | Buttons stay functional. |
| Empty state | No saved routes yet. Plan a route to see it here. | No saved routes yet. Plan your first journey and it will be here. | One warm clause, same action. |
| Loading | Loading your routes | Loading your routes | Under a second, no voice. |
| Success | Route saved | Route saved. Ready when you are. | Light voice, state first. |
| Field error | Enter a valid postcode. It should look like CW1 3PL. | Enter a valid postcode. It should look like CW1 3PL. | No voice in errors. |
| System failure | We can't load your routes. Your saved routes are safe. Try again in a moment. | Same. | No voice in failures. |
| Toggle | Digital detox | Digital detox | Name stays. Description may carry voice. |
| Toggle description | Hides notifications and non-essential screens. | Quiet the screens and keep the road in view. | Check it is true for the feature before shipping. `[TBC]` what Detox hides. |
| Curation mode, Bentley | Default lighting and display. | The default. Light as Bentley intended it. | Mode names are fixed: Bentley, Comfort, Sport, Refresh. |
| Curation mode, Comfort | Softer light. Includes a digital detox option. | Softer light, and the option to switch off from the digital world. | Facts from the public Torcal Curation page. |
| Curation mode, Sport | `[TBC]` | `[TBC]` | Do not invent what Sport changes until verified. |
| Curation mode, Refresh | More fresh air and brighter light. | More fresh air, brighter light. A clear head for the road ahead. | Torcal only. |
| Welcome (app, daytime) | Welcome back. Your car is charged to 80%. | Welcome back. Your car is charged to 80% and ready. | State kept, one word of warmth. |
| Service reminder | Service due on 12 January. Book a visit. | Your service is due on 12 January. Book a visit and we will have your car ready. | Reflects the brand's "anticipate needs" principle. Confirm the promise is real before shipping. |

## Surfaces

- **In-car (Torcal head unit, Kombi):** shortest copy in the system. Layer 2 only in Curation, welcome and trip summaries, and only when the car is parked or on a non-critical screen. Telltale and warning text: layer 1 only, using the ISO 2575 names and the warning wording that regulation and homologation require. Verify with UN R121 before writing any telltale label.
- **App (Task 2, unconstrained direction):** richer voice allowed in hero, journey and owner content. Same functional rules in forms and settings.
- **Web:** headlines may carry voice. Navigation, forms and legal stay functional. Navigation labels are uppercase by style only.
- **Design-system docs (the Bentley Digital site, Figma boards, slides):** layer 1 only for the system's own descriptions, titles and rules, with a short voice-led intro per page at most. Docs explain, they do not sell.

## Output format

When asked for copy, return a table or list with:
1. **Context** (component, state, surface, register from Step 1)
2. **Layer 1**
3. **Layer 2** (or "none, functional moment")
4. **Why** (one line: which rule drove the choice)
5. Open facts marked `[TBC]`

Offer one alternative only if the choice is genuinely close. Give a recommendation, not a survey.

## Self-check before returning

- [ ] Layer 1 reads fine on its own.
- [ ] Layer 2 changes feeling only: same facts, same action.
- [ ] No em dashes, no exclamation marks, British spelling.
- [ ] No "luxury", "peerless", filler superlatives, or synonyms standing in for "Extraordinary".
- [ ] No invented facts. `[TBC]` marks everything unverified.
- [ ] Numbers, units and dates follow the brand book style.
- [ ] Button labels start with a verb and say the outcome.
- [ ] Errors say what happened and how to fix it.
- [ ] Safety, warnings and telltales have no voice.
- [ ] Reads aloud like something a person would actually say.

## Sources

- Bentley Brand Book (public area): Tone of Voice, Brand Personality and Experience Principles, Brand Core and Values, Bentley Name, Numbers and Measures. Captured locally in `reference/bentley-brand-book.pdf` (reference only, do not redistribute).
- Porsche Design System v3 docs (designsystem.porsche.com): Forms guidelines, Button, Input text, Modal, Notifications, Accessibility. Used for structure and patterns only. Its own pages are inconsistent on casing and placeholder use, so this skill makes the choices explicitly.
- Bentley Torcal Curation page (bentleymotors.com/en/bentley-culture/torcal/curation.html) for mode names and descriptions.
- Project rules: `CLAUDE.md`, `docs/brand-book-notes.md`.
