# Next steps (Sun 29 Nov to Mon 7 Dec)

## Do first in Claude Code
1. **Add the brand assets.** Download the Bentley typeface and Bentley Wings logos from brand.bentley.co.uk (Typography and Brand Emblem pages). Put them in `assets/fonts/` and `assets/logos/`. Add the fonts to `tokens.json` under `type.fonts` and update the font stack.
2. **Review the [Proposal] tokens,** especially the mood colours (`mood-comfort`, `mood-sport`, `mood-refresh`). Change them in `scripts/gen_tokens.py`, then run:
   ```
   pip install coloraide
   python3 scripts/gen_tokens.py design-system/tokens.json
   python3 scripts/export.py design-system/tokens.json design-system/code
   python3 scripts/check.py design-system/tokens.json   # must print "fails 0"
   ```
3. **Sync to Figma.** Using the Figma MCP, create variable collections: Primitives (one mode), Semantic (modes: bentley, comfort, sport, refresh, daylight), plus spacing, radius, type and motion. They must match `tokens.json` exactly.
4. **Components** (each with Web, React Native, SwiftUI and Compose snippets, plus Figma components):
   - Core: Button (primary, secondary, ghost, icon), Input and search, Toggle, Chip, Card and tile, List row, Tab bar, Status badge
   - In-car: Climate status bar, Widget (media, navigation, range and charge, Curation mode), Gauge (needle, ticks, redline arc), Detox state
   - App: Vehicle hero, Lock and unlock control, Charge ring, Service card
5. **Screens for Task 1:** in-car home (1668 x 1592) in three moods, the Kombi aligned with it, the app landing page (iOS), and one web page (a model page with hero photography and specs plus story).
6. **Task 2:** the Cut Light app landing page. Shoot the crystal textures yourself. An optional Expo prototype, only after the deck is drafted.

## Timeline
- **Sun 29:** assets in, tokens reviewed, Figma variables. Start STAR story mapping in the evening.
- **Mon 30:** core components. In-car home wireframe.
- **Tue 1:** in-car home visuals in three moods, Kombi, app landing page.
- **Wed 2:** web page, Task 2 concept. **Guerrilla testing** (`docs/process-ai-testing.md`).
- **Thu 3:** build the PowerPoint (8 slides, `docs/deck-plan.md`), rehearse to 14 minutes, **send to Laura by Thursday night**.
- **Fri 4:** 5pm deadline as a buffer. Prototype polish if there's time.
- **Sat 5 to Sun 6:** STAR answers for all 10 ChargeForward behaviours, questions for the panel, two full run-throughs.
- **Mon 7:** 11am, CW1 House, Crewe. Memory stick and laptop. Have a screen recording if demoing a prototype.

## Competency interview prep (1 hour, the same weight as the presentation)
Map 1 or 2 STAR stories to each behaviour in `brief/Bentley_Assessment_Handbook.pdf`: Think Ahead, Empower Teams, Act as an Owner, Be an Entrepreneur, Grow Personally, Excite Customers, Perform Together, Handle Complexity, Live Passion, Live Integrity & Compliance. Expect the panel to probe design system governance, stakeholder pushback, working with engineering and VW Group alignment.

## Questions for the panel (draft)
- How does the UX/UI Forum make decisions today, and where does it get stuck?
- How much of the Torcal's HMI is Bentley-owned versus shared with the VW Group?
- What would success look like for this role at 6 and 12 months?
- How do the holistic design and in-car teams share components today?

## Open points
- The Torcal's OS is assumed to be Android Automotive. If asked, present it as an assumption.
- There are no web reference screens, so use the live bentleymotors.com.
