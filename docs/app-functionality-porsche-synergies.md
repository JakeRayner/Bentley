# Torcal app functionality: what is public, and what the Porsche platform suggests

Research for the Task 2 app and the deck (30 Nov 2026). Public sources only. Each claim is tagged:
**[Torcal]** stated by Bentley for the Torcal, **[Bentley app today]** stated for current Bentley models,
**[Porsche]** stated by Porsche for its PPE cars, **[Inference]** our reading, to be labelled as a proposal.

## 1. What Bentley says about the Torcal (global debut release, 23 Sept 2026)
Source: bentleymedia.com, "The all-new Bentley Torcal makes global debut".
- **[Torcal]** 25 radars, sensors and cameras around the car.
- **[Torcal]** Assistance systems for towing, garage and parallel parking.
- **[Torcal]** "Remote parking via App".
- **[Torcal]** Precise parking manoeuvres can be "trained" into the car.
- **[Torcal]** On a narrow road the car can reverse automatically to a point it has already identified.
- **[Torcal]** Four radar-controlled powered doors that self-open and close. A passenger closes their door by fastening the seat belt or from the touchscreen; the driver by pressing the brake.
- **[Torcal]** The phone can behave as the car's key (Mobile Device Key).
- **[Torcal]** Facial recognition identifies the driver and loads seat, steering wheel and ADAS settings.
- **[Torcal]** Curved OLED screens, unique to Bentley. Augmented-reality head-up display. Physical controls stay in the console and on the wheel.
- **[Torcal]** Four Experience Modes (Bentley, Comfort, Sport, Refresh) bring light, sound, climate, air flow and digital information together. Comfort offers a digital detox.
- **[Torcal]** Range up to 375 miles (600 km WLTP). 10 to 80% charge in 16 minutes at 400 kW (the body text of the same release says "just under 20 minutes": quote the headline figure carefully).
- Not stated for the Torcal: the My Bentley app by name, pre-conditioning, OTA updates, voice assistant, operating system, Porsche or PPE.

## 2. What the My Bentley app does today (current models, Bentley support pages)
- **[Bentley app today]** Car status: locks, lights, range and mileage; lock and unlock.
- **[Bentley app today]** Remote Park Assist: move the car in and out of a space from outside it (Bentayga 24MY on), via a Remote Parking tile, Bluetooth and location.
- **[Bentley app today]** Connected services need vehicle or handset cellular connection and GPS.

## 3. What the Porsche platform siblings offer (PPE: Cayenne Electric, Macan Electric, Taycan)
Sources: Porsche Newsroom, "The Cayenne Electric showcases the Porsche interior of the future" (30 Sept 2025); ask.porsche.com Remote Park Assist pages; Macan Electric MY2026 release.
- **[Porsche]** Porsche Digital Key: phone and smartwatch as key, Ultra Wideband, locks and unlocks on approach and exit, stored in Wallet, shareable with up to seven users.
- **[Porsche]** Remote Park Assist in the My Porsche app: choose the manoeuvre after leaving the car, then hand over. Works within about 5 m of the car, under constant supervision. Parallel and perpendicular spaces, garages and narrow driveways. Sold with 3D Surround View and Comfort Access.
- **[Porsche]** Macan Electric MY2026: front and rear luggage compartments controllable from the app.
- **[Porsche]** Flow Display: curved OLED that flows into the centre console. 14.25-inch OLED driver display. Optional 14.9-inch passenger display. AR head-up display (87-inch effective).
- **[Porsche]** Themes app: five predefined colour schemes across all screens. Configurable widgets. Mood Modes orchestrate light, climate, sound and seats. AI voice assistant (Voice Pilot).

## 4. Synergies: Porsche feature, Torcal equivalent and app implication
| Porsche (PPE) | Torcal | What the app should show |
|---|---|---|
| Digital Key (UWB, Wallet, share with 7) | Mobile Device Key [Torcal] | Key in Wallet, key sharing with family and chauffeur [Inference] |
| Remote Park Assist in My Porsche | Remote parking via App, trained manoeuvres [Torcal] | Hold-to-move forward and back, stop on release, trained garage route [Torcal + Bentley app today] |
| Front and rear boot from the app | Four powered doors [Torcal] | Open and close each door from the app, with a safety check [Inference: the doors are stated, app control of them is not] |
| Mood Modes (light, climate, sound, seats) | Experience Modes and Curation [Torcal] | Choose the mode before you get in; Curated Experience on or off [Inference] |
| Themes app (five colour schemes) | Six drive-mode colours | The app follows the active mode colour [Proposal] |
| Climate from app (standard on PPE EVs) | Not stated | Pre-condition the cabin and seats to a time (My Cabin Comfort exists on current Bentleys) [Inference] |
| Charging and range in app | 375 mi, 400 kW charging [Torcal] | Charge level, charge limit, departure time, fast-charge planning [Inference] |
| Flow Display, curved OLED | Curved OLED, Bentley UI [Torcal] | Same design system on phone and car |
| Passenger display (optional) | Not fitted on the Torcal | Passenger content lives on the phone instead [Inference] |

## 5. Key app functions to design (Jake, 30 Nov)
1. **Doors:** open and close each powered door remotely; lock and unlock all. Show door status on the car render.
2. **Cabin:** set temperature, seat heating, and a departure time; pre-condition now or on a schedule.
3. **Remote parking:** hold to move forward or back; release to stop; within range of the car; a trained garage route.
4. **Status first:** locked, range, charge, cabin temperature, last updated.

## Line for the presentation
"The Torcal shares its electrical architecture with Porsche's PPE cars, so the app can expect the same building blocks: phone key, remote parking, remote climate and charging. Bentley's difference is how they feel: powered doors that open for you, and a cabin that is ready in your chosen mode before you arrive."
(Keep "shares its electrical architecture" as an inference unless Bentley confirms PPE publicly; the press widely reports it.)
