# Bentley Digital: Senior UX Designer assessment

Concept work for the Bentley Motors Senior UX Designer assessment (December 2026): a design system and screens for the Torcal's in-car displays, the My Bentley app, bentleymotors.com and the configurator.

**Concept work prepared for an interview. Not an official Bentley Motors product or website.** Values marked "Brand book" come from the public Bentley Brand Book; everything else is a proposal.

## Start here
| Path | What it is |
|---|---|
| `CLAUDE.md` | Project rules, brief, product facts and the design decisions. Claude Code loads it automatically. |
| `claude-context/HANDOVER.md` | How to resume: Figma file and node IDs, decisions, pipelines, what is kept local. |
| `claude-context/memory/` | Standing preferences and ideas carried over from the original Claude session. |
| `docs/task-list.md` | Every request in order, with what is done and what is next. |
| `docs/torcal-requirements.md` | Torcal context and functional requirements (when present). |
| `design-system/` | `tokens.json` (single source of truth) and generated code: web CSS, React Native, SwiftUI, Jetpack Compose. |
| `web/` | Design system site, prototypes and browser deck (React and Vite). `site/` is the older docs site source. |
| `scripts/` | Token generation, export and the contrast check (`python3 scripts/check.py design-system/tokens.json` must print "fails 0"). |
| `docs/brand-book-rules.md`, `docs/brand-book-audit.md` | The Brand Book rules the system follows, and the audit of the system against them (pass or fail per rule, with what was fixed). |

## The design system in one paragraph
One design system, three themes. **Light** is the Brand Book: Bentley Green and Heritage White on white, paper with a soft shadow. **Glass** leads: how the car looks today and the app default, glass on black with light streaks. **Dark** is flat and accessible: the web's dark slices, and the app fallback when Reduce Transparency is on. The app follows the phone (dark gives Glass, light gives Light, the owner can override); the web is built from slices, each Light, Dark or Glass. The Curation Engine sits on every theme: the mood changes the light and the accent, never the legibility. One set of motion timings and one widget library serve the car, the app and the web.

## Figma
The main body of work lives in Figma (file BY-26): design system boards, screens, Kombi cluster templates, concepts and benchmarking. See the handover for links and node IDs.

## Kept out of this public repo
The source font and logo packs (the web build carries its own copies), the assessment brief and handbook, wireframes shared by Bentley, the Brand Book PDF and third-party reference images. They stay on the original machine; the Figma file holds the visual references.
