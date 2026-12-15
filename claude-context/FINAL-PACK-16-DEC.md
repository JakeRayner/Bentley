# Bentley presentation: final pack for Wed 16 Dec, 8am

Three parts: (1) today's to-do list, (2) the script cut to 15:00, (3) the design list for Claude Code. Your longer working draft is untouched in "Bentley presentation script (16 Dec)".

# 1. To-do list for today

## Now to 1pm
- [ ] Send Claude Code the build prompt (it's in the chat, and the design list is section 3 below). Let it build while you do everything else.
- [ ] Answer the three CHECKs (bottom of this list) so the script is final.
- [ ] Read the script below aloud once, with a timer, demos included. Mark anything that trips you up.

## 1pm to 3pm
- [ ] Shoot your materials: leather, wood, wool and any cut glass, close up, in soft side light, on black and on white. 20 minutes. Drop them into `assets/glass-capture/` in the repo and tell Claude Code.
- [ ] Review what Claude Code has built. Pick the screens. Kill anything that isn't on the design list.

## 3pm to 6pm
- [ ] Deck in script order, speaker notes from this script.
- [ ] Switch on GitHub Pages if it's not live, and check every demo link.
- [ ] Full run-through number one, with demos, timed. Cut anything over 15:00.

## 6pm to 9pm
- [ ] Record backup videos of each demo (design system site, car prototype, app prototype).
- [ ] Teams test: share your screen with a friend at 1920 x 1080. Check the glass and the light surfaces read over Teams compression.
- [ ] Full run-through number two. Stop there. No new features after this.

## Before bed
- [ ] Open, in order, in one browser window: deck, design system site, Figma, car prototype, app prototype. Save the window.
- [ ] Notifications off, laptop charged, charger in.
- [ ] Read the script once more. Sleep.

## Tomorrow morning
- 7:15 laptop up, tabs open, mic and camera tested.
- 7:45 one read of the opening and the close only.
- 7:55 join the call.

## The three CHECKs (answer today)
1. **Brand Book audit (design system section):** what did you actually fix? Real examples from your Figma notes: the wings and wordmark used together as one logo, pure black swapped for #040404, icons made one colour to match their labels. Pick the true one.
2. **Capture room:** only say Bentley has one "at the factory" if you're sure it exists and it's public. Otherwise "a capture room".
3. **Your old Bentley work (opening):** only show the old My Bentley app and HMI if those images were publicly released. If in doubt, say it and show nothing.

# 2. The script (15:00, three demos inside)

About 1,600 spoken words (about 12 minutes at a steady pace), plus three demos. Times are targets. Lines marked [CUT IF OVER] go first if you run long.

## Part 1: the design system

## 1. Opening (0:00, 0:45)
Thanks for having me back. Before I start, a bit of context.

When I was at Bentley, from 2018 to 2021, I created the first UX Playbook. Back then design systems weren't really a thing. You had UI kits within teams, but no central documentation and no single source of truth.

There was always a tussle between the brand guidelines and the in-car UI. They were pulling in different directions. My work on the app highlighted that, because it straddled the two worlds.

This task gave me the chance to work out how I'd close that gap. It's in two parts: first the design system and the screens that come from it, then a future design direction.

## 2. The ask, and how I approached it (0:45, 1:00)
The ask was a single design system for the car, the web and mobile, aligned to the Brand Book. From it, an in-car home screen, an app landing page and a web page. The second part was a concept from scratch, which I'll come back to.

I didn't start in Figma. I started with discovery: the Brand Book, to understand the fundamentals, then an audit of the Bentley estate, the website, the app and the Torcal infotainment. Then benchmarking.

In reality I'd explore several directions with the team and put them in front of users. You have to fall off the edges to find out where the edges are. I've compressed that here, but you'll see the same shape later.

## 3. The gap today (1:45, 1:00)
The issue, and I think you know it already. The Brand Book is built around light, and the website follows it. It's predominantly white.

The HMI is black, as it should be. The car has to deal with glare, contrast and glanceability, and dark supports all of that. It's also a much more intimate experience, and it lets the Curation Engine come through.

Then the app sits in the middle, with no dark mode, misaligned with the car it's a companion to.

So you've got three touchpoints that don't feel like the same Bentley. The biggest challenge was where to draw the alignment, while still letting each platform be styled for its job.

## 4. One system, three themes (2:45, 1:15)
Building the white version from the Brand Book is the easy part. The dark version is the hard part. Invert it and you get something flat that feels like a website.

So I built one design system with three themes: light, dark and glass. Underneath, it's one shared system: the variables, the type, the colour roles, the icons, the grid and how components behave.

Glass leads. The car uses glass. The app uses glass, or light where it needs to. The web is built from slices, and each slice can be light, dark or glass, side by side. That fixes something I don't like on the live site today: it goes from nice textured glass into flat dark green slices that feel like a PowerPoint slide.

And the Curation Engine works on top of every theme. The mood changes the light and the accent, never the legibility.

## 5. The design system, live (4:00, 1:45)
This is the design system, and it's all in one place: foundations, components, motion, photography and layout. There's a matching Figma file, so it's a working file plus the documentation, and you can copy the code straight out. It becomes the Bible.

It's built fundamentals first: variables into controls, controls into components, components into screens. A big box of Lego bricks. And it's a two-way street: the people who use it also maintain it.

It's built to be used. Designers pull components in from the Figma assets panel, and because the components exist in code, agents can build prototypes from the real thing. That's how the prototypes you'll see were made.

Motion has one set of timings across car, app and web. The app follows native iOS and Android patterns. And it's versioned: the car stays on a version for years while the app and web move faster, and over-the-air updates let the car keep improving.

I also audited my own first pass against the Brand Book and fixed where I'd broken it. [CHECK 1: name the real fix.]

[DEMO] The site: switch light, dark and glass on one component, copy the code, then Figma: drag a component in from the assets panel.

## 6. Task one: the screens (5:45, 1:45)
Here are the screens from that system. [SHOW the wireframe first, then the design.]

The home screen is two zones. Above the crease is the hero, and the owner chooses it: the 3D car, dials and watch faces, a detox zone, or their own photo. Below it is a widget zone, customisable from a library. Climate is status only, because the controls are physical, and nothing straddles the crease.

A lot of the market fills the home screen with data. Technology has to add value, so I've kept it calm.

The app works the same way, with the same widgets. And when I say web, I mean the website and the configurator. The web components are built for heavy photography, and for technical detail alongside the story.

[DEMO] The car prototype: change the drive mode and the light follows. Then the app and the web page.

## 7. Same feature, car and app (7:30, 0:45)
The same features run through both, so they feel like one product. Climate: expand the climate bar in the car to reveal the full climate screen, and the app has the same controls. Doors and sunroof: the same screen on the same 3D car, in both. And the Bentley B on the app's splash screen is the same B on the car's detox screen. Small, but that's what makes it feel like one Bentley.

## 8. Widgets, the group, and renders (8:15, 1:00)
Owners can add, remove and reorder widgets across the car and the app. Colour, type and material stay fixed, apart from the drive modes, where the light follows the mode. Customise the content, not the brand.

Shared VW Group apps sit inside our containers and use our variables. We're a partner on the shared platform, not a reskin at the end. [CUT IF OVER] The widgets and 3D car approach matches the Cayenne platform we share, and leaders like Li Auto, so it's group-aligned and industry-proven.

And it's render driven: open a door, aim the air, check a tyre, all on the car itself. Here the renders are stand-ins. In reality we'd take the CAD from the design team.

## Part 2: future design direction

## 9. A new standard (9:15, 0:45)
That's part one: what you asked for, built on the estate as it is today.

The brief gave two routes: align with the current direction, or set a new one. Part two sets a new one: a calm UI built on authentic surfaces, captured from real materials. Two themes. Light is the brand, Bentley Green on white with Heritage White. Glass is our dark, derived from crystal.

This is where product shapes the brand as much as the brand shapes the product. I'd do this with the brand team, not around them.

## 10. Exploring (10:00, 1:15)
Same process. I made my own mood boards from my research into Bentley and explored: frosted glass, chrome, prism light, cut crystal, the knurled effect, and flat.

Honestly, some of the glass was too much: too busy on a screen. Flat is calmer, but the new tech brands from China and America already go flat, so flat alone doesn't make Bentley different. What Bentley has that they don't is material.

For the app, three options. Platform glass: generic, and iOS only, so Android owners get a different Bentley. The car's glass copied across: muddy on a phone in daylight. Or a material Bentley owns, tuned for each screen. That's my pick. A material Bentley owns works the same on iOS and Android. Platform glass doesn't.

## 11. Authentic surfaces (11:15, 1:15)
Bentley has already proved this. For the Torcal's display graphics, the team worked with Cumbria Crystal on hand-cut crystal and filmed light through it. Real footage, not animation.

I'd make that a process. Develop the physical surfaces with the people who make the cabin materials. Capture them: light them, photograph them, film them. Turn them into digital materials in the design system. Then build the UI on top, in the car and the app.

And authentic doesn't have to mean busy. It can be as simple as photographing wool, leather or wood, and abstracting it into a surface quiet enough to sit behind the UI, but real. [SAY if true: "I did a small version myself, these are my photos."]

## 12. The new direction, live (12:30, 1:15)
Here's what that looks like: the car home and the app home, the same widgets and the same car, on captured surfaces, in light and glass. The motion is the same on both, and text passes accessibility contrast, including the app in daylight.

Ask Bentley, the AI assistant, comes out of the same material: an orb of glass and light when you speak.

[DEMO] Car home, change mode. App on iOS and Android side by side.

## 13. Making it real (13:45, 1:00)
Sign-off: a change starts as a proposal in the system. Brand checks it against the Brand Book, HMI and engineering check it's achievable, then the VW Group platform team. Once it's signed off, every platform gets it. All the way through I'd push the art of the possible, and bring senior leadership along early for buy-in, not just approval.

Customisation brings real risks: more to test, distraction, support, brand drift. That's why it's content, not brand.

On AI: I used it for assets, batch work and pace, not for ideas. The renders and the Ask Bentley orb are AI-generated stand-ins, because the Brand Book doesn't allow AI imagery in the real thing. With more time I'd test with owners, capture real surfaces properly and refine the motion.

## 14. Close (14:45, 0:15)
To close where I started: the playbook and the car have always pulled apart. My answer is one system where product and brand shape each other. Thank you.

# 3. Design list for Claude Code

In script order. MUST = needed for the script above. NICE = only if time allows.

## Part 1
- MUST 1. Opening: title, then (only if public) your old My Bentley app and HMI.
- MUST 2. Process strip (discovery, Brand Book, audit, benchmark, explore, test, refine) plus the part one exploration board.
- MUST 3. Today's estate side by side: live website, current app, Torcal HMI, with the gap annotated.
- MUST 4. Three themes, and one web page built from light, dark and glass slices next to the live site's flat green slice.
- MUST 5. Design system site and Figma (exists: demo only).
- MUST 6. Car home WIREFRAME (two zones, no styling), then the final car home. Four small hero-zone variants: 3D car, dials and watches, detox, own photo.
- MUST 7. App landing (iOS and Android), web model page with photography and specs, one configurator step.
- MUST 8. Same-feature pairs: climate bar collapsed and expanded (car) plus app climate; doors car and app; sunroof car and app; detox (car) next to the app splash screen.
- MUST 9. Widget library, car and app matching, with a VW Group app inside a Bentley container.
- NICE 10. Benchmark do and don't (data-heavy home versus ours).

## Part 2
- MUST 11. Divider: two routes, the new standard (light and glass, authentic surfaces).
- MUST 12. Your mood boards and the exploration board, including a flat direction.
- MUST 13. Three app options side by side.
- MUST 14. Physical to digital: real material, then the abstracted surface, then the UI on it. Crystal (Torcal, credited), plus leather, wood and wool from your own photos.
- MUST 15. New direction screens: car home and app home on captured surfaces, light and glass, iOS and Android, contrast annotated, Ask Bentley orb (labelled as a stand-in).
- MUST 16. Sign-off flow diagram.
- NICE 17. Glass vs flat vs material comparison board.
