# Figma design system matched to the web design system (agent G, 16 Dec)

File BY-26 `b1439ZjOEc1e7kGeahpbtl`, page "Design System" 735:112575 and EXAMPLES 736:4487.
Link pattern: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=X-Y
Rules kept: nothing deleted that I did not make, nothing detached, nothing moved between pages, protected pages untouched.

Counts before (Design System page): 1,755 components, 239 sets.

## 1. Variables (done)
- Collection "Mode" keeps its three modes Light, Dark, Glass (the API cannot reorder or describe modes; the roles are in each variable's description and on the Themes board).
- Surface/Card: Dark was white 7% (the old black car style) and is now Mono/Dark surface #121212, opaque. Glass was white 13% and is now Black 22% (the widget library glass).
- New in Mode: Surface/Card raised (white / #121212 / Black 48%), Effect/Background blur (0 / 0 / 24), Effect/Outline opacity (100 / 10 / 10).
- New in Colour: Mono/Dark surface #121212.
- New collection "Motion" (1011:24208): Duration/instant 100, quick 200, base 320, slow 560, deliberate 800, ambient 1200 (ms), code syntax var(--duration-*).
- Descriptions on every Mode, Colour, Spacing, Radius and Motion variable.
- Effect styles: Card/Glass and Card/Glass raised now blur 24 with the widget top edge (white 14% / 20%) and the widget shadow (was blur 28); descriptions on all six Card styles; Card/Black marked superseded (Dark is flat).
- Note: DESIGN-SYSTEM.md section 6 says "four collections only"; Motion makes five. Flag for the web agent / Jake.

## 2. Themes board (done)
- "Foundations / Themes" [1013:33095](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1013-33095), top of the page (y -4400, above Foundations). Three columns Light, Glass, Dark, each bound to the Mode variables by setting the column's mode (so the board itself proves the variables): icon (sun, B, moon), job, who uses it, a widget instance (Range and charge M) and the primary button from that theme, spec card. Rule cards: the app follows the phone, Reduce Transparency, car, web, motion. Theme switch row with the library icons.
