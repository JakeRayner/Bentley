# Bentley Digital

One design system for every Bentley screen: the in-car displays, the My Bentley app and bentleymotors.com. It takes the Bentley Brand Book as its source and adds what the brand book leaves out, the digital layer: tokens, themes, components and motion that work the same way on every platform.

> **Status:** foundations v1 (colour, type, spacing, radius, elevation, motion, layout). Components come next: buttons, inputs, tiles, then in-car parts such as gauges and the climate bar.
>
> **Source labels.** Every token's usage note starts with **[Brand book]** (taken directly from the Bentley Brand Book) or **[Proposal]** (a digital extension proposed here, for review). Nothing marked [Proposal] is an official Bentley value.

## Principles

The Brand Core describes Bentley as fusing contrasting qualities: performance and comfort, serenity and excitement, modernity and tradition. The system turns that into four rules.

1. **One brand, many surfaces.** The four primary colours, the Bentley typeface and a shared motion language are fixed everywhere. Layout, density and type size adapt to each platform.
2. **Mood changes light, never legibility.** Curation Engine modes change only the accent family (`accent`, `gauge-needle`, `focus-ring`, `glow-accent`). Text, surfaces and primary actions stay fixed, so every mode passes contrast checks by construction.
3. **Effortless first.** One clear primary action per view. Status is prioritised, not dumped. Information the driver needs is never smaller than `car-body`.
4. **Crafted, not decorated.** Small radii, hairlines rather than heavy borders, Light-weight display type, real photography. No AI-generated imagery (a Brand Book rule).

## Colour

### Primary colours [Brand book]

| Token | Hex | Role |
|---|---|---|
| `brand-green` | #183319 | Bentley Green. Primary actions and brand moments in Daylight. |
| `brand-heritage` | #DCD8C0 | Heritage White. The default accent and primary action on dark. |
| `brand-white` | #FFFFFF | Raised surfaces in Daylight. |
| `brand-black` | #040404 | OLED canvas. Use this, never #000000. |

The Brand Book says primary colours form the base of digital designs. Its separate digital palette sits behind a login, so the scales below are a proposed extension.

### Scales [Proposal]

- **green-50 to green-950**: tonal steps built in OKLCH on Bentley Green's hue. `green-800` *is* Bentley Green.
- **heritage-50 to heritage-700**: warm neutrals on Heritage White's hue. `heritage-200` *is* Heritage White. These replace cold greys, so even neutral UI keeps a Bentley warmth.
- **ink-0 to ink-400**: warm near-blacks for raised layers on dark. `ink-0` *is* Black.
- **signal-***: status colours, distinct in lightness as well as hue. They replace the lime green and default reds in the current Kombi and app.

### Themes

| Theme | Where | What changes |
|---|---|---|
| **Bentley** (default) | In-car, app dark mode | The base. Heritage White accent on OLED black. |
| **Comfort** | In-car Curation mode | Accent becomes warm amber `mood-comfort`. |
| **Sport** | In-car Curation mode | Accent becomes ember `mood-sport`. |
| **Refresh** | In-car Curation mode | Accent becomes cool aqua `mood-refresh`. |
| **Daylight** | App and web light mode | Warm off-white canvas, Bentley Green actions. |

The four Curation modes match the Torcal's published Bentley, Comfort, Sport and Refresh modes. The mood colours are proposals to be matched to the cabin's actual lighting values. Switching mode cross-fades the accent tokens over `duration-ambient` with `ease-ambient`, in step with the ambient lighting.

### Semantic tokens: use these in components

Components never reference primitives such as `green-600`. They use the semantic layer, so a theme switch re-skins everything:

- **Surfaces:** `surface-canvas`, `surface-sunken`, `surface-raised`, `surface-overlay`, `surface-inverse`
- **Text:** `text-primary`, `text-secondary`, `text-tertiary` (disabled and placeholder only), `text-inverse`, `text-on-accent`, `text-on-action`
- **Lines:** `stroke-hairline` (decorative), `stroke-strong` (control borders, 3:1)
- **Action and mood:** `action-primary`, `action-primary-pressed`, `accent`, `accent-subtle`, `focus-ring`
- **Status:** `status-success`, `status-warning`, `status-error`, `status-info`. Always pair with an icon or label, never colour alone.
- **Gauges:** `gauge-track`, `gauge-tick`, `gauge-needle`, `gauge-redline`

**Accessibility:** every text pair meets WCAG 4.5:1 and every control, focus ring, status and needle pair meets 3:1, in all five themes. These are checked automatically whenever tokens change.

## Typography

**Typeface [Brand book]:** the Bentley typeface, developed exclusively for Bentley and optimised for digital. Bentley Light and Bentley Regular do most of the work: Light (300) for display and hero values, Regular (400) for everything else.

> Font files still to be added from the Brand Book download. Until then, previews fall back to Gill Sans or Helvetica Neue. Licence: the typeface is reserved for official Bentley use.

**Rules [Brand book]:** sentence case for headlines (title case where appropriate). Keep headlines short and avoid widows. **Uppercase only for navigation, buttons and retailer names.** The `*-label` styles are the only uppercase styles, with letter spacing.

**Scales [Proposal]:** one typeface, three platform scales.

| Role | In-car (px) | App (pt/dp) | Web (px) |
|---|---|---|---|
| Display | 112 | 40 | 80 |
| Headline / H1 | 64 | 28 | 56 |
| Title / H2 | 44 | 20 | 36 |
| Body | 32 | 17 | 18 |
| Label (uppercase) | 28 | 13 | 14 |
| Caption | 24 | 13 | 14 |

In-car sizes are for the 1668 x 1592 px centre display at about 188 ppi, viewed at arm's length. `car-caption` (24px) is the floor and is never used for anything the driver must read while moving. App sizes are the defaults and must scale with Dynamic Type (iOS) and font scale (Android).

## Spacing, radius and layout

- **Spacing:** a 4px base (`space-1` = 4px up to `space-24` = 96px). In-car layouts use 24px and above.
- **Radius:** tailored, not soft. `radius-sm` (4px) for buttons and inputs, `radius-md` (8px) for cards and in-car widgets, `radius-lg` (16px) for sheets. Pills are for toggles and tracks only. The diamond motif appears as 45-degree facets in component details, not as rounded corners.
- **Touch targets:** `incar-touch-min` 96px (about 13mm) for use on the move; `app-touch-min` 44pt.
- **Canvases:** `incar-display-width` / `incar-display-height` 1668 x 1592; `incar-margin` 48px; `web-content-max` 1440px, with photography allowed to bleed past it.

## Elevation and light

On dark themes, depth comes from surface lightness (`ink-0` to `ink-200`) and hairlines, not drop shadows. Shadows are invisible on OLED and look cheap. Active elements get a soft bloom, `glow-accent`, which follows the mood: the UI echoes the cabin's light. Daylight uses `elevation-1` and `elevation-2`.

## Motion

The same timing on every platform:

- `duration-instant` 100ms (press) · `duration-quick` 200ms (hover) · `duration-base` 320ms (transitions) · `duration-slow` 480ms (sheets) · `duration-ambient` 1200ms (mood changes)
- `ease-standard` is the default: a quick start and a long, effortless settle. `ease-ambient` is for mood cross-fades and needle sweeps.
- Motion respects reduce-motion settings on every platform; ambient fades become instant.

## Voice in the interface [Brand book]

Explorer archetype: simple, confident, authentic. Write as if talking face to face. Avoid clichés such as "luxury" and "peerless". "Extraordinary" is the brand promise: use it on its own and never swap in a synonym.

## Imagery [Brand book]

Authentic, candid photography with people at home in their cars. **No AI-generated or AI-assisted imagery.** Use official Bentley media.

## Logo [Brand book]

Bentley Wings, positive (light backgrounds) and negative (dark backgrounds). The central B always stays white. Logo files are to be added from the Brand Book download.

## Code on every platform

One `tokens.json` produces native code for each platform: web CSS, React Native, SwiftUI and Jetpack Compose (the app and Android Automotive in the car). See **Platforms**.
