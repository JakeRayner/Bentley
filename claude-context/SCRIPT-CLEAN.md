# Clean script: spoken words and NEXT SLIDE cues (exported from Google Doc 1Qtwjp8x..., 15 Dec 18:35). This sets the deck order.

Bentley 16 Dec: script only
Green = click to the next slide. Grey italic = cut if over time. The working version with deck notes is the other doc.
1. Intro
0:00 to 0:45
▸ SLIDE: Title
Thanks for having me back. There's a lot to get through, so I'll get going.
▸ NEXT SLIDE: The Bentley app and the Continental GT infotainment
When I was at Bentley, from 2018 to 2021, I created the first UX Playbook. Back then design systems weren't really a thing. You had UI kits within teams, but no central documentation and no single source of truth.
There was always a tussle between the brand guidelines and the in-car UI. They were pulling in different directions.
My work on the app highlighted that, because it straddled the two worlds. This task gave me the chance to show how I'd close that gap.
2. The ask, and how I approached it
0:45 to 1:45
▸ NEXT SLIDE: The brief
The ask was a single design system for the car, the web and mobile, aligned to the Brand Book.
Then from it, an in-car home screen, an app landing page and a web page. The second part was a new concept from scratch.
▸ NEXT SLIDE: Process
I didn't start in Figma. I started with discovery: the Brand Book, to understand the fundamentals, then an audit of the Bentley estate, the website, the app and the Torcal infotainment. Then benchmarking.
In reality I'd explore several directions with the team and put them in front of users. You have to fall off the edges to find out where the edges are. I've compressed that here, but you'll see the same shape later.
3. The gap today
1:45 to 2:45
▸ NEXT SLIDE: Brand and website, light
The biggest challenge, and I think you're aware of it: the Brand Book is built around light, and the website follows it. It's predominantly white.
▸ NEXT SLIDE: The HMI, dark
The HMI is black, as it should be. The car has to deal with glare, contrast and glanceability, and dark supports all of that. It's also a much more intimate experience, and it lets the Curation Engine come through.
▸ NEXT SLIDE: Website, app and HMI together
Then the app sits in the middle, with no dark mode, misaligned with the car it's a companion to.
So you've got three touchpoints that don't feel like the same Bentley. The challenge was where to draw the alignment, while still letting each platform be styled for its job.
4. One system, three themes
2:45 to 4:00
Building the white version from the Brand Book is the easy part. The dark version is the hard part. Invert it and you get something flat that feels like a website, and nothing like the car.
▸ NEXT SLIDE: Design system, three themes
So I built one design system with three themes: light, dark and glass. Underneath, it's one shared system: the variables, the type, the colour roles, the icons, the grid and how components behave.
Each theme has a job. Light is the Brand Book: Bentley Green and Heritage White on white. Glass is how the car looks today, so it leads. Dark is the flat, accessible version: the dark slices on the web, and the fallback when someone turns off transparency on their phone.
▸ NEXT SLIDE: Car screen
Glass leads. The car uses glass.
▸ NEXT SLIDE: App screen
The app uses glass by default to align to the car, and it follows the phone: phone in dark mode, you get glass; phone in light mode, you get light. The owner can override it. And if they turn on Reduce Transparency, it falls back to flat dark, so it's always readable.
▸ NEXT SLIDE: Website and configurator
The web is built from slices, and each slice can be light, dark or glass. I've designed the existing web slices and some new ones in these styles, for desktop and mobile. I've also changed something I don't like on the live site today, the dark mode: it goes from nice textured glass into flat dark green slices that feel out of character next to the glass.
▸ NEXT SLIDE: Curation Engine across car, app and web
The Curation Engine works on top of every theme, in the way that suits each touchpoint. The mood changes the light and the accent, never the legibility.
5. The design system, live
4:00 to 5:45
▸ NEXT SLIDE: Design system. SWITCH TO LIVE DEMO: the site, then Figma. 90 seconds max.
This is the design system I've built. It exists as a website, and in Figma for designers. Foundations, components, motion, photography, layout. The Figma file is the working file, the site is the documentation, and you can copy the code straight out. It becomes the Bible.
It's built fundamentals first: variables into controls, controls into components, components into screens. A big box of Lego bricks. And it's a two-way street: the people who use it also maintain it.
Designers pull components in from the Figma assets panel to design features, and add to the system when they develop something new. Figma MCP connections and agents help with this, and build the components in code on the design system site. Because the components exist in code, developers and agents can build prototypes from the real thing.
That's how the prototypes you'll see shortly were made.
Motion has one set of timings across car, app and web. The app follows native iOS and Android patterns. Widgets are universal: they work across app and car where it makes sense. And everything in the system has been audited against the Brand Book.
▸ BACK TO THE DECK
6. Task one: the screens
5:45 to 7:30
▸ NEXT SLIDE: Home screen template
Here are the screens from that system. The home screen is two zones. Above the crease is the hero, and the owner chooses what goes there: the 3D car, dials and watch faces, a detox zone, a photo gallery. Below it is a widget zone, customisable from a library of widgets aligned to the app.
▸ NEXT SLIDE: Home screen and Kombi, in the car
The driver display, the Kombi, uses the same system: the same dials, telltales and mode light, kept simple because it's read at a glance.
▸ NEXT SLIDE: Climate, car and app
Climate is status only in the car, because the controls are physical. But I've shown a view that expands it, to line up with the app's climate and curation controls, and nothing straddles the crease.
▸ NEXT SLIDE: Car render home and charging
Around the car render sit the controls that act on it: doors, frunk, boot, lowering for loading, the sunroof, and the charge port, which takes you straight into the charging screen.
▸ NEXT SLIDE: Customising the controls
These can be customised to the owner's needs.
▸ NEXT SLIDE: Rest states
After 30 seconds they step back to a rest view of the owner's choice: the car render in the mode's light, a clock and a photo, or just the time.
▸ NEXT SLIDE: Media, CarPlay and nav
The tabs for nav, media and CarPlay sit along the top edge for a reason: there's something to rest your fingers on, so your arm isn't floating while you tap. I believe that's why you put them there.
A lot of the market fills the home screen with data. One of Bentley's principles is that technology has to add value, which is why there's no passenger display. I've tried to stick to that here too.
▸ NEXT SLIDE: App and web
The app works the same way, with the same widgets. And when I say web, I mean the website and the configurator. The web components are built for heavy photography, and for technical detail alongside the story.
▸ NEXT SLIDE: Demo or animation, app and car side by side
Change the drive mode and the light follows. Send a destination or a song from the app, and it lands in the car.
7. Same feature, car and app
7:30 to 9:15
The same features run through both, so they feel like one product.
▸ NEXT SLIDE: Climate
Expand the climate bar in the car to reveal the full climate screen, and the app has the same controls.
▸ NEXT SLIDE: Doors and sunroof
Doors and sunroof: the same screen on the same 3D car, in both.
▸ NEXT SLIDE: Detox and splash
The Bentley B on the app's splash screen is the same B on the car's detox screen. Small, but that's what makes it feel like one Bentley.
▸ NEXT SLIDE: Set the car up from the app
And you set the car up from the app: arrange the car's home screen on your phone at home, not in the driver's seat. Owners can add, remove and reorder widgets across the car and the app. Colour, type and material stay fixed, apart from the drive modes, where the light follows the mode.
▸ NEXT SLIDE: Calendar to car
The app links to your calendar, so when you get in, the next destination is already at the front of the home screen.
▸ NEXT SLIDE: Ask Bentley and preconditioning
Ask Bentley, the AI assistant, does real work. Tell it you need to be somewhere by ten, and it sorts the route and the charging. Over time it learns how you use the car, which mood you pick and when, and starts to do it for you.
Preconditioning becomes preconditioning the Curation Engine: the right temperature, light and music waiting when you get in, set from the app.
And as a proposal, the car becomes a wearable you don't have to wear, with your wellbeing data feeding into your health app.
▸ NEXT SLIDE: Apps, car and app
Like the Porsche App Centre on the same platform, owners add group apps by category: music, video, gaming, smart home. The range varies by market, especially in China. Those apps sit inside our containers and use our variables. We're a partner on the shared platform, not a reskin at the end.
▸ NEXT SLIDE: Synergies
The widgets and 3D car approach matches the Cayenne Electric, which sits on the same VW Group platform as the Torcal: PPE, Premium Platform Electric. It also follows industry leaders like Li Auto, so it's group-aligned and industry-proven.
▸ NEXT SLIDE: Renders
It's render driven: open a door, aim the air, check tyre pressure, charge status, all shown on the car itself. I've simulated that with stand-in renders. In reality it relies on a render pipeline that's true to the customer's spec, or at least generic renders we can rotate and place cameras around, to animate every screen across the car, app and website. We'd take the CAD from the design team.
▸ NEXT SLIDE: Everything together
It all feels like one experience, built on the principles in the design system. That's part one.
8. Part 2: a new standard
9:15 to 10:00
▸ NEXT SLIDE: Part 2
The second part of the brief asked for a new direction. I've approached it as a development of what I've just shown, not a tangent. I explored four UI themes built on authentic surfaces, captured from the real materials in Bentley's cabins.
▸ NEXT SLIDE: Glass
Bentley Glass. Ask Bentley comes out of the same material: an orb of glass and light when you speak.
▸ NEXT SLIDE: Metal and Stone
Metal and Stone.
▸ NEXT SLIDE: Wood and Copper
Wood and Copper.
▸ NEXT SLIDE: Flat
And Flat. At this level, product, UI, design system and brand stop pulling apart and work as one Bentley. Light and glass are the two themes, and text passes accessibility contrast in both.
9. Exploring
10:00 to 11:15
▸ NEXT SLIDE: Mood boards (one per slide)
I made my own mood boards from my research into Bentley: frosted glass, chrome, prism light, cut crystal and the knurled effect; brushed metal and stone; wood veneer with copper; and flat, as the control.
▸ NEXT SLIDE: All directions together
Many of my iterations were too much. There's a subtlety that makes or breaks it: too heavy is busy on a screen, which isn't good for driving and doesn't feel Bentley. [▸ NEXT SLIDE: Surface options in situ] For each direction I tried different card surfaces: clear, frosted, tinted, with and without a fine edge, and put them on real screens before choosing. The difference between right and wrong is a few percent of opacity.
▸ NEXT SLIDE: Flat
Flat is calmer, but the new tech brands from China and America already use flat a lot, and it's associated with mass market EVs. Flat alone doesn't make Bentley different. What Bentley has that they don't is its material and heritage. That's where the future direction should focus.
▸ NEXT SLIDE: More glass
If I had to choose one, I'd go with glass. But the exploration and review should be much more detailed than I've had time for this week, so I don't want to rule the others out.
▸ NEXT SLIDE: Bentley glass and iOS glass
On the app there's a consideration around native glass: it's iOS only. We can harmonise Bentley glass with iOS glass, or customise it to align to ours.
10. Authentic surfaces
11:15 to 12:30
▸ NEXT SLIDE: Capture process
Bentley has already proved this. For the Torcal's display graphics, the team worked with Cumbria Crystal on hand-cut crystal and filmed light through it. Real footage, not animation.
I'd make that a process. Develop the physical surfaces with the people who make the cabin materials. Capture them: light them, photograph them, film them. Turn them into digital materials in the design system. Then build the UI on top, in the car and the app.
11. Making it real
12:30 to 13:45
▸ NEXT SLIDE: Making it real
In reality, this runs through forums, not inboxes. A regular design forum where brand, HMI, engineering, digital and retail review the work together, so stakeholders align early and senior leadership is brought along for buy-in, not just sign-off. Inside the team, design reviews and critique before anything goes out. Engineering confirms the technology can support it, while design keeps pushing the art of the possible. It has to work at every touchpoint, including the dealership, where the configurator and showroom screens carry the same system. And the material experts are part of it, so the captured surfaces match the real cabin.
Delivery is aligned too. Features are validated before vehicle launches and marketing activations, and over-the-air updates land at the same time as the matching app release, so the car and the app never disagree. The car stays on a version for a model cycle, while the app and web move faster.
Customisation brings real risks: more to test, distraction, support, brand drift. That's why it's content, not brand.
▸ NEXT SLIDE: Critical analysis and AI
Critical analysis: I've been ambitious, and a week isn't enough to do this properly. Glass is harder to build and test than flat, and the render pipeline is a dependency the design team doesn't control. What's missing is the process around it: deeper benchmarking, living with the cars, more prototyping, testing with owners, reviewing feasibility and constraints with technical stakeholders, and aligning with the teams who own the rest of the Bentley identity.
On AI: I used it to move faster, for assets, batch work and building the prototypes, not for the ideas. The car renders, the Ask Bentley orb and the material backgrounds are AI-generated stand-ins, because I don't have the CAD or a capture room at home. In real life they'd be the 3D model and real captured surfaces. With more time, I'd test with owners, check glanceability in a real car, and capture real surfaces properly.
12. Close
13:45 to 14:00
▸ NEXT SLIDE: Thank you
To close where I started: the playbook and the car have always pulled apart. My answer is one system where product and brand shape each other, and a capture process that keeps bringing Bentley's real materials onto the screen. Thank you.