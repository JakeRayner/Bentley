# Bentley Torcal: context and functional requirements

Working requirements for the in-car HMI (centre display, driver display, head-up display) and the My Bentley app, written the way a function owner would specify them. Use this to design: every screen should serve one of these functions, in the car, not a website.

Version 0.1, 30 Nov 2026. Public sources only.

## How to read this
Every fact carries a source tag:

| Tag | Source |
|---|---|
| **[Launch]** | Bentley press release, "The all-new Bentley Torcal makes global debut", 23 Sept 2026 (bentleymedia.com) |
| **[Curation]** | Bentley press release, "The Curation Engine", 6 Aug 2026 (bentleymedia.com) |
| **[Lighting]** | Bentley press release on the illuminated grille and Micro LED headlamps, 26 Nov 2026 |
| **[Mode screen]** | On-screen text in showroom photos of the production mode screen (Figma Reference page) |
| **[Press]** | Prototype ride reviews (The Drive, Jalopnik, Auto Express, Evo, Edmunds) and German motoring press |
| **[Brief]** | The technical exercise brief and Jai's clarifications |
| **[Porsche]** | Porsche Newsroom and owner pages for the PPE siblings (Cayenne Electric, Macan Electric, Taycan) |
| **[Inference]** | Our reading; present as an assumption |
| **[Proposal]** | Our design proposal; present as such |

Requirement IDs: `AREA-NN`. Priority: **M** must, **S** should, **C** could.

---

## 1. Product context

### The car
- Bentley's first fully electric car; joins the ICE and hybrid range [Launch]. One design system must therefore serve petrol, hybrid and EV across different platform lifecycles [Brief].
- Two motors, 800 V, 113 kWh net, up to 375 miles WLTP [Launch]. 10 to 80% at 400 kW: the release says both "16 minutes" (headline) and "just under 20 minutes" (body): quote carefully. About 100 miles in seven minutes [Launch].
- Core: 821 PS, 0 to 60 mph in 3.3 s, 155 mph. S: up to 888 PS with Launch Control, 0 to 60 mph in 2.8 s, 162 mph [Launch].
- Fully active suspension (first Bentley), no anti-roll bars, all-wheel steering up to 5° [Launch].
- Shares its underlying platform with the electric Porsche Cayenne [Press]. Bentley's own releases do not name the platform: present it as reported.
- Five metres long; 460-litre boot and 90-litre front storage [Launch].

### Screens and controls
- Centre display: 1668 x 1592 px, 12.25 in [Brief]. Curved OLED, unique to Bentley [Launch]. It bends towards the console at about y 1070: below that line is still touchable but curved (our measurement from the stills).
- Driver display (Kombi): curved OLED [Launch]; exact size not published. Our template: 1920 x 506 [Proposal].
- Augmented-reality head-up display: navigation instructions and on-road ADAS markers aligned with turns or hazards [Launch].
- No passenger screen [Press].
- Physical controls stay in the centre console and on the steering wheel: knurled controls, Bullseye vents [Launch]; climate, volume and a rotary dial below the screen (bentleymotors.com Curation page).
- The Curation Engine sits at the centre of the cabin and is where experiences are selected [Curation].
- Operating system: not published. The PPE siblings are reported to run Android Automotive: **assumption** [Inference]. Apps are shared with the VW Group [Brief].

### Design principles for this context (not a website)
- **Glance, then act.** Driver-facing information must be readable in under two seconds; the important thing is the biggest thing.
- **No web patterns.** No hamburger menus, breadcrumbs, cookie bars, footers, "learn more" links, long scrolling pages or search-first navigation in the car. One tap from Home to any frequent function.
- **Physical first for the frequent controls.** Climate and volume have hardware; the screen shows their state, it does not duplicate them [Brief].
- **The mode leads.** The drive mode sets the colour and light; Curated Experience switches the cabin treatment on or off inside it.
- **Nothing straddles the crease.** Controls only below y 1070; no text or tiles crossing it.
- **Distraction rules.** Video, long text and keyboards are locked while moving (follow the market's driver-distraction guidelines); the passenger has no screen, so passenger tasks move to voice or the phone.

---

## 2. Experience Modes and the Curation Engine (CUR)
**Facts.** Four Experience Modes bring light, sound, climate, air flow and digital information together [Launch]: Bentley (default; "warm, dynamic and perfectly balanced"), Comfort (softer lighting, calmer pace, optional digital detox), Sport (more immersive sound, focused visual cues, more purposeful lighting and control response) and Refresh (Torcal only; more fresh air, brighter light) [Curation]. The production mode screen also lists Dirt & Trail and Snow & Grass with a "Curated Experience" toggle [Mode screen]. Mode descriptions on screen: Bentley "A signature balance of performance and comfort", Comfort "A cocoon of extraordinary calm", Refresh "A natural boost for body and mind", Dirt & Trail "Optimised stability and clearance for rugged terrain", Snow & Grass "Enhanced traction and control on slippery surfaces" [Mode screen].

**User needs.** As a driver I want one action to change how the whole car feels, and to understand what each mode will do before I commit.

| ID | Requirement | P |
|---|---|---|
| CUR-01 | The driver selects one of six modes from the mode screen and from the physical Curation control; the change applies within one second and the light cross-fades over 1.2 s. | M |
| CUR-02 | Each mode shows its name, a one-line description and its colour on the mode screen before and after selection. | M |
| CUR-03 | The active mode is visible on the Home screen and in the driver display at all times (name or icon plus colour). | M |
| CUR-04 | "Curated Experience" is an on/off switch on the mode screen. On: lighting, sound, seats, sunroof, airflow and on-screen light follow the mode. Off: only the driving side changes; the screen keeps the mode colour, glow and ambient light switch off [Inference from the toggle]. | M |
| CUR-05 | Comfort offers a digital detox option that hides all but essential information (speed, warnings, telltales, range) [Curation]. | M |
| CUR-06 | Mode changes are announced in the driver display as a Mode IOD for 3 s. | S |
| CUR-07 | The mode can be set from the app before the drive ("Arrive in Comfort"); the car applies it at unlock. | S |
| CUR-08 | Off-road modes (Dirt & Trail, Snow & Grass) show an off-road view: ride height, pitch and roll, wheel articulation, as the Bentayga does [Proposal]. | S |
| CUR-09 | The Dynamic Symphony propulsion sound follows the mode (louder in Sport) and can be switched off completely [Launch]. | M |

**Acceptance.** A first-time user can switch mode and say what changed without help; the colour of every selected control matches the mode; contrast stays AA in all modes.

## 3. Drive modes and chassis (DRV)
**Facts.** Chassis tune per mode; active dampers raise or lower each corner independently; no anti-roll bars [Launch]. Ride height changes with mode and speed: Bentley mode lowers by 15 mm above 70 km/h; off-road settings raise the body by up to 55 mm [Press, German prototype drives; not in Bentley's releases].

| ID | Requirement | P |
|---|---|---|
| DRV-01 | Show the current ride height state when it changes (raising, lowered for speed, off-road height) in the driver display. | S |
| DRV-02 | Let the driver raise the car for access or loading when parked (Proposal; confirm the function exists). | C |
| DRV-03 | In off-road modes, show terrain information (incline, roll, wheel angle) on the centre display on request, not by default while driving. | S |
| DRV-04 | Launch Control (S) is armed only with clear on-screen and driver-display confirmation and the required pedal sequence [Launch mentions Launch Control]. | S |

## 4. Climate and air (CLI)
**Facts.** Physical climate controls below the screen [Brief]; Refresh increases fresh-air circulation [Curation]; Bullseye vents [Launch]. Zones and HVAC detail are not published.

| ID | Requirement | P |
|---|---|---|
| CLI-01 | Climate status is always visible on the centre display (the climate strip in the curved zone): set temperatures, fan, AUTO, seat heat or ventilation state [Brief]. | M |
| CLI-02 | Turning a physical climate control shows a transient overlay of the new value on the screen; it never opens a full screen. | M |
| CLI-03 | A Climate screen offers what the hardware does not: zones, airflow direction, air quality and the Refresh boost. | S |
| CLI-04 | Pre-conditioning: from the app, now or by departure time, to a target temperature, including seats and steering wheel heating; shows progress and what it costs in range [Inference: standard on PPE cars, offered as My Cabin Comfort on current Bentleys]. | M |
| CLI-05 | Defrost windscreen and mirrors is one tap on the climate strip and in the app. | M |

## 5. Seats (SEA)
**Facts.** 16-way seats with heating, ventilation, adjustable bolsters and a new massage function as standard; Postural Adjust option; Smart Seat Climate option (heating and ventilation to a setpoint); Wellness Seat Specification extends massage to the cushion and legs; rear bench power-folds [Launch].

| ID | Requirement | P |
|---|---|---|
| SEA-01 | Seat heating and ventilation: three levels each per front seat, from the climate strip in one tap per level, and from the app [Inference for levels]. | M |
| SEA-02 | Smart Seat Climate: a single target temperature per seat; the car blends heating and ventilation [Launch]. | S |
| SEA-03 | Massage: programmes and intensity per seat; Wellness specification adds cushion and legs [Launch]. Start from the Seats screen and from Comfort mode. | M |
| SEA-04 | Postural Adjust: on/off and intensity; explain it in one line ("varies pressure as you drive") [Launch]. | S |
| SEA-05 | Bolster adjustment is reachable while parked; the screen shows a seat diagram with the active zone highlighted. | S |
| SEA-06 | Rear bench fold from the boot and from the app, with an obstruction warning [Launch for power fold; app control is Inference]. | C |
| SEA-07 | Seat, wheel and mirror positions are part of the driver profile loaded by facial recognition [Launch]. | M |

## 6. Sunroof (SUN)
**Facts.** "Frosted Diamond" switchable-glass sunroof that tailors light and atmosphere [Launch].

| ID | Requirement | P |
|---|---|---|
| SUN-01 | Clear and frosted states (and any intermediate levels the glass supports) from the Home quick settings and by voice. | M |
| SUN-02 | Curated Experience may change the glass state with the mode; the user can override it. | S |

## 7. Doors, access and profiles (ACC)
**Facts.** Four radar-controlled powered doors that self-open and close; a passenger closes their door by fastening the seat belt or from the touchscreen; the driver by pressing the brake; phone as key (Mobile Device Key) with full access rights; facial recognition loads seat, wheel, ADAS and other settings [Launch].

| ID | Requirement | P |
|---|---|---|
| ACC-01 | Open and close each powered door from the centre display, and from the app when within range [Inference for the app]. | M |
| ACC-02 | A door only moves into clear space; if the radar sees an obstacle it stops and the screen says why ("Door stopped: something in the way") [Launch for radar]. | M |
| ACC-03 | Door closing by seat belt and by brake press is explained once, on first use, then silent [Launch]. | S |
| ACC-04 | Phone key: set up, share with family or a chauffeur with limited rights (time, speed, valet), revoke; shown in the app [Launch for key; Porsche shares with up to seven users]. | M |
| ACC-05 | Facial recognition greets the driver by name in the driver display (Welcome state) and loads their profile; a guest profile is always available. | M |
| ACC-06 | Lock and unlock from the app with confirmation of the result and the time of the last update. | M |
| ACC-07 | Doors lock automatically when the driver walks away; the driver display says so (IOD "Doors lock automatically") [Mode screen photo]. | M |

## 8. Parking and manoeuvring (PRK)
**Facts.** Assistance for towing, garage and parallel parking, designed to avoid wheel damage; remote parking via app; manoeuvres can be "trained" into the car; on narrow roads the car can reverse automatically to a point it has identified [Launch]. 25 radars, sensors and cameras [Launch]. Porsche's Remote Park Assist works within about 5 m of the car under constant supervision [Porsche].

| ID | Requirement | P |
|---|---|---|
| PRK-01 | Park Assist finds a space, shows it on the surround view and parks with one confirmation; the driver can stop at any time. | M |
| PRK-02 | Remote parking in the app: forward and reverse are press-and-hold; releasing stops the car; the app shows the path state and connection [Launch, Porsche]. | M |
| PRK-03 | Trained manoeuvres: record a route (for example into the home garage), name it, replay it on arrival [Launch]. | M |
| PRK-04 | Narrow-road reverse: offer it when the car is stopped facing oncoming traffic; show the planned path [Launch]. | S |
| PRK-05 | Towing assist: a guided view for hitching and reversing with a trailer [Launch]. | S |
| PRK-06 | Surround view: top view plus the camera nearest the hazard, with distance markers; opens automatically in R. | M |
| PRK-07 | Rim protection: warn early when a kerb is close to a wheel [Launch]. | S |

## 9. ADAS and driver information (ADA)
**Facts.** 25 radars, sensors and cameras; AR head-up display with ADAS markers [Launch]. Function names are not published; the telltale set we use (adaptive cruise, lane assist, ESC) follows ISO 2575 [Proposal].

| ID | Requirement | P |
|---|---|---|
| ADA-01 | Adaptive cruise: set speed, gap and state in the driver display and HUD; changes confirmed with a short IOD. | M |
| ADA-02 | Lane keeping: lane lines in the driver display and HUD markers when active; a clear message when unavailable and why. | M |
| ADA-03 | Speed limit recognition shown next to the speed; an IOD when the limit changes (configurable). | S |
| ADA-04 | ADAS preferences live in the driver profile [Launch]. | M |
| ADA-05 | ADAS colours: active functions use the status green, never the drive-mode colour, so their meaning never changes. | M |
| ADA-06 | Driver attention: a "Time for a break?" IOD with the nearest services. | S |

## 10. Driver display, telltales and messages (KOM)
| ID | Requirement | P |
|---|---|---|
| KOM-01 | States: Welcome (name in the centre), Resting (wings and crystal light), Operational (crystal dial with speed), Goodbye (trip summary) [Proposal from the production photos]. | M |
| KOM-02 | Telltales occupy fixed slots; nothing ever covers a telltale; colours are fixed (red, amber, green, blue, white). | M |
| KOM-03 | Two IOD slots, left and right of the dial; priorities: red = act now (largest, nearest the eyeline), amber = check soon, white = information, green = confirmation, mode colour = mode change. Red cannot be dismissed until resolved. | M |
| KOM-04 | Speed always visible in Operational; range, time, gear and mode in fixed places. | M |
| KOM-05 | Start-up sequence: welcome, ring fades in, light travels the ring, speed reveal (about 3 s, skippable) [Proposal from video]. | S |
| KOM-06 | The driver display and HUD never show the same detailed information at the same time; the HUD takes navigation and ADAS markers. | S |

## 11. Charging and range (CHG)
**Facts.** 800 V, 113 kWh, 400 kW peak, up to 375 miles [Launch].

| ID | Requirement | P |
|---|---|---|
| CHG-01 | Range and charge level are always visible: driver display, Home, app, widget and watch. | M |
| CHG-02 | Charge limit (for example 80% daily, 100% for a trip) and departure time, in the car and the app. | M |
| CHG-03 | Route planning adds charging stops automatically and pre-conditions the battery before a fast charger. | M |
| CHG-04 | While charging: power, time to the limit, miles added; a Live Activity or lock-screen widget on the phone. | S |
| CHG-05 | Charging cable, flap and lock states are clear; "Charging starts at 00:30" when scheduled. | M |

## 12. Audio and sound (AUD)
**Facts.** 620 W 16-speaker system, or 1,780 W 28-speaker Naim with seat shakers, headrest speakers and Dolby Atmos 7.1; Dynamic Symphony propulsion sound (real instruments, calibrated to torque and speed); functional sounds such as indicators from a hammer on leather and touch sounds from a crystal glass [Launch].

| ID | Requirement | P |
|---|---|---|
| AUD-01 | Now playing on Home: source, artwork, controls; volume is the physical knob. | M |
| AUD-02 | Sound settings: Naim presets, Atmos on or off, seat shaker intensity, headrest speakers for the driver only (privacy). | S |
| AUD-03 | Dynamic Symphony: level and off [Launch]. | M |

## 13. Exterior lighting (LGT)
**Facts.** Illuminated grille of 76 hand-assembled diamonds and 202 LEDs behind 260,000 micro-perforations; Micro LED headlamps with 16,000 pixels per projector [Lighting]. Welcome animations are not described.

| ID | Requirement | P |
|---|---|---|
| LGT-01 | Welcome and goodbye light sequences that match the driver display's Welcome and Goodbye states [Proposal]. | C |
| LGT-02 | Grille illumination on or off where the market allows; shown in the app's light settings [Inference]. | C |

## 14. Navigation, phone, media (NAV)
| ID | Requirement | P |
|---|---|---|
| NAV-01 | Navigation is a full-screen app; the next manoeuvre also appears in the driver display and HUD. | M |
| NAV-02 | Send a destination from the app to the car; the car shows it on Home as "Next". | M |
| NAV-03 | CarPlay and Android Auto, plus VW Group shared apps, inherit Bentley colour, type and controls where the platform allows [Brief]. | M |

## 15. App (APP)
| ID | Requirement | P |
|---|---|---|
| APP-01 | Home shows the car first, then status: locked, range, charge, cabin temperature, last updated time (with a warning if stale). | M |
| APP-02 | Remote: doors, lock, climate, seats, sunroof, lights, remote parking, find my car. | M |
| APP-03 | Charging: level, limit, schedule, nearby chargers, route stops. | M |
| APP-04 | Mode before you go (CUR-07). | S |
| APP-05 | Service and care: next service, book, collection and delivery; never buried at the bottom [Brief critique]. | M |
| APP-06 | Ownership: order tracking from build slot to delivery (as in My Porsche), provenance of materials (Merino wool from Fox Brothers, Ombré Walnut by Mulliner) [Launch for materials; Proposal for the feature]. | C |
| APP-07 | Key sharing and profiles (ACC-04). | M |
| APP-08 | Widgets, Live Activities and Apple Watch for range, lock and charging. | S |
| APP-09 | Light mode (Bentley Green on white) and dark mode (white on black). | M |

## 16. Personalisation (PER)
| ID | Requirement | P |
|---|---|---|
| PER-01 | Users customise content (which widgets, their order, the Detox screen), never brand (type and colours stay fixed apart from the mode colour) [Brief asks for risks to be discussed]. | M |
| PER-02 | Customisation is easiest on the phone before the drive; the car offers a short edit mode when parked. | S |
| PER-03 | Profiles follow facial recognition (SEA-07, ACC-05). | M |

**Risks to present** [Brief]: driver distraction, inconsistency with shared VW Group apps, brand dilution, QA burden, multi-user conflicts.

## 17. Open questions
- Exact centre and driver display sizes and pixel densities; the Kombi resolution.
- Whether app control of the powered doors, the rear bench and grille lighting is planned.
- The OS and the VW Group app set; the over-the-air update policy for the HMI.
- Seat heating and ventilation levels; climate zones.
- Ride height figures and off-road view content (Bentley has not published them).
- Charging time: 16 minutes or just under 20 minutes for 10 to 80%.

## Sources
- Bentley: [Torcal global debut](https://www.bentleymedia.com/en/newsitem/1835-the-all-new-bentley-torcal-makes-global-debut), [The Curation Engine](https://www.bentleymedia.com/en/newsitem/1822-the-curation-engine-tailoring-every-journey-around-how-you-want-to-feel), [Torcal model page](https://www.bentleymedia.com/en/models/torcal), [Grille and lighting release](https://news.europawire.eu/bentley-reveals-torcal-illuminated-grille-and-advanced-lighting-signature/eu-press-release/2026/11/26/13/18/07/189731/)
- Press: [The Drive first ride](https://www.thedrive.com/car-reviews/2028-bentley-torcal-first-ride-a-luxury-ev-that-moves-to-a-different-beat), [Jalopnik first ride](https://www.jalopnik.com/2245102/2028-bentley-torcal-electric-suv-prototype-first-ride-review/), [Auto Express ride review](https://www.autoexpress.co.uk/bentley/370310/new-bentley-torcal-ride-review-brands-first-ev-has-british-luxury-dna), [Evo prototype ride](https://www.evo.co.uk/bentley/208875/bentley-torcal-prototype-ride-on-the-road-in-bentleys-first-ev), [Edmunds first ride](https://www.edmunds.com/car-news/2028-bentley-torcal-first-ride-review.html)
- Porsche: [Cayenne Electric interior](https://newsroom.porsche.com/en/2025/products/porsche-cayenne-interior-experience-digital-operating-concept-40670.html), [Remote Park Assist, Macan Electric](https://ask.porsche.com/gb/en-GB/remote-park-assist-macan-electric/)
- See also `docs/app-functionality-porsche-synergies.md`.
