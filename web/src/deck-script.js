// The talk, slide by slide: one source for the deck's speaker notes (N in the deck) and for deck/script.md.
// `say` is spoken. `demo` is what to show live. `check` is for the owner to confirm before saying it.
export const SCRIPT = [
  {
    title: 'Bentley Design System', time: '0:30',
    say: [
      'Thanks for having me back. Before I start, a bit of context.',
      'When I was at Bentley back in 2018-21, when I created the first UX Playbook, there was always a tussle between the brand playbook and the in-car UI. They were pulling in different directions.',
      'This task gave me the chance to work out how I’d close that gap, so that’s the story I’m going to walk you through.',
      'It’s in two parts. First the design system and the screens that come from it. Then the future design direction.',
    ],
  },
  {
    title: 'The ask, and how I approached it', time: '1:15',
    say: [
      'The ask was to create a single design system for all areas of the business, covering the car, the web and mobile, aligned to the Bentley Brand Book. Then, from that system, an in-car home screen, an app landing page and a web page. The second part was a concept from scratch.',
      'In reality, I wouldn’t start in Figma. I’d start with discovery. So the first thing I did was research the Brand Book, to fully understand the fundamentals, because a design system should feed from the brand guidelines.',
      'Then I audited the Bentley estate: the website, the app and the Torcal infotainment.',
      'In real life I’d explore several directions with the brand team and put them in front of users. You never knock out one version straight away. I’ve compressed that here, but you’ll see the same shape: I explored, I picked, and I’ll tell you why.',
    ],
  },
  {
    title: 'The gap today', time: '1:15',
    say: [
      'The issue, and I think you know it already. The Brand Book is built around light, and the website follows it. It’s predominantly white.',
      'The HMI is predominantly black, as it should be. It’s dark for glare and for night driving, and I don’t think we should be suggesting a light car any time soon. Dark is also a much more intimate experience, and it lets things like the Curation Engine come through.',
      'Then you’ve got the app, sat in the middle, with no dark mode at all.',
      'So you’ve got three touchpoints that don’t feel like the same Bentley. The biggest challenge was where to draw the alignment.',
      'Building the white version from the Brand Book is the easy part. The dark version is the hard part. If you just invert it, you get something flat that feels like a website. That isn’t where the industry is going, and it isn’t where Bentley is going.',
    ],
  },
  {
    title: 'One design system, three themes', time: '1:30',
    say: [
      'So here’s what I built. One design system with three themes: light, dark and glass.',
      'Underneath, it’s one shared system: the variables, the type, the colour roles, the icons, the grid and how components behave. That never changes.',
      'On top, each platform has the theme that is optimised for it. Light comes straight from the Brand Book, for the web and the app. Dark is there for the app and for the darker parts of the web. Glass is dark only, and it’s where the car is today.',
      'You don’t want to force the HMI to be white, and you don’t want to force the website to be black.',
      'The brand carries through all three. Same typeface, same icons, same green, so dark doesn’t feel like a plain inversion.',
    ],
  },
  {
    title: 'The design system: everything in one place', time: '1:45',
    say: [
      'This is the design system, and it’s all in one place. Foundations, components, motion, photography and layout.',
      'There’s a matching Figma file, so it’s a working level file plus the documentation, and you can copy the code straight out. It becomes the Bible.',
      'It’s built fundamentals first. Variables nest into controls, controls into components, components into screens. It’s a big box of Lego bricks.',
      'And it’s a two-way street: the people who use it also maintain it.',
      'I also audited my own first pass against the Brand Book and fixed the places where I’d broken it, because a design system is only as good as its rules.',
      'Let me show you it live.',
    ],
    demo: 'The design system site. Switch light, dark and glass. Show one component across all three. Copy the code. Show the matching Figma page.',
    check: ['Name the real thing you fixed after your own audit (the other draft used icon colours not matching their labels).'],
  },
  {
    title: 'Task one: the screens', time: '2:00',
    say: [
      'Here are the three screens from that system.',
      'The in-car home puts the car at the centre, with only what matters around it: navigation, range, what’s playing and Ask Bentley. Climate is shown as status, because the controls are physical. Nothing straddles the crease of the screen.',
      'I was deliberate about how much goes on it. A lot of the market fills the home screen with data: tyre temperatures, steering angles, trip stats twice over. Technology has to add value, so I’ve kept it calm.',
      'The app landing page and the web page come from exactly the same components.',
    ],
    demo: 'The in-car prototype. Change the drive mode and show the light follow it. Then the app and the web page.',
  },
  {
    title: 'Customise the content, not the brand', time: '0:45',
    say: [
      'Customisation follows one rule: customise the content, not the brand.',
      'Owners can add, remove and reorder widgets from a library. Colour, type and material stay fixed, apart from the drive modes, where the light follows the mode.',
      'That protects the brand and still gives owners control.',
      'Shared VW Group apps sit inside our containers and use our variables. We’re a partner on the shared platform, not a reskin at the end.',
    ],
  },
  {
    title: 'Future design direction', time: '1:00',
    say: [
      'Part two: future design direction. This is my honest view.',
      'I’ve built what you asked for, and it works. But the gap between a light brand and a dark car is still there. So I’d go one step further: make dark the lead across every platform, with a light equivalent for the app and the web where it’s needed.',
      'This is where I think product should shape the brand as much as the brand shapes the product. The interface is where most owners meet Bentley every day.',
      'So I kept the core of the Brand Book, the colour, the type and the tone, and let the product lead the visual treatment. In real life I’d do this with the brand team, not around them.',
    ],
  },
  {
    title: 'Glass, and the knurled effect', time: '0:45',
    say: [
      'The material moves on too. I’d lean further into the glass, and bring in the knurled effect from the cabin.',
      'Frosted glass becomes cut crystal. Cut, not frosted. You can see it in Ask Bentley, in the dials and in the light.',
      'In real life that material comes out of a capture room: real crystal, lit and photographed, so there’s one consistent material across dark and light.',
    ],
    check: [
      'If you have shot real crystal yourself, say so here: “I bought cut crystal, lit it in a dark room and photographed the refraction. Those captures became the material.” Only say it once it is true.',
      'The other draft says the Torcal’s screens were made by filming light through Cumbria Crystal. Confirm that before you repeat it.',
    ],
  },
  {
    title: 'Renders', time: '1:00',
    say: [
      'Modern vehicle experiences are very render driven. In the HMI or in the app, the interaction is based on the car itself: open a door, aim the air, check a tyre.',
      'So what we need is to take the CAD from the design team and work with the right people to get a 3D render of the vehicle, as detailed as the hardware can hold, so it’s smooth to turn.',
      'Here the assets are stand-ins. I’ve manipulated them or regenerated them. In real life we’d have the 3D render of the vehicle loaded in.',
    ],
    check: ['If they ask how: real-time 3D where the hardware allows, with a pre-rendered frame sequence as the fallback.'],
  },
  {
    title: 'Task two: three options, one pick', time: '1:45',
    say: [
      'For the app, I looked at three directions.',
      'One: follow the platform’s own glass. It’s native and it’s quick, but it’s generic. There’s nothing Bentley in it, and it only exists on iOS. Android is still largely flat, so half your owners would get a different Bentley.',
      'Two: copy the car’s crystal straight across. It’s consistent, but it was tuned for a large screen in a dark cabin. On a phone in daylight it goes muddy and loses contrast.',
      'Three, which is my pick: a version of the crystal made for the app. Same source, tuned for small screens: finer facets, less refraction and text contrast that holds outdoors.',
      'A material Bentley owns works the same on iOS and Android. Platform glass doesn’t.',
      'Let me show you.',
    ],
    demo: 'The app prototype. Flip between the three options, then show option three on iOS and Android side by side, and point out the contrast holding.',
  },
  {
    title: 'Making it real', time: '1:00',
    say: [
      'To make this real, sign-off runs across brand, HMI, engineering and the VW Group platform team, with the design system as the shared language between them.',
      'On AI: I used it for assets, batch work, automation and pace. I didn’t use it for ideas or creative direction.',
      'With more time, I’d test with real owners, shoot proper capture room surfaces, finish the light themes for every drive mode and work on motion.',
    ],
    check: ['The other draft says “no AI-generated imagery”. You told me some assets were regenerated, and more renders are coming from ChatGPT. If any of those are on screen, do not say that line. Say instead: “The car renders are generated stand-ins for the real 3D model.”'],
  },
  {
    title: 'Product and brand should shape each other', time: '0:30',
    say: [
      'To close where I started: the playbook and the car have always pulled apart.',
      'My answer is one system, where the product and the brand shape each other, and over time the Brand Book starts to learn from the car.',
      'Thank you.',
    ],
  },
]
export const notesFor = i => {
  const s = SCRIPT[i]
  return [...s.say, ...(s.demo ? ['DEMO: ' + s.demo] : []), ...(s.check || []).map(c => 'CHECK: ' + c)]
}
