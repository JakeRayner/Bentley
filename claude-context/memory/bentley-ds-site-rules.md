---
name: bentley-ds-site-rules
description: "Bentley design system site (jakerayner.github.io/Bentley): one page per component (title, description, sun/moon + Component/Example, code tabs), shared components first then per platform, light/dark only, no shadow boxes, home = blurred Torcal + glass tiles"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 292ce0e8-ec20-406d-87a4-49ac602d80dd
  modified: 2026-12-10T15:35:11.934Z
---

Jake's rules for the Bentley design system site. First set given 10 Dec 2026 (morning), then revised the same afternoon in a second chat. Where they differ, the afternoon set wins.

**Still standing from the morning**
- The site IS the design system (Foundations, Components, Examples), not a write-up of the project. Story pages, presenter page and deck stay out of the menu. No Tokens or Accessibility pages in the menu (so no home tile for them either).
- Everything on the site is real code, never a screenshot of Figma. Images only for photographs, car renders and the Wings artwork.
- Squared corners. Chrome matches the Bentley Brand Book (logo position, menu rows, Brand Book link). Sized for a MacBook Pro (1512 x 982 with the 280 menu).
- Text on dark is white, never Heritage White. Type styles are Display, H1, H2, H3, Body, Label, Caption.
- Foundations pages: a small uppercase page label, then the content. Few words.

**Afternoon, 10 Dec (supersedes the morning where they clash)**
- **Light and dark only.** No Brand / In-Car / Crystal switch ("we've got light and dark mode versions of everything"). A sun and moon switch, the selected one filled, on every page. No mention of Crystal on the design system pages.
- **One page per component**, never a page with everything plus pages for each bit ("a page with everything on and then a page with each individual thing on again"). Like the Porsche and Debenhams design system sites.
- **Component page, top to bottom:** big title (not tucked up at the top), a line of description close under it, then the sun/moon switch and to its right a Component / Example switch, then the component, then code with a tab per language. Component = the raw control with placeholder words (Title, Action, Label). Example = the control in a real use case.
- **Menu:** Components first = the shared set used across web, app, configurator and in-car. Below it a section per platform (App, Web, Configurator, In-Car Components) only for what that platform alone uses. A to Z. Current page shown as a filled row. Never Controls / Inputs / App / Web as board groupings.
- **No shadow boxes around components**: place them straight on the page.
- **Rules boxes** are one style everywhere: white (not Heritage White), soft shadow, small title inside the box.
- **Accordion:** the line is always at the bottom (text opens above it); plus folds into a minus, never a cross.
- **Buttons** include icon only and full width.
- **Home:** title + "Version 0.1" over the Torcal photo, blurred (not the film), smaller frosted glass tiles, then Platforms (In-Car, App, Website), then Resources. Tiles only for pages that exist in the menu. Heavy frosted glass, little fill, our 1pt icons.
- **Imagery page** is about using imagery in designs (crops per placement, portrait vs landscape, text on images), not photography direction: that is the Brand Book's and "more for photographers". No weak stock-like pictures ("just a picture of a dog for authentic").
- **Materials** = surfaces (shadows, light vs dark). Drive modes are car specific: "Drive Modes / Themes", not a home entry point.
- Device frames: iPhone Duo open in portrait and landscape.

**Why:** he wants it to read like a real product design system (Porsche, Debenhams), and found the board-style pages and boxed components heavy.

**How to apply:** check any new page against these before showing it. Site code is on branch `presentation-16-dec` of JakeRayner/Bentley (`web/`), published by copying `web/dist` to `gh-pages`. Component list and descriptions: `web/src/docs/catalogue.js`. The Figma boards are worked on in a separate chat: list Figma follow-ups in the repo's STATUS.md instead of editing the boards. Related: [[bentley-assessment]], [[bentley-fonts-public]], [[figma-no-explainer-text]]

**14 Dec 2026 (Jake), standing rules for site and Figma**
- Labels sit ABOVE what they name (variant names, crops, frames), every page and board.
- Light mode: every component sits on a Heritage 50 (#FBFAF5) box, no outline or shadow, so white components never sit white on white. Dark needs none. Figma light boards are Heritage 50.
- In-car buttons: Tertiary (grey glass, lit top edge) and Text only; no Primary/Secondary (they read as pressed/on). In-car pieces have a slight radius (6 px site, 8 px in HMI pixels in Figma).
- Nav Bar = iOS and Android, large and small; the App Header is retired. Android navigation bar is white on light.
- Bentley Glass / Solid Light = iOS glass Bentley-ified: no rims or outlines, glass panels with a specular top edge, pill selector with a gliding glass lens, black (default) or white base with heavy blurred mode-colour spreads, never a fill. Mode changes animate (1.2 s light cross-fade on the bentley curve, lens glide, values soften in).
- In-car and Brand component pages share layout and sizes on the site; only styling differs (Figma HMI masters keep in-car pixel sizes).

**14 Dec, evening (Jake)**
- Bentley Glass DS must be IDENTICAL in pages, layout and structure to the brand DS (same components, same menu, examples), only the theme differs. Light theme glows come from dark Bentley Green #183319, clearly apart from Refresh's bright green ("too pharmacy like").
- Do not restyle native iOS parts much in Glass; keep them native. POINT FOR THE NEW PATTERN AND THE DECK: iOS glass and Bentley Glass must work well together.
- Knurled = knurled metal (mood board: knurled dials, brushed metal, watches), super subtle background, a shine of light; the mode shows as a faint distant light and in things like the progress bar.
- Dark mode: components sit on a slightly lighter black box (the dark version of the Heritage box).
- Menu order after Components: In-Car, App, Web. Pagination dots: active 100%, inactive 30%.
- Example pages are interactive: click any component to see its name and a link to its page; car examples switch drive modes.

14 Dec (late): ONE Bentley design system with three modes: Light, Dark (the brand DS light/dark, unchanged) and Glass (dark glass only; Jake dislikes glass on white). Switch = sun / moon / "Glass" on the sidebar and every component page (G key). solid.html just opens in Glass; no separate Glass DS link. Matches the brief: one system for car, web and mobile. In-car example = Kombi left + head unit right together, separate Kombi (Park, Drive, Map, Assisted Driving) and head unit (Home, Menu, Settings, Alert) toggles.

14 Dec (night), the baseline Jake signed off as the point of the task: consistency. No Brand / Vehicle toggle: Light = brand components, Dark and Glass = the vehicle components, so anything dark (car, app, web) uses the same components and the same dark tile (glass-tint gradient + top sheen). One button set everywhere (Light green, Dark solid white, Glass glass; in-car glass buttons are dead), same sizes and type, all caps. Every component radius 0 (corrected same night: the system always said 0; site --car-r / --r-ctl = 0, Figma radius variables = 0 except full), spacing on the 4px base. Flat outlined dark segmented/tabs are dead. Glass: no dark ring, a subtle top shine only. One switch (green on in Light). Toasts and alerts animate in. Surfaces page = White, Black, Glass, each with "Examples" (sf-name style) drawn smaller from DS components; maps are the Kombi street map (StreetMap). Next day is designs + presentation only.
