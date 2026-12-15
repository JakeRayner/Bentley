---
name: bentley-design-system
description: The Bentley Design System rules (modes, radius 0, 4 px spacing, the three cards, one button set, motion, icons) and the duty to check every request against them. Use before building, changing or reviewing anything in the Bentley project (site pages, components, car, app or web screens, Figma frames, deck visuals), and whenever Jake asks for a visual value such as a radius, spacing, colour, button style or card.
---

# Bentley Design System

The design system is the brief. Jake should never have to set a value the system already defines, and should always be told when a request goes against it.

## Step 1: read the rules

Read `reference.md` in this folder (the same text as `design-system/DESIGN-SYSTEM.md` in the Bentley repo). If the repo is to hand, prefer the repo copy: it is the newer one.

The short version:

- **Themes (16 Dec):** Light = the Brand Book (green and Heritage White on white, paper). Glass = leads: the car and the app default, glass on black with light streaks. Dark = flat and accessible: web dark slices and the app's Reduce Transparency fallback. The app follows the phone (dark gives Glass, light gives Light). Curation sits on every theme. (Superseded: "Glass is dark only", "anything dark uses the car's surfaces".)
- **Radius: 0** on every surface and control. The only other value is full (circles, switches, radios). Native iOS and Android chrome keeps its own corners.
- **Spacing: 4 px base** (2 for hairline gaps, then 4, 8, 12, 16, 24, 32, 48, 64, 96).
- **Three cards:** Light paper (white on white, soft shadow); Glass (Black 22%, blur 24, sheen, specular top edge, outline none or 10% at most); Dark solid tile. Tokens `surface` in tokens.json, `--card-*`.
- **One button set:** Light green, Dark solid white, Glass glass with a quieter grey-glass secondary. Same sizes, all caps, a visible pressed state.
- **Text** is black or white, never grey. **Icons** come from the library at 1 px.
- **Motion:** nothing appears instantly. Tokens: instant 100, quick 200, base 320, slow 560 ms.

## Step 2: check the request before building

Compare what was asked with the rules.

- **It contradicts a rule:** say so in the first line of the reply, name the rule and where it lives, and ask which wins. Example: "The system sets radius to 0 (Layout and Frames). You asked for 2. Change the system, or keep 0?" Do not quietly do either.
- **It is silent on something the system covers:** use the system's value. Do not ask.
- **It needs something the system lacks:** add it to the system first (Figma master, a page on the site, a line in the rules), then use it, and tell Jake what was added.

If Jake decides to change a rule, change it everywhere in one go: the rules file, the token, the site, Figma. Never a one-off override.

## Step 3: build from the system

- Use existing components and tokens. No private copies, no local restyling.
- Site: `web/src` (Vite + React). Tokens in `tokens/tokens.css`, cards in `web/src/bb.css`, glass in `web/src/solid/glass-system.css`.
- Figma: file `b1439ZjOEc1e7kGeahpbtl`, everything on the page "FINAL Design System" (735:112575), in the same order as the site. Build screens from instances of its components; pick Light, Dark or Glass by picking the component. Use only the Colour, Mode, Spacing and Radius variables, the Web / App / In-Car text styles and the Card effect styles. Never the "zz Old" collections.

## Step 4: verify before saying done

1. `python3 scripts/ds-audit.py` reports 0 (add `--fix` to correct radius and spacing).
2. Look at the result in Light, Dark and Glass.
3. Test motion in the built site, not only in dev.
4. Say what is still open, including anything not yet matched in Figma.

## Step 5: keep the rules current

When a decision changes the system, update `design-system/DESIGN-SYSTEM.md` and this skill's `reference.md` in the same piece of work.
