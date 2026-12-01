# Bentley Brand Book: notes

Source: https://brand.bentley.co.uk (public area). Read 28 Nov 2026. Accept or reject cookies first or the page errors. Main structure: Brand Fundamentals, Basics, Guides, What's New, Log In.

Read: Typography, Colour Palette, Brand Emblem, Tone of Voice, Photography & Film, Brand Core & Values, Customer Experience, Brand Vision.
Not yet read: Brand Personality, Our Story, Mulliner, Guides (Social, Partnerships, Events, Email, Sales & Marketing, New Retail CI), the "Digital Brand Mark" section.

## Colour
"A light-infused, living palette inspired by nature and extraordinary journeys." Primary colours are the base of digital designs.
| Name | HEX | RGB |
|---|---|---|
| Bentley Green | #183319 | 24, 51, 25 |
| Heritage White | #DCD8C0 | 220, 216, 192 |
| White | #FFFFFF | 255, 255, 255 |
| Black | #040404 | 4, 4, 4 |
Use the exact codes; never sample colours from the page. **The digital colour palette is behind a login**, so the design system proposes its own extension.

## Typography
- The Bentley typeface was developed exclusively for Bentley and is optimised for digital, audiovisual and print. It comes as a full family with italics. **Bentley Light and Bentley Regular are used most.** It can be downloaded from the Typography page.
- Licence: reserved for official Bentley communication. Fine in a presentation to Bentley; keep it out of any public portfolio.
- Headlines: sentence case, or title case where appropriate. Left-aligned or centred. Short. No widows.
- Uppercase: avoid, **except for online navigation, buttons and retailer names.**

## Logo: Bentley Wings
The fifth iteration in Bentley's history, and the biggest change in more than a century. Positive (light backgrounds) and negative (dark backgrounds) versions. **The central B must always be white.** Downloadable. It's a trademark.

## Tone of voice
The explorer archetype: real, down to earth, straight-talking, captivating stories. Four values: **Exhilarating, Effortless, Excellence, Elegance**. Simple, confident, authentic. Don't sound over-excited or too formal. **Avoid clichés like "luxury" and "peerless".**

## Photography and film
Six principles, developed with Greg Williams. Authentic and candid, with people relaxed and at home. "One brand. One identity. One look and feel." **AI must not be used to generate, produce or substantially contribute to any content.**

## Brand core and values
- Brand Core: fusing **performance and comfort**, plus contrasting qualities: serenity and excitement, modernity and tradition, prestige and understatement.
- Performance is Exhilarating and Effortless. Comfort is Excellence and Elegance.
- Brand promise: **Extraordinary**. Not an endline, no synonyms.
- Brand Mission: Relentlessly Extraordinary.
- Brand Vision: **"Create the Next Experience Benchmark in Performance and Luxury for Generations to Come."**

## Customer experience principles
Surprise & Delight · Human Relationships · Curated Access · Collaborate to Create Value · **Responsive Customer Care** (anticipate needs, for example contacting owners before a service is due). Powered by Customer 360 within ORBIT.

## Re-read 1 Dec 2026 (Basics and Guides pages, public area) and audit of the Brand design system page
New rules picked up:
- Emblem: winged B and BENTLEY wordmark always together. The B alone only on the car badge and in digital applications. Clear space at least 20% of the emblem width. Minimum 80 px or 21 mm wide. Only on brand colour backgrounds. Use the supplied negative version, never invert.
- Digital brand mark (social profile, browser tab, app icon): the B on Bentley Green. No other background colours.
- Type: black or white; greyscale allowed in digital for functional reasons. Headline tracking -15. No outlined type, no colour underlay, no vertical type. Uppercase only for online navigation, buttons and retailer names.
- Copy: also avoid incomparable, sumptuous, outstanding, stunning, thunderous, sensational. Numbers to ten in words, 11 onwards in figures.
- Photography: natural light only, 28 to 75 mm, invisible grade. No AI-generated content.
- Not public: digital colour palette, the Digital section, any UI component, radius, icon, grid or spacing rules.

Audit result (Figma page "Brand design system", 1,110 text layers):
- Pass: Bentley typeface throughout (SF Pro and Roboto only inside the iOS and Android system bars), no banned words, no outlined type, four primary colours match the exact codes.
- Breach: "Logo / Bentley Wings, no wordmark" set (wings without the wordmark). Not used on any screen yet.
- Breach: Wings used at 62 px wide in the mobile web header (minimum 80 px).
- Breach: App icon on Black, White and Heritage White. Only Bentley Green is allowed.
- Breach, documentation only: uppercase kickers and state labels (FOUNDATIONS, DEFAULT, ACTIVE) on the boards.
- Check: raw #000000 used 44 times on shapes and 25 on text where brand Black is #040404; four headlines at 0 tracking; confirm no car image is AI-generated.
