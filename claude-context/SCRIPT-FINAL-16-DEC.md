FIRST SLIDE - Title

Hi both, hope you're well. Thanks for having me back. There's a lot to get through, so I'll get going.

NEXT SLIDE - Old My Bentley app and the Continental GT

When I was at Bentley, from 2018 to 2021, I created the first UX Playbook, to bring consistency to the many internal and external apps. Back then design systems weren't really a thing. There were UI kits within teams, but no central documentation beyond the brand guidelines.

And there was always a tussle between the brand guidelines and the in-car UI. My work on the My Bentley app highlighted that, because it straddled the brand and the car. The app was owned by Sales and Marketing, along with the website, so it followed the brand guidelines.

This task gave me the chance to pick that back up, with the car in mind too: to align all the touchpoints, and put a design system in place to keep them consistent.

NEXT SLIDE - The brief

The ask was a single design system for the car, the web and mobile, aligned to the Brand Book. Then from it, an in-car home screen, an app landing page and a web page. The second part was a new concept from scratch.

NEXT SLIDE - Process diagram

I didn't start in Figma. I started with discovery.

NEXT SLIDE - Benchmarking and Brand Book collage

A deep dive into the Brand Book, to immerse myself in the brand again, along with concept work like the EXP 100 GT and EXP 15. Then an audit of the website, the app and the Torcal infotainment. Then benchmarking: competitors in our sector, as well as tech-led and premium brands.

In reality, I wouldn't jump to a definition this quickly. I'd explore several directions with the team, and get feedback from users and stakeholders first. You have to fall off the edges to find out where the edges are.

NEXT SLIDE - Wall of Figma exploration

I've compressed that process for this task, but I've still done a lot of exploration, with my own reviews along the way, to get to this point.

NEXT SLIDE - Live website, mostly white

The biggest challenge, and I think you're aware of it: the Brand Book is built around a light theme, and the website and app follow it. They're predominantly white, and they don't align with the dark UI in the car.

NEXT SLIDE - Torcal head unit

The HMI is dark, as it should be. The car has to deal with glare, contrast and glanceability, and dark supports all of that. It's also a much more intimate experience, it lets the Curation Engine come through, and it feels more Bentley.

NEXT SLIDE - Website, app and HMI side by side

So the app sits in the middle: no dark mode, and out of step with the car it's a companion to.

The question was where to draw the alignment, while still letting each platform do its own job. The light version, straight from the Brand Book, is the easy part. I've looked at the HMI in light too. It needs more exploration, but the option to align is there if we choose it.

The dark version is the hard part. Invert the Brand Book and you get something flat that feels like a website, and nothing like the car.

NEXT SLIDE - Light and dark themes

So I built one design system with two themes, light and dark. Underneath, it's one shared system: the variables, the type, the colour roles, the icons, the grid and how components behave.

Each theme has a job. Light is the Brand Book: Bentley Green and Heritage White on white. Dark aligns to the car, and it leads. Bentley is a car company: the product is the centrepiece, so it should lead.

NEXT SLIDE - Car home in dark

Dark leads. The car uses dark.

NEXT SLIDE - App home in dark, light and flat

The app uses dark by default to align to the car, but it also follows the phone: phone in dark mode, you get the dark app; phone in light mode, you get light. Like most apps, the owner can override that in settings.

Quite a few people don't like the glass on iOS, so there's a flat dark fallback when someone turns on Reduce Transparency, on iOS and Android. It's always readable. And because the components exist, we could offer the same option in the car.

NEXT SLIDE - Web and configurator, light and dark

The web is built from slices, and each slice can be light, dark or flat dark. I've designed the existing web slices and some new ones in these styles, for desktop and mobile.

NEXT SLIDE - Curation Engine on the HMI

The Curation Engine works on top of every theme, in the way that suits each touchpoint. The mood changes the light and the accent, never the legibility.

NEXT SLIDE - Curation in the app and on the web

It shows in the app and on the web too: on the website, where it explains the Curation Engine, and in the app, where you set the mode the car will be in, remotely.

SWITCH TO DEMO - Design system site, then Figma

This is the design system I've built. It exists as a website, and in Figma for designers: foundations, components, motion, photography and layout. The Figma file is the working file, the site is the documentation, and you can copy the code straight out. It becomes the Bible.

It's built fundamentals first: variables into controls, controls into components, components into screens. A big box of Lego bricks. And it's a two-way street: the people who use it also maintain it.

Designers pull components from the Figma assets panel, and add to the system when they make something new. Figma MCP and agents build those components in code on the site, so developers can prototype with the real thing.

Motion has one set of timings across car, app and web. The app follows native iOS and Android patterns. Widgets are universal: they work across the app and the car where it makes sense. And everything in the system has been audited against the Brand Book.

BACK TO THE DECK - Alignment across platforms

NEXT SLIDE - Home wireframe, then the design

Here are the screens from that system. The home screen has two zones. Above the crease is the hero, and the owner chooses what goes there: the 3D car by default, dials and watch faces, a detox zone or a photo gallery. Below it is a widget zone, customisable from a library of widgets aligned to the app.

NEXT SLIDE - Head unit and Kombi in the car

The driver display, the Kombi, uses components from the same system: the dials, icons, telltales and so on. I haven't gone too far into it today, for the sake of time.

NEXT SLIDE - Climate, car and app

I've shown a view that expands the climate strip to a full screen, and how it aligns with the app's climate and curation controls.

NEXT SLIDE - Car controls, then charging

Around the car render sit the controls that act on it: doors, frunk, boot, lowering for loading, the sunroof, and the charge port, which takes you straight into the charging screen.

NEXT SLIDE - Choosing the controls

These can be customised to the owner's needs.

NEXT SLIDE - Home layouts and rest views

After 30 seconds, the screen steps back to a rest view of the owner's choice: the car render in the mode's light, a clock and a photo, or just the time.

NEXT SLIDE - Media, CarPlay and nav

The tabs for nav, media and CarPlay sit along the top edge for a reason: there's something to rest your fingers on, so your arm isn't floating while you tap. I believe that's why you put them there.

A lot of the market fills the home screen with data. One of Bentley's principles is that technology has to add value, which is why there's no passenger display. I've tried to stick to that here, while still letting the owner customise it. The widget library can keep growing, with app updates and over-the-air updates to the HMI.

NEXT SLIDE - Light app and web pages

The app works the same way, with the same widgets. And when I say web, I mean the website and the configurator. The web components are built for heavy photography, and for technical detail alongside the story.

NEXT SLIDE - Detox screen and app splash

The Bentley B on the app's splash screen is the same B on the car's detox screen. Small, but that's what makes it feel like one Bentley.

NEXT SLIDE - Cayenne Electric and Li Auto

The widget and 3D car approach lines up with two things. First, the Cayenne Electric, which sits on the same VW Group platform as the Torcal: PPE, the Premium Platform Electric. Porsche uses a similar design system, widget and render approach.

Second, my benchmarking: this widget approach follows industry leaders like Li Auto and Lucid. So it's group-aligned and industry-proven.

NEXT SLIDE - Car render views

A big part of the experience is a UI driven by the vehicle render: open a door, set the fan direction, check tyre pressure or charge status, all shown on the car itself.

I've simulated that with stand-in renders. In reality it needs a render pipeline from the design team's CAD, true to the customer's spec, so every screen can animate across the car, app and website.

NEXT SLIDE - All the Part 1 screens

Principles, brand identity, a design system framework, and the logic of how it applies to every platform. That's part one.

NEXT SLIDE - Part 2 opener

The second part of the brief asked for a new direction. I've approached it as a development of what I've just shown, not a tangent. I've explored three UI themes built on authentic surfaces, inspired by real materials.

NEXT SLIDE - Mood boards

I made my own mood boards from my research into Bentley: frosted glass, chrome, prism light, cut crystal and the knurled effect; brushed metal and stone; and wood veneer with copper.

NEXT SLIDE - The three directions

Many of my explorations looked cheap or were too much. There's a subtlety that makes or breaks it: too heavy is busy on a screen, which isn't good for driving and doesn't feel Bentley.

I also considered how these digital surfaces sit with the physical surfaces in the car, so they support them rather than clash. A car could unlock a digital material in the infotainment only if it's specced with the real one.

NEXT SLIDE - Card surface options

For each direction I designed many card surfaces: clear, frosted, tinted, with and without a fine edge. I viewed them on real devices in different environments before taking the car and app screens further.

NEXT SLIDE - More glass

If I had to choose one, I'd go with glass. From what I understand, it's a leading part of Bentley's strategy, and I'd love to explore it further, developing the dark theme into Bentley glass.

But I'm still curious about the others, like light through thin veneer, or leather, or carbon for the supersports cars. It needs more exploration than a week allows, so I don't want to rule them out too early.

NEXT SLIDE - Bentley glass and iOS glass

On the app, there's a consideration around native glass: it's iOS only. We can harmonise Bentley glass with iOS glass, or customise it to align with ours, while still following the platform's principles.

NEXT SLIDE - Torcal and Cumbria Crystal

I'm leaning into an approach Bentley already uses, with a broader digital view. For the Torcal's display graphics, the team worked with Cumbria Crystal on hand-cut crystal and filmed light through it. Real footage, not animation.

I'd build that process into the design system: develop the physical surfaces and textures with these expert partners, alongside the experienced people in the factory who curate and work with the materials.

For example, the particles in Comfort mode could be captured for real: bubbles dropped into water in a dark room, behind orange light. Those bubbles become the circle around the back arrow, and the particles in the car. It would look amazing, and it's relatively easy to do.

Materials are a big part of Bentley's heritage and its future. Capture them, turn them into materials in the design system, then build the UI on top.

NEXT SLIDE - Ways of working

Today has focused on UI and alignment, but there's a broader side of UX I'd bring too: gathering requirements from stakeholders and functional owners, testing with users and owners, and working in sprints with developers to deliver the designs.

Alongside that, a regular design forum, where brand, HMI, engineering, digital and retail review the work together, so leadership is brought along for buy-in, not just sign-off. Engineering confirms what the technology can support, while design keeps pushing the art of the possible.

That's the balance I think I'm good at: knowing when to explore, when to put a systems hat on, and when to align and present.

And delivery is aligned: over-the-air updates land with the matching app release, so the car and the app never disagree.

NEXT SLIDE - Critical analysis and AI

Critical analysis: I've been ambitious, and hopefully you've got a flavour of what I can bring to Bentley. I wanted to prototype more, but didn't get the chance, and as I've said, there's a lot more I could have gone into.

On AI: I used it to move faster, and for images that illustrate my points where I'd normally use real ones. I know real, not AI, is key to Bentley. I wanted to capture glass for real, but didn't want to get sidetracked.

Claude is a key part of my process now: batch work, prototypes and exploring at pace. Delivery cycles are speeding up, and China is accelerating that. But the ideas are mine. AI is a tool.

NEXT SLIDE - Thank you, Q&A

Thank you. Happy to take any questions.
