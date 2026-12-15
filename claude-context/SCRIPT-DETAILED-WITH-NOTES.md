# Detailed script with Jake's notes (exported from Google Doc 1rJ4G-kwjo..., 15 Dec 18:35)
Every SLIDE / Show / Animation line is a slide. Text in brackets and notes addressed to Claude are deck and screen instructions.

1. (0:00, 0:45)
SLIDE 1 - title slide


Title: Bentley Design System & Concept
Subtitle: Jake Rayner | Design Task etc 

Intro chat welcome, lots to go through in the time we have. 

SLIDE 2 - Bentley app as is and infotainment conti GT

When I was at Bentley, from 2018 to 2021, I created the first UX Playbook. Back then design systems weren't really a thing. You had UI kits within teams, but no central documentation and no single source of truth.
There was always a tussle between the brand guidelines and the in-car UI. They were pulling in different directions. 


My work on the app highlighted that, because it straddled the two worlds.
This task gave me the chance to show how I'd close that gap. 

SLIDE 3 - The Brief
2. The ask, and how I approached it (0:45, 1:00)
The ask was a single design system for the car, the web and mobile, aligned to the Brand Book. 


Then from it, an in-car home screen, an app landing page and a web page. The second part was a new concept from scratch.

SLIDE 4 - Process diagram, discovery, benchmarking, research > exploration > review and refine > final design

I didn't start in Figma. I started with discovery: the Brand Book, to understand the fundamentals, then an audit of the Bentley estate, the website, the app and the Torcal infotainment. Then benchmarking.
[CUT IF OVER] In reality I'd explore several directions with the team and put them in front of users. You have to fall off the edges to find out where the edges are. I've compressed that here, but you'll see the same shape later.
3. The gap today (1:45, 1:00)
SLIDE 5 - Brand/website white slide
The biggest challenge I faced, and I think you are aware - The Brand Book is built around light, and the website follows it. It's predominantly white.

SLIDE 6 - HMI dark slide
The HMI is black, as it should be. The car has to deal with glare, contrast and glanceability, and dark supports all of that. It's also a much more intimate experience, and it lets the Curation Engine come through.

SLIDE 7 - App website and HMI together showing difference
Then the app sits in the middle, with no dark mode, misaligned with the car it's a companion to.
So you've got three touchpoints that don't feel like the same Bentley. The biggest challenge was where to draw the alignment, while still letting each platform be styled for its job.
4. One system, three themes (2:45, 1:15)


Building the white version from the Brand Book is the easy part. The dark version is the hard part. Invert it and you get something flat that feels like a website, and nothing like the car.

SLIDE 8 - Design System 
So I built one design system with three themes: light, dark and glass. Underneath, it's one shared system: the variables, the type, the colour roles, the icons, the grid and how components behave. Each theme has a job. Light is the Brand Book: Bentley Green and Heritage White on white. Glass is how the car looks today, so it leads. Dark is the flat, accessible version: the dark slices on the web, and the fallback when someone turns off transparency on their phone.
SLIDE 9 - Car screen
Glass leads. The car uses glass. 
SLIDE 10 - App screen
The app uses glass by default to align to the car, and it follows the phone: phone in dark mode, you get glass; phone in light mode, you get light. The owner can override it. And if they turn on Reduce Transparency, it falls back to flat dark, so it's always readable.
SLIDE 11 - Website and Configurator screen
The web is built from slices, and each slice can be light, dark or glass, side by side. I've designed the existing web slices and some new slices using these styles, for desktop and mobile. I've also changed something I don't like on the live site today, the dark mode: it goes from nice textured glass into flat dark green slices that feel flat and out of character next to the glass.
SLIDE 12 - Curation engine screens using DS components, app and HMI and web slice that talks about them all aligned could show widgets too, im thinking a slice on the website talking about the curation engine that changes colour aligned to the HMI, the curation engine HMI screens, the app screen showing that the car is in refresh mode with the climate preconditioning turned on etc.
The Curation Engine works on top of every theme, in different use cases that are appropriate to each touchpoint. The mood changes the light and the accent, never the legibility.
5. The design system, live (4:00, 1:45)
SLIDE 13 - Design system walkthrough, website, Figma and link [LIVE DEMO: the site, then Figma, 90 seconds max] 
This is the design system I've built. It exists as a website and also in Figma for designers. Foundations, components, motion, photography and layout, so on. There's a matching Figma file, so it's a working file plus the documentation, and you can copy the code straight out. It becomes the Bible.

It's built fundamentals first: variables into controls, controls into components, components into screens. A big box of Lego bricks. And it's a two-way street: the people who use it also maintain it.

It's built to be used. Designers pull components in from the Figma assets panel and use them to design features, but can also maintain and add to the design system when needed if they develop new features and functionality. Figma MCP connections and agents help with this and build the components in code on the web design system. Because the components exist in code, developers and agents can build prototypes from the real thing as mentioned last week. [CUT IF NO PROTOTYPES] That's how the prototypes you'll see shortly were made.


Motion has one set of timings across car, app and web. 

The app follows native iOS and Android patterns. 

Widgets are universal, can work across app and car where appropriate and feel aligned. 



Everything in the design system has been audited against the Brand Book.
6. Task one: the screens (5:45, 1:45)
SLIDE 14 - Overview of designs built from DS  [SHOW the wireframe first, then the design.] toggle through them over a number of slides, general rule for the deck is more slides to toggle through designs is ok better than trying to squeeze them in and make them too small, also good to show them insitu on the car mockup not just as squares 
Here are the screens from that system.

Show a template view for this before we show it populated
The home screen is two zones. Above the crease is the hero, and the owner chooses what goes there: the 3D car, dials and watch faces, a detox zone, a photo gallery. Below it is a widget zone, customisable from a library of widgets aligned to the app as mentioned. The driver display, the Kombi, uses the same system: the same dials, telltales and mode light, kept simple because it's read at a glance. [DECK NOTE: show the Kombi with the head unit, in the car mockup] 

Show app and HMI climate screen together 
Climate is status only in the car, because the controls are physical, but I've shown a view that expands that in order to align with the app screen for controlling the climate and curation mood and nothing straddles the crease.

Show car render home screen + charging screen
Around the car render view, sit the controls that act on it: doors, frunk, boot, lowering for loading, the sunroof, and the charge port, which takes you straight into the charging screen. These can also be customised to the owner's requirements. After 30 seconds they step back to a rest view of the owner’s choice: be that still the car render in the mode/curation environment, a clock and a photo, or just the time. [CUT IF OVER] The tabs to enter the larger view for nav, or media, or CarPlay sit along the top edge for a reason: there’s something to rest your fingers on, so your arm isn’t floating while you tap.- I believe this is why you placed them there

A lot of the market fills the home screen with data. One of Bentley's core principles is that technology has to add value, e.g. no passenger display. I've tried to stick to that principle here too. 
Web screens next to light app maybe?
The app works the same way, with the same widgets. And when I say web, I mean the website and the configurator. The web components are built for heavy photography, and for technical detail alongside the story.
[DEMO OR ANIMATION] App and car side by side: change the drive mode and the light follows. Send a destination or a song from the app and it lands in the car.
7. Same feature, car and app (7:30, 0:45)
The same features run through both, so they feel like one product. 
Animation of climate 
Climate: expand the climate bar in the car to reveal the full climate screen, and the app has the same controls. 
Animation of door control 
Doors and sunroof: the same screen on the same 3D car, in both. 
Animation of Detox mode and Splash screen when app opens
And the Bentley B on the app's splash screen is the same B on the car's detox screen. Small, but that's what makes it feel like one Bentley.

Animation of setting car home screen widgets on app and it applying to car with swish animations 
And you set the car up from the app: arrange the car’s home screen on your phone at home, not in the driver’s seat.
Owners can add, remove and reorder widgets across the car and the app. Colour, type and material stay fixed, apart from the drive modes, where the light follows the mode. 


Animation of calendar screen pushing location from appointment to car
The app links to your calendar, so when you get in, the next destination is already at the front of the home screen.
SLIDE - Ask Bentley and Curation preconditioning, app and car
Ask Bentley, the AI assistant, does real work. Tell it you need to be somewhere by ten, and it sorts the route and the charging. Over time it learns how you use the car, which mood you pick and when, and starts to do it for you.
Preconditioning becomes preconditioning the Curation Engine: the right temperature, light and music waiting when you get in, set from the app. [CUT IF OVER] And as a proposal, the car becomes a wearable you don’t have to wear, with your wellbeing data feeding into your health app.

Apps screen, in car and also in app where you can download group apps 
Like the Porsche App Centre on the same platform, owners add group apps by category: music, video, gaming, smart home. The range varies by market, especially in China. Those apps sit inside our containers and use our variables. We're a partner on the shared platform, not a reskin at the end.

SLIDE ON SYNERGIES AND PORSCHE ALIGNMENT
The widgets and 3D car approach matches the Cayenne Electric, which sits on the same VW Group platform as the Torcal: PPE, Premium Platform Electric. It also follows leading industry trends from the likes of Li Auto, so it's group-aligned and industry-proven.

SLIDE SHOWING RENDER SCREENS
I've tried my best to simulate the render driven approach using public assets, but in reality the whole experience relies on a competent render pipeline that's true to the customer's spec and model details, or at worst case uses generic renders that can move and rotate and have cameras placed in a 3D environment to create the animations for all the different screens across the app and car and website. 

And it's render driven: open a door, aim the air, check tyre pressure, charge status, all visuals of the car itself. Here the renders are stand-ins. In reality we'd take the CAD from the design team.

Overview of all app and hmi and web screens, built from design system, maybe tiles loads of screens together this one can be out of the interior mockup 
It all feels like one experience, built on the principles set out in the design system.
Part 2: future design direction
9. A new standard (9:15, 0:45)
That's part one.
The brief asked for two things: a design system, car app and website design based on the current brand book, and for some concepts setting a new direction. 

I've approached this as a development on top of what I've just showed. I explored 4 new UI themes built on authentic surfaces, inspired and captured from the real materials in Bentley's cabins. [Inspiration: Bentley's Extraordinary Materials page] 
SLIDE - Glass app and car screen 
Bentley Glass. Ask Bentley comes out of the same material: an orb of glass and light when you speak.
SLIDE - Metal and Stone app and car screen 
Metal & Stone
SLIDE - Wood and Copper app and car screen 
Wood and Copper
SLIDE - Flat Design app and car screen 
Flat Design

At this level, the product, the UI, design system and brand stop pulling apart and work as one Bentley. Light and glass are the two themes; text passes accessibility contrast in both.
10. Exploring (10:00, 1:15)
SLIDE PER MOOD BOARD WITH TITLE IN THE MIDDLE
I made my own mood boards from my research into Bentley and explored: frosted glass, chrome, prism light, cut crystal and the knurled effect; brushed metal and stone; wood veneer with copper; and flat, as the control. 

SLIDE overview of designs across all themes
Many of the iterations I explored were too much, there is a subtlety to this that makes or breaks it: too heavy is busy on a screen, which is not good for a driving environment and doesn't feel Bentley.
SLIDE - Surface options in situ: the shortlisted card surfaces per direction (Figma 979-15956) on the same car and app screens, side by side
For each direction I tried different card surfaces: clear, frosted, tinted, with and without a fine edge, and put them on real screens before choosing. The difference between right and wrong is a few percent of opacity. 

SLIDE - FLAT DESIGNS
Flat is calmer, but the new tech brands from China and America already use flat a lot and it's more associated with mass market EVs, so flat alone doesn't make Bentley different. 

What Bentley has that they don't is its rich use of material and heritage. The glass, the wood, this is where the future direction for Bentley should focus. 

SLIDE - glass designs more of 
If I was to choose one, I would go with glass. But the exploration and review process that I mentioned should be much more intricate and detailed than what I have had chance to do in the past week, so I don't want to rule other options out. 

SLIDE - Bentley glass on app aligned to iOS glass, vs making iOS aligned to ours so its all consistent side by side app screens 
For the app, there is a consideration around the native platform glass: it's iOS only, and there are ways to harmonise the Bentley glass with the iOS glass, if not customise it to align to our glass. 

11. Authentic surfaces (11:15, 1:15)
SLIDE - images of bentley capture process and partners and captures etc , can be multiple slides 
Bentley has already proved this. For the Torcal's display graphics, the team worked with Cumbria Crystal on hand-cut crystal and filmed light through it. Real footage, not animation.


I'd make that a process. Develop the physical surfaces with the people who make the cabin materials. Capture them: light them, photograph them, film them. Turn them into digital materials in the design system. Then build the UI on top, in the car and the app.


12. Making it real (12:30, 1:15)
In reality, this runs through forums, not inboxes. A regular design forum where brand, HMI, engineering, digital and retail review the work together, so stakeholders align early and senior leadership is brought along for buy-in, not just sign-off. Inside the team, design reviews and critique before anything goes out. Engineering confirms the technology can support it, while design keeps pushing the art of the possible. It has to work at every touchpoint, including the dealership, where the configurator and showroom screens carry the same system. And the material experts are part of it, so the captured surfaces match the real cabin.
Delivery is aligned too. Features are validated before vehicle launches and marketing activations, and over-the-air updates land at the same time as the matching app release, so the car and the app never disagree. The car stays on a version for a model cycle, while the app and web move faster.
Customisation brings real risks: more to test, distraction, support, brand drift. That's why it's content, not brand.
Critical analysis: I've been ambitious, and a week isn't enough to do this properly. Glass is harder to build and test than flat, and the render pipeline is a dependency the design team doesn't control. What's missing is the process around it: deeper benchmarking, living with the cars, more prototyping, testing with owners, reviewing feasibility and constraints with technical stakeholders, and aligning with the teams who own the rest of the Bentley identity.
On AI: I used it to move faster, for assets, batch work and building the prototypes, not for the ideas. The car renders, the Ask Bentley orb and the material backgrounds are AI-generated stand-ins, because I don't have the CAD or a capture room at home. In real life they'd be the 3D model and real captured surfaces. With more time, I'd test with owners, check glanceability in a real car, and capture real surfaces properly.
13. Close (13:45, 0:15)
To close where I started: the playbook and the car have always pulled apart. My answer is one system where product and brand shape each other, and a capture process that keeps bringing Bentley's real materials onto the screen. Thank you.