# Bentley assessment: handover for working on the script

Paste or upload this whole file into a new Claude chat. It is everything the Claude that built the deck knows, written for a Claude that knows none of it. Last updated 15 Dec 2026.

---

## 1. Who and what

- **Jake Rayner** is presenting a Senior UX Designer assessment to Bentley Motors on **Wednesday 16 December 2026, on Teams**: 15 minutes of presentation, then 10 minutes of questions. The deck is not sent in advance.
- Jake used to work at Bentley. His opening point: there was always a tussle between the brand playbook and the in-car UI, and this task is his answer to closing that gap.
- **Your job:** help Jake refine the spoken script. Keep his words. Fix grammar, tighten, keep it to 15 minutes.

## 2. The brief (Bentley's "UX Technical exercise")

1. A single design system for the car, the web and mobile, aligned to the Bentley Brand Book.
2. From it: the in-car home screen (centre display, 1668 x 1592), the app landing page and a web page.
3. A second design from scratch, using only the mood board.
4. Present the designs, the process (workflow across teams, how sign-off is achieved) and a critical analysis.
5. AI may be used but must be highlighted, with rigour shown, plus what he would improve with more time.
6. Requirements they listed: brand recognisable on every touchpoint; consistent animation; the app fits its platform; the Curation Engine (mood selector); climate shown as status on the home (the controls are physical); customisation, with its issues discussed; works with shared VW Group apps.

Jake's reading: "wireframe" in the brief means the designs. The deck is an HTML deck, not PowerPoint.

## 3. Where everything is

- **Deck (live):** https://jakerayner.github.io/Bentley/?slide=1#/deck. Arrows to move, N shows the speaker notes.
- **Run sheet with timings:** https://jakerayner.github.io/Bentley/#/presenter
- **Design system site (shown live in the talk):** https://jakerayner.github.io/Bentley/
- **Script as a page:** https://github.com/JakeRayner/Bentley/blob/presentation-16-dec/deck/script.md
- **Repo:** github.com/JakeRayner/Bentley, branch `presentation-16-dec` (never push to main, never force-push). This file lives at `claude-context/SCRIPT-HANDOVER.md`.

### How to edit the script in the repo
1. `git clone -b presentation-16-dec https://github.com/JakeRayner/Bentley.git` (or `git pull --rebase` first: other Claude sessions push to this branch all day).
2. Edit `web/src/deck-script.js`. Each slide has `title`, `time` (m:ss), `say` (the spoken lines), optional `demo` and `check`. The deck's speaker notes come from this file, so keep exactly 13 entries in this order unless the slides change too.
3. Run `node scripts/mkscript.mjs .` to rebuild `deck/script.md`. It prints the total time and the word count: keep it at 15:00 or under.
4. Commit and push to `presentation-16-dec`. The live deck only updates when the site is rebuilt and published to `gh-pages` (`cd web && sh build-public.sh`, then copy `web/dist` into the `gh-pages` branch). If you can't publish, say so and the owning session will.
5. Change words only. Slide layout, images and headlines on the slides belong to the deck session; propose those to Jake instead.
- **Figma:** file BY-26 (key b1439ZjOEc1e7kGeahpbtl). Page NEW DESIGNS holds the car and app screens; page FINAL Design System is the design system.

## 4. The story in one breath

The Brand Book is light and the website follows it. The car is dark, as it should be. The app sits in the middle with no dark mode. So Jake built **one design system with three themes (light, dark and glass)**, with each platform using the theme optimised for it. Part two, "future design direction", goes further: dark leads everywhere, the glass becomes cut crystal, the knurled effect from the cabin comes in, the interaction is based on 3D renders of the car, and product and brand shape each other.

## 5. Jake's own words: keep these exactly

- "The ask" (never "the brief"). "The Bentley estate" (web, app and car together). "The HMI", "the Torcal infotainment".
- "Predominantly white." "Predominantly black, as it should be." The app "sat in the middle." "Where to draw the alignment."
- Dark "suits the brand better", is "a much more intimate experience", and lets "the Curation Engine come through".
- "Three themes": light, dark and glass. Themes, not modes. Each platform has the theme "optimised for it". "You don't want to force the HMI to be white."
- The design system: "the fundamentals", "it's all in one place", "a working level file", "copy the code", "it becomes the Bible", "a big box of Lego bricks", "a two-way street".
- "Future design direction." "The knurled effect."
- Renders: "modern vehicle experiences are very render driven"; take "the CAD from the design team"; "in real life we would have 3D renders of the vehicle loaded in".

How he talks: first person, plain, direct. "The first thing I did was…", "Then I…", "What I came up with is…". A short claim, then the reason. No management language.

## 6. Writing rules (from the Bentley Brand Book and Jake)

- **Never** the word "luxury", in any form. Also never: peerless, stunning, sensational, seamless, elevate, reimagined, world-class. No slogans ("One Bentley, every screen" was rejected).
- British spelling. No em dashes. No middle dots or bullets as separators. No exclamation marks.
- Numbers one to ten in words, 11 and up in figures (UI values always figures).
- "Model", never "derivative". "Torcal" alone as a title; "the Torcal" inside a sentence.
- Torcal range: up to 375 miles (WLTP). Never quote more. The screens show 322 mi at 86%.
- Spoken script: short sentences, contractions, one breath each. Open each slide with the point and end with the bridge to the next. Be honest about what is assumed or unfinished.
- Slides: one idea each, a headline of two to seven words, at most one supporting line. Everything else is spoken.

## 7. Facts and decisions to respect

- Three themes. Glass is dark only. The car only ships dark (light exists in the system but is not the car's default).
- Design system rules: radius 0 everywhere (full only for circles and switches), 4 px spacing, three card types, one button set, text black or white (never grey), icons at 1 px, motion tokens 100 / 200 / 320 / 560 ms.
- In-car home: the car at the centre, a calm grid of widgets around it (navigation, range and charge, now playing, quick actions), round ring buttons around the car (Charge, Boot, Doors, Lock, Climate). **Climate is status only**, because the controls are physical. Nothing straddles the crease of the screen.
- **Ask Bentley** is a glass orb (Jake generated it in ChatGPT). It appears when you hold the steering wheel button or speak. It is no longer a card widget; it sits as a bare orb on the home. Whether it stays on the home is still Jake's call.
- Customisation rule: **customise the content, not the brand.** Add, remove and reorder widgets; colour, type and material stay fixed; the light follows the drive mode (Bentley, Comfort, Sport, Refresh).
- VW Group shared apps sit inside Bentley's containers and use its variables. "A partner on the shared platform, not a reskin at the end."
- Renders: the right answer if asked is real-time 3D where the hardware allows, with a pre-rendered frame sequence as the fallback. Say "as detailed as the hardware can hold", not "as high a poly count as possible".
- The app, three options: (1) platform glass: native but generic, iOS only; (2) the car's crystal copied: consistent but muddy on a phone in daylight; (3) **the pick**: crystal made for the app, with finer facets, less refraction and contrast that holds outdoors.
- A lot of the market (especially Chinese EVs) fills home screens with data. Jake keeps it calm: technology has to add value.

## 8. Three lines Jake must confirm before saying them (marked CHECK in the notes)

1. **Slide 5:** what he actually fixed after auditing his first pass against the Brand Book. The draft example (icon colours not matching their labels) was a guess.
2. **Slide 9:** whether he really bought cut crystal, lit it and photographed it. Say "I did" only if true. Also confirm the claim that the Torcal's screens were made by filming light through Cumbria Crystal.
3. **Slide 12, AI:** some car renders and the Ask Bentley orb were generated or regenerated with AI, so **do not say "no AI-generated imagery"**. Say the renders are generated stand-ins for the real 3D model. The brief asks for AI use to be highlighted, and the Brand Book bans AI imagery in Bentley's own material, so being upfront matters.

## 9. Still open

- Timing: the script is written for 15:00 (about 1,320 words) with three demos inside it. It needs a real read-aloud against a timer.
- Slide 3 still shows the older screenshots of today's website, app and car.
- Slide 9 has no knurled screens of Jake's own yet; it uses the watch and dial ideas.
- Slide changes (layout, images, on-slide headlines) go back to the deck session. This chat is for the spoken words.

---

## 10. The current script (13 slides)

This is a snapshot. The live version is `deck/script.md` in the repo; read that if it is newer.

## Slide 1: A design system for the Torcal

Starts at 0:00, runs 0:30.

Thanks for having me back. Before I start, a bit of context.

When I was at Bentley, there was always a tussle between the brand playbook and the in-car UI. They were pulling in different directions.

This task gave me the chance to work out how I’d close that gap, so that’s the story I’m going to walk you through.

It’s in two parts. First the design system and the screens that come from it. Then the future design direction.

## Slide 2: The ask, and how I approached it

Starts at 0:30, runs 1:15.

The ask was to create a single design system for all areas of the business, covering the car, the web and mobile, aligned to the Bentley Brand Book. Then, from that system, an in-car home screen, an app landing page and a web page. The second part was a concept from scratch.

In reality, I wouldn’t start in Figma. I’d start with discovery. So the first thing I did was research the Brand Book, to fully understand the fundamentals, because a design system should feed from the brand guidelines.

Then I audited the Bentley estate: the website, the app and the Torcal infotainment.

In real life I’d explore several directions with the brand team and put them in front of users. You never knock out one version straight away. I’ve compressed that here, but you’ll see the same shape: I explored, I picked, and I’ll tell you why.

## Slide 3: The gap today

Starts at 1:45, runs 1:15.

The issue, and I think you know it already. The Brand Book is built around light, and the website follows it. It’s predominantly white.

The HMI is predominantly black, as it should be. It’s dark for glare and for night driving, and I don’t think we should be suggesting a light car any time soon. Dark is also a much more intimate experience, and it lets things like the Curation Engine come through.

Then you’ve got the app, sat in the middle, with no dark mode at all.

So you’ve got three touchpoints that don’t feel like the same Bentley. The biggest challenge was where to draw the alignment.

Building the white version from the Brand Book is the easy part. The dark version is the hard part. If you just invert it, you get something flat that feels like a website. That isn’t where the industry is going, and it isn’t where Bentley is going.

## Slide 4: One design system, three themes

Starts at 3:00, runs 1:30.

So here’s what I built. One design system with three themes: light, dark and glass.

Underneath, it’s one shared system: the variables, the type, the colour roles, the icons, the grid and how components behave. That never changes.

On top, each platform has the theme that is optimised for it. Light comes straight from the Brand Book, for the web and the app. Dark is there for the app and for the darker parts of the web. Glass is dark only, and it’s where the car is today.

You don’t want to force the HMI to be white, and you don’t want to force the website to be black.

The brand carries through all three. Same typeface, same icons, same green, so dark doesn’t feel like a plain inversion.

## Slide 5: The design system: everything in one place

Starts at 4:30, runs 1:45.

This is the design system, and it’s all in one place. Foundations, components, motion, photography and layout.

There’s a matching Figma file, so it’s a working level file plus the documentation, and you can copy the code straight out. It becomes the Bible.

It’s built fundamentals first. Variables nest into controls, controls into components, components into screens. It’s a big box of Lego bricks.

And it’s a two-way street: the people who use it also maintain it.

I also audited my own first pass against the Brand Book and fixed the places where I’d broken it, because a design system is only as good as its rules.

Let me show you it live.

**Demo:** The design system site. Switch light, dark and glass. Show one component across all three. Copy the code. Show the matching Figma page.

**Check before you say it:** Name the real thing you fixed after your own audit (the other draft used icon colours not matching their labels).

## Slide 6: Task one: the screens

Starts at 6:15, runs 2:00.

Here are the three screens from that system.

The in-car home puts the car at the centre, with only what matters around it: navigation, range, what’s playing and Ask Bentley. Climate is shown as status, because the controls are physical. Nothing straddles the crease of the screen.

I was deliberate about how much goes on it. A lot of the market fills the home screen with data: tyre temperatures, steering angles, trip stats twice over. Technology has to add value, so I’ve kept it calm.

The app landing page and the web page come from exactly the same components.

**Demo:** The in-car prototype. Change the drive mode and show the light follow it. Then the app and the web page.

## Slide 7: Customise the content, not the brand

Starts at 8:15, runs 0:45.

Customisation follows one rule: customise the content, not the brand.

Owners can add, remove and reorder widgets from a library. Colour, type and material stay fixed, apart from the drive modes, where the light follows the mode.

That protects the brand and still gives owners control.

Shared VW Group apps sit inside our containers and use our variables. We’re a partner on the shared platform, not a reskin at the end.

## Slide 8: Future design direction

Starts at 9:00, runs 1:00.

Part two: future design direction. This is my honest view.

I’ve built what you asked for, and it works. But the gap between a light brand and a dark car is still there. So I’d go one step further: make dark the lead across every platform, with a light equivalent for the app and the web where it’s needed.

This is where I think product should shape the brand as much as the brand shapes the product. The interface is where most owners meet Bentley every day.

So I kept the core of the Brand Book, the colour, the type and the tone, and let the product lead the visual treatment. In real life I’d do this with the brand team, not around them.

## Slide 9: Glass, and the knurled effect

Starts at 10:00, runs 0:45.

The material moves on too. I’d lean further into the glass, and bring in the knurled effect from the cabin.

Frosted glass becomes cut crystal. Cut, not frosted. You can see it in Ask Bentley, in the dials and in the light.

In real life that material comes out of a capture room: real crystal, lit and photographed, so there’s one consistent material across dark and light.

**Check before you say it:** If you have shot real crystal yourself, say so here: “I bought cut crystal, lit it in a dark room and photographed the refraction. Those captures became the material.” Only say it once it is true.

**Check before you say it:** The other draft says the Torcal’s screens were made by filming light through Cumbria Crystal. Confirm that before you repeat it.

## Slide 10: Renders

Starts at 10:45, runs 1:00.

Modern vehicle experiences are very render driven. In the HMI or in the app, the interaction is based on the car itself: open a door, aim the air, check a tyre.

So what we need is to take the CAD from the design team and work with the right people to get a 3D render of the vehicle, as detailed as the hardware can hold, so it’s smooth to turn.

Here the assets are stand-ins. I’ve manipulated them or regenerated them. In real life we’d have the 3D render of the vehicle loaded in.

**Check before you say it:** If they ask how: real-time 3D where the hardware allows, with a pre-rendered frame sequence as the fallback.

## Slide 11: Task two: three options, one pick

Starts at 11:45, runs 1:45.

For the app, I looked at three directions.

One: follow the platform’s own glass. It’s native and it’s quick, but it’s generic. There’s nothing Bentley in it, and it only exists on iOS. Android is still largely flat, so half your owners would get a different Bentley.

Two: copy the car’s crystal straight across. It’s consistent, but it was tuned for a large screen in a dark cabin. On a phone in daylight it goes muddy and loses contrast.

Three, which is my pick: a version of the crystal made for the app. Same source, tuned for small screens: finer facets, less refraction and text contrast that holds outdoors.

A material Bentley owns works the same on iOS and Android. Platform glass doesn’t.

Let me show you.

**Demo:** The app prototype. Flip between the three options, then show option three on iOS and Android side by side, and point out the contrast holding.

## Slide 12: Making it real

Starts at 13:30, runs 1:00.

To make this real, sign-off runs across brand, HMI, engineering and the VW Group platform team, with the design system as the shared language between them.

On AI: I used it for assets, batch work, automation and pace. I didn’t use it for ideas or creative direction.

With more time, I’d test with real owners, shoot proper capture room surfaces, finish the light themes for every drive mode and work on motion.

**Check before you say it:** The other draft says “no AI-generated imagery”. You told me some assets were regenerated, and more renders are coming from ChatGPT. If any of those are on screen, do not say that line. Say instead: “The car renders are generated stand-ins for the real 3D model.”

## Slide 13: Product and brand should shape each other

Starts at 14:30, runs 0:30.

To close where I started: the playbook and the car have always pulled apart.

My answer is one system, where the product and the brand shape each other, and over time the Brand Book starts to learn from the car.

Thank you.

Total: 15:00
