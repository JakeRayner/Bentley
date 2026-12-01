---
name: design-quality-bar
description: "Jake's visual quality bar for anything designed (Figma, sites, deck): Apple GUI / Porsche DS polish, Bentley Light, square edges, shiny glass, never \"code output\""
metadata:
  node_type: memory
  type: feedback
  originSessionId: 71d7d3b1-af3c-446f-b8af-a8d3f6443557
  modified: 2026-11-30T09:14:12.346Z
---

Design work must look like a polished product design system at a glance: Apple's UI kit and the Porsche Design System v4 are the benchmarks. Jake rejects anything that looks like code output, a wireframe or "AI generated" (tiny swatches, flat grey tiles, outlined icon containers, plain flat outlines).

**Why:** it is for the Bentley Senior UX Designer assessment; the panel judges craft in the first second.

**How to apply:**
- **Type: use Bentley Light far more than Regular ("make it look classy", 29 Nov).** Light for headings, titles, values and body; keep Regular only where small sizes need it for legibility (tiny labels, in-car glance text). Always the Bentley typeface; it is uploaded to Jake's Figma account so use_figma can load it.
- **Master theme = light and glass** (full rules in CLAUDE.md): light streaks on dark backgrounds (never hexagon/cube textures or colour blocks), very light glass, no outlines on cards (production-style outlines only where the car uses them, e.g. Kombi IODs), punchy mode-colour gradient only for super-primary actions, calm `accent/strong` for default selected states, dark mode-colour for switch off, selected list row = streak + underglow only, plain lists without dividers, nothing straddling the head-unit crease (y 1070).
- Radius (Jake, 29 Nov, supersedes "no radius"): in-car controls and cards 4 px, rows and glass tiles 2 px, icon buttons and super primary 24 px; web and brand (Bentley Green) controls square.
- Six drive modes, one colour each (30 Nov, must not change): Bentley = core brand white on black / green on white (never blue or purple; blue may show in the background light only, the strong blue is Sport's); Comfort = darker orange #c43c00 to #c45200 with WHITE labels and knobs (darkened 30 Nov so white passes AA; was #ee4903 to #ff8700), background #991902 into black; Sport blue; Refresh green; Dirt & Trail brown orange (never pink); Snow & Grass white/silver/light emerald. Each mode's strong gradient drives switches, selected tabs and action buttons. Curated Experience is an on/off modifier, not a colour. Icons: masters 1 px, weight set in situ (1 Dec). The Bentley B is never in a circle (mode-selector buttons are round only because production is).
- Alerts and toasts: glass tinted black (blur + sheen), never a flat dark fill. Crease = placement rule only; production screens scroll, so content may continue below it.
- Colour swatches in Figma = a name and a hex, nothing else (Jake, 30 Nov): no usage lines, captions or explainer paragraphs. One set per colour role, a Dark strip and a Light strip; never a separate board for the same colours (status and telltales are one set).
- Device frames: the outline stroke lives on a non-clipping wrapper frame; the screen inside clips.
- "This is not a website" (Jake, 30 Nov): no menus, hamburger navigation or web patterns in HMI or app concepts. Every screen must serve a real Torcal function (doors, Curation, seats, sunroof, parking, ADAS, charging): see docs/torcal-requirements.md.
- Daylight = white paper, not glass (30 Nov): "shadow paper on white, glass on black". White tiles (a little opacity OK) with a soft Bentley Green shadow, flat-design feel like the Nike app but green, never murky grey squares.
- Apps come in two themes every time: dark = black and white (Bentley mode), light = white and Bentley Green (Daylight).
- Primary button in Daylight is Bentley Green, contrast-adapted. App light mode: Bentley green and white.
- Figma: large boards laid out left to right; everything used in screens must be a DS component; don't delete existing work, align it.
- Show visible progress in Figma early; Jake notices when "figma has not changed yet".
- Related: [[deck-and-app-ideas]]
