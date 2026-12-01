# Handover: Bentley Senior UX Designer assessment

For a Claude Code session on another account picking this project up. Written 30 Nov 2026.

## Read first
1. `CLAUDE.md` (project rules, brief, product facts, design system, master visual theme). It loads automatically in Claude Code.
2. `claude-context/memory/*.md`: Jake's standing preferences and ideas, copied from the original account's memory. To make them live memory on the new account, copy them into that account's memory folder for this project (`~/.claude/projects/<encoded project path>/memory/`), or just read them at the start of a session.
3. `docs/task-list.md` (ordered requests; sections G and H are the latest), `NEXT_STEPS.md` (timeline to Mon 7 Dec).
4. `docs/app-functionality-porsche-synergies.md` (Torcal and Porsche app research, sourced).

## Deadlines
- Thu 3 Dec night: send the 8-slide PowerPoint (hard deadline Fri 4 Dec, 5pm) to the recruitment contact (Jake has the address; `claude-context/private.local.md` on the original machine).
- Mon 7 Dec, 11:00: assessment at Bentley, Crewe (CW1 House).

## Figma (the main body of work)
File BY-26: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26
The new account's Figma connector must be signed in to a Figma account that can edit this file (share it with that account, or use the same Figma login). The Bentley typeface is uploaded to Jake's Figma account; use_figma loads it with `loadFontAsync({family:'Bentley', style:'Light'|'Regular'})`.

Pages: Design System `0:1`, Screens `76:157`, Reference `62:41`, Concepts `179:12076`, Benchmarking `201:11808`, Concepts · from benchmarking `223:29993` (84 app screens, 12 HMI), Copy skill `96:1345`.

Design System boards (left to right, renumbered 1 Dec): 00 Cover `32:2`, 01 Colour `219:29993`, 02 Typography `35:2`, 03 Layout `36:2`, 04 Icons `37:2`, 05 Controls `38:2`, 06 Inputs `51:220`, 07 Selection `52:220`, 08 Content `53:220`, 09 In-car components `42:2`, 10 Telltales `65:41`, 11 Device frames `66:128`, 12 App components `110:1453`, 12b App kit `238:29720`, 13 Web `118:1615`, 14 Configurator `124:2943`, 15 Kombi `208:11808`, 16 Detox dials `237:51603`, 17 Configurator 2027 `237:73813`, 18 Logos `237:72363`, 19 HMI templates `260:77948`.

Key components: `Kombi / State` `209:30127` (Welcome, Goodbye, Resting, Operational; exposed speed dial and IOD slots), `Kombi / Speed dial` `208:29095` (0 to 180 mph), `Kombi / IOD` `208:12111` (27 messages + empty slot), `Torcal / Crystal gauge` `87:155`, `App Glass / Door tile` `213:30012`, `Icon / Bentley B` `104:1370`, `Switch` `54:244`, `App / Tab bar · Glass` `157:29722`.

Variables: Semantic collection `VariableCollectionId:3:44` (modes bentley, comfort, sport, refresh, dirt-trail, snow-grass, daylight); Curated Experience collection `VariableCollectionId:200:11760` (On, Off; opacity variables are percentages: 100 and 0).

Screens page sections: App B dark `113:10510`, App B light `177:32759`, Kombi `133:20357`, Jake's Streams Kombi `188:51382`, In-car home in every mode `176:31512`.

Figma API lessons from this project: a semi-transparent paint bound to a variable renders its stored fallback colour, so store the resolved colour (variable.resolveForConsumer) after binding; load fonts before any text change; `resize()` resets auto-layout sizing to fixed (set hug again after); binding a gradient stop to a variable drops its alpha (use alpha variables such as `accent/glow-0`); opacity variables are percentages; strokes count in auto-layout unless `strokesIncludedInLayout = false`; the Bentley font has no Chinese glyphs.

## Claude artifacts (tied to the original Claude account)
- Design system docs site (online version): https://claude.ai/artifact/J9hFVL3rBrGNaodYB7rns5
- Foundations artifact: https://claude.ai/artifact/CZFZZUYVejBETTj7NEyMFa
A different account cannot edit these. Rebuild and republish from `site/` (`node site/build.mjs`) if needed.

## Code and pipelines
- Tokens: `scripts/gen_tokens.py` then `python3 scripts/gen_tokens.py design-system/tokens.json`, `python3 scripts/export.py design-system/tokens.json design-system/code`, `python3 scripts/check.py design-system/tokens.json` (must print "fails 0"). Needs `pip install coloraide`.
- Site: `node site/build.mjs` writes `site/dist/` (local full-fidelity, online artifact, Figma boards).
- Public docs repo: https://github.com/JakeRayner/Bentley (public; the `github-repo/` folder is its local clone and is not part of this package). Never push fonts, logos, the brief or memory there.

## Decisions to respect
- Light and glass master theme; slight in-car radius (4, 2, 24); web and brand controls square.
- Six drive modes, one colour each (see CLAUDE.md for exact values): Bentley white on black / green on white (core brand), Comfort darker orange (#ee4903 to #ff8700, background #991902 into black), Sport blue, Refresh green, Dirt & Trail brown orange (never pink), Snow & Grass white, silver and a light emerald tint. Each has a strong gradient for switches, selected tabs and action buttons. Curated Experience is on/off inside each mode.
- Icons: masters at 1 px stroke, weight set in situ (1 Dec).
- Two versions everywhere: A (current state, pixel-accurate) and B (glass, elevated), B also in light.
- Everything in screens is a DS component; telltale colours never change; nothing overlaps a telltale; nothing straddles the head-unit crease at y 1070.
- Public material only; credit every third-party image; no AI-generated imagery; "Extraordinary" takes no synonyms; never "luxury" in copy.

## Licensed and sensitive material in this repo (keep the repo private)
`Bentley Fonts/` and `site/dist/fonts/` (licensed typeface), `Bentley Logo/`, `brief/` (assessment brief and handbook), `reference/` (brand book, press images, configurator renders, Instagram stills), `claude-context/memory/`.
