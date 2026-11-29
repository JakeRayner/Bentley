# Bentley Digital

A concept design system for every Bentley screen: the in-car displays, the My Bentley app and bentleymotors.com. One set of tokens, five themes and one component library, documented as a website in the style of the Porsche Design System.

**Concept work prepared for a Bentley Motors interview. Not an official Bentley Motors product or website.** Values marked "Brand book" come from the public Bentley Brand Book; everything else is a proposal.

## What is here

| Path | What it is |
|---|---|
| `index.html` | The docs site. Open it in a browser; no build step or server needed. |
| `tokens.json` | The single source of truth: colour (five themes), type, spacing, radius, blur, motion, layout. |
| `src/lib.js` | Component renderers and the 56-icon line set, shared by the site and the Figma board build. |
| `src/styles.css` | Docs chrome and component styles, driven by the tokens. |
| `src/app.js` | The docs app: pages, configurator, icon library. |
| `build.mjs` | Builds `dist/online.html` (this `index.html`) from `tokens.json` and `src/`. |

## Themes

Bentley (dark, default), Comfort, Sport and Refresh follow the Torcal's Curation Engine; Daylight is the light mode for app and web. Mood changes light, never legibility: only the accent family changes between moods. Every text pair meets WCAG 4.5:1 and every control pair 3:1 in all five themes.

## Build

```
node build.mjs
cp dist/online.html index.html
```

Requires Node 18 or later. No dependencies.

## Typeface and logo

The Bentley typeface and the Bentley Wings are licensed for official Bentley use, so they are not in this repository. The site falls back to Gill Sans and a text wordmark. If the licensed files are available locally, the build also produces a full-fidelity local version; `.gitignore` keeps font and logo files out of commits.

## Use of AI

Built with Claude (Anthropic) as a production partner: token generation, contrast checks, code exports and this site. Direction and design decisions are the designer's. No AI-generated imagery is used.
