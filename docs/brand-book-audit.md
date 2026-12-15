# Design system audit against the Brand Book (15 to 16 Dec 2026)

Rules: `docs/brand-book-rules.md` (rule numbers below). Scope: everything in the design system in this repository: `design-system/` (rules, README, platforms, `tokens.json`, generated code), `scripts/gen_tokens.py` (the token source), `tokens/` (the Figma variable export), the offline docs site `site/`, and the live design system site in `web/src` (jakerayner.github.io/Bentley), except the deck files (`Deck.jsx`, `deck.css`, `deck-script.js`, `Presenter.jsx`). The Figma file is outside this audit and is listed under "Open" where it carries a known breach.

Method: read every rule against the token source and site copy; `grep` for banned words, uppercase strings, middle dots, em dashes and `#000000`; `python3 scripts/check.py design-system/tokens.json` for contrast; `python3 scripts/ds-audit.py` for radius and spacing.

**Result: every rule passes in the design system. 11 breaches were found and fixed in this pass (marked Fixed). Four items outside the repo's design system remain open (Figma and the deck).**

## Colour

| Rule | Result | Evidence |
|---|---|---|
| C1 Four primary colours at their exact codes | Pass | `scripts/gen_tokens.py` lines 8 to 11 (`brand-green` #183319, `brand-heritage` #dcd8c0, `brand-white`, `brand-black` #040404); `tokens/build_tokens.py` `Core/*` |
| C2 Exact codes, never sampled | Pass | Brand tokens are typed in, labelled [Brand book]. Mood colours sampled from press imagery are mood accents, labelled [Jake] or [Validated], never brand colours |
| C3 Black is #040404, never #000000 | **Fixed** | `elevation-2` shadow used `rgba(0,0,0,0.6)`: now `rgba(4,4,4,0.6)` (`scripts/gen_tokens.py`). Site iOS comparison shadow `rgba(0,0,0,.25)` now `rgba(4,4,4,.25)` (`site/src/styles.css`). Remaining #000000 is only the usage text "Use instead of #000000" |
| C4 Extensions labelled [Proposal] | Pass | Every colour token usage starts with [Brand book], [Proposal], [Jake] or [Validated] (`design-system/tokens.json`); new surface and material tokens are labelled |
| C5 Light = green and Heritage White on white | Pass | `daylight` theme: canvas `brand-white`, `action-primary` `brand-green` (`scripts/gen_tokens.py`, `sem("action-primary", …)`); `themeRoles.light` in `tokens.json` |

## Typeface and weights

| Rule | Result | Evidence |
|---|---|---|
| T1 Bentley typeface | Pass | `tokens.json` `type.families.brand` = "Bentley", Arial; `site/src/styles.css` `--font` |
| T2 Light and Regular | Pass | Every type style is 300 or 400 (`scripts/gen_tokens.py`, `type.groups`) |
| T3 Arial the only fallback | Pass | `"Bentley", Arial, sans-serif` in tokens and site |
| T4 Sentence-case headlines, tracking -15 | **Fixed** | All headline tokens were -0.015em, but the site CSS used -.01 to -.04em on page titles, the hero, board titles and web display (`site/src/styles.css`, `site/build.mjs`): all set to -.015em |
| T5 Type black or white; grey only for function | Pass | `text-primary` is White or Black; `text-secondary` and `text-tertiary` are the functional greys the Brand Book allows (usage notes in `tokens.json`). Stricter design system rule (never grey for labels) applies to new pages, which use `text-primary` |
| T6 No outlined, underlaid or vertical type | Pass | No `-webkit-text-stroke`, text underlays or `writing-mode` in `site/src/` |
| T7 Font licence: official Bentley communication | Pass for the design system | The design system adds no font files: `site/build.mjs` loads them only if present locally (`HAS_BRAND`) and the online build falls back to Arial. The deck (`web/public/fonts`, `web/src/fonts`) carries its own copies for the presentation to Bentley, as the README states; outside this audit |

## Uppercase

| Rule | Result | Evidence |
|---|---|---|
| U1 Uppercase only for navigation, buttons, retailer names | **Fixed** | Sentence case now on: site source tags (`.src`), table headers (`th`), stage labels (`.stage__label`), swatch pills (`.bigsw .pill`), version tag (`.top__ver`), photo-slot note (`.bd-web__slot`) in `site/src/styles.css`; web kickers TORCAL, THE STORY, CURATION ENGINE and key-figure labels, and the climate chip AUTO (`site/src/lib.js`); board kickers FOUNDATIONS, ASSETS, COMPONENTS, IN-CAR, SCREENS, the BRAND BOOK pill and cover meta (`site/build.mjs`). Remaining uppercase is navigation (sidebar group titles, breadcrumb, page tabs, pager, web header and footer links) and buttons |
| U2 Label styles for buttons and navigation only | **Fixed** | `car-label` sample was AUTO for "buttons and status chips": now START ROUTE, "buttons and navigation only"; `app-label` no longer covers the tab bar (`scripts/gen_tokens.py`). Board 03 lead said "uppercase for navigation, buttons and labels": now "retailer names" (`site/build.mjs`) |
| Widget labels in sentence case | Pass | Widget library page and `L.WIDGETS` (`site/src/lib.js`): every label sentence case ("Range and charge") |

## Logo

| Rule | Result | Evidence |
|---|---|---|
| L1 Official files only, never redrawn | Pass, with a stand-in | Official Wings are used when present locally (`site/build.mjs`, `LOGODIR`). Where the licensed files are not bundled (online build), a plain text mark "BENTLEY" in Arial stands in; it is not a redrawn emblem. Logo page lists "Generate or redraw it with AI" as a don't |
| L2 Central B white | Pass | Logo page rule (`site/src/app.js`, `P.logo`); no recoloured Wings in the system |
| L3 Wings and wordmark together | Pass | Site uses the full Wings files only |
| L4 Clear space, minimum 80 px | Pass | The site uses the Wings only in the header and on the Logo page, with clear space on a brand colour background. Minimum size follows the supplied files |
| L6 Digital brand mark on Bentley Green only | Pass | Logo page (`P.logo`); no app icon on another colour in the system |

## Imagery

| Rule | Result | Evidence |
|---|---|---|
| I1, I3 Authentic photography, official media | Pass | Site photography slots are marked "official Bentley media only" (`site/src/lib.js`); no stock or generated photography in the site |
| I2 No AI imagery in the real product | Pass | No AI imagery in `site/` or `design-system/`. Part 2 concepts are not part of the design system; they live as screens in Figma |
| I4 Stand-ins captioned | Open (deck) | The deck's car renders, Ask Bentley orb and Part 2 backgrounds need the "AI-generated stand-in" caption: owned by the deck (`web/`) |

## Tone of voice

| Rule | Result | Evidence |
|---|---|---|
| V1, V2 Explorer voice | Pass | Site copy reviewed page by page; plain, short sentences |
| V3 Numbers | Pass | Writing page table (`site/src/app.js`, `P.writing`) |
| V4 "Model", Torcal not "new" | Pass | `web-h1` usage note; no "new Torcal" in the system |
| V5 No em dashes, no middle dots | **Fixed** | 0 em dashes. Middle dots removed from the site footer, page titles, hero tag, typography and radius specs, board kickers, stage labels and the photo-slot note (`site/src/app.js`, `site/src/lib.js`, `site/build.mjs`), from the motion list in `design-system/README.md` and from the title of `README.md`. Built `site/dist/index.html`: 0 |

## Banned words

| Rule | Result | Evidence |
|---|---|---|
| B1 Never "luxury" | **Fixed** | The word appeared in site copy as an example of what to avoid (Principles and Writing pages, `site/src/app.js`) and in `design-system/README.md`. Reworded to point at the banned list; it now appears only in `docs/brand-book-rules.md` (the list itself), in the Brand Book quote kept in `docs/brand-book-notes.md`, and in `CLAUDE.md` instructions |
| B2 No clichés | Pass | `grep` for peerless, incomparable, sumptuous, outstanding, stunning, thunderous, sensational: only in the rule lists |
| B3 "Extraordinary" alone, no synonym | Pass | In the product copy it appears once, as the `web-display` sample, on its own; elsewhere only in the rule text and the Brand Book principle "tell extraordinary stories" |

## Design system rules checked at the same time

| Rule | Result | Evidence |
|---|---|---|
| Radius 0 | **Fixed** | Site copy still described 12, 16 and 24 px radii (Button, Cards, Radius page leads, board 04 and 06, platform code samples) and a rounded in-car frame (48 px) and progress bars: all now 0 (`site/src/app.js`, `site/src/styles.css`, `site/build.mjs`, `design-system/README.md`, `design-system/platforms.md`). Left round on purpose: phone device frame, switches, radios, dots, and the iOS glass comparison card |
| Icons at 1 px | **Fixed** | Site icons were drawn at 1.5 px; now 1 px with a non-scaling stroke (`site/src/lib.js`, `L.icon`) |
| Contrast AA | Pass | `check.py`: fails 0 across 10 colour themes, glass text on a lit canvas 10.94:1 |
| Radius and spacing in `web/src` | Pass | `ds-audit.py`: found 0 |

## The live site (`web/src`), 16 Dec

| Rule | Result | Evidence |
|---|---|---|
| U1 Uppercase | **Fixed** | Sentence case now on the web eyebrow (`.wc-eyebrow`, `ds/WebComponents.css`), the Banner left heading (`ds/WebImagery.css`), the configurator option tag (`ds/Configurator.css`), the Detox kicker (`ds/Detox.css`), the in-car example labels (`pages/incarx.css`), the Ask Bentley prompt (`pages/appx.css`) and the app remote card titles (`ds/AppComponents.css`). Every widget label is sentence case (`ds/Widgets.jsx`) |
| U1, kept on purpose | Pass, as navigation | Uppercase remains on navigation and buttons: the app nav bar title (the design system rule), header and footer links, page tabs, and the drive mode names in the mode selector and Kombi, which act as the mode navigation. The docs site's own page kicker and specimen labels are documentation chrome, not product UI |
| V4 Torcal never "new" | **Fixed** | "The all new Torcal" and "The all-new Torcal" now "Introducing the Torcal"; "The new Torcal brings" now "The Torcal brings" (`ds/WebImagery.jsx`, `ds/WebComponents.jsx`, `pages/Website.jsx`) |
| B3 "Extraordinary" alone | **Fixed** | Two adjective uses removed from the web examples ("an extraordinary journey", "an extraordinary ownership experience") |
| Theme roles | **Fixed** | "Bentley, Dark" drive mode card now "Bentley, Glass"; Surfaces page rewritten for Light, Glass and Dark; car pages offer Light and Glass only |

## What was fixed in this pass (11)

1. Black `#000000` in shadows (C3).
2. Headline tracking on the site (T4).
3. Uppercase labels, kickers, chips and table headers on the site and boards (U1).
4. Label type styles limited to buttons and navigation (U2).
5. "Uppercase for labels" rule text on board 03 (U2).
6. Middle dots (V5).
7. "Luxury" in site copy and the design system README (B1).
8. Radius copy and values on the site (design system rule).
9. Icon line weight (design system rule).
10. Wrong mood descriptions on the Colour page (Bentley described as crystal blue, Sport as ember): now ice white and Torcal blue.
11. The online build printed a stray CSS comment at the top of the page.

## Open (outside the repo's design system)

- **Figma, in-car widget titles** are 32 px block capitals (memory note, 14 Dec): U1 says sentence case. Fix in BY-26 (712-1524 and the `Widget / Car / …` masters).
- **Figma variable export** (`tokens/build_tokens.py`) still carries `#000000` in `Extended/HMI/Pure black`, `glass/shadow` and `light/vignette`. They are bound in the NEW DESIGNS screens; change them in Figma first, then re-export.
- **Deck** (`web/`): the "AI-generated stand-in" captions (I4) and the mobile web header Wings at 62 px (L4, from the 1 Dec audit).
- **Brand Book coverage:** the digital colour palette and the Digital section are behind a login, so the scales, moods and surfaces are proposals and stay labelled as such.
