# Brief analysis and reference critique

## Requirements checklist (from the brief)
**Global design system**
- [ ] Recognisably Bentley and consistent at every touchpoint
- [ ] Feels luxurious (but don't use the word in copy)
- [ ] Considered flexibility for each platform
- [ ] Hosted centrally, one master for everyone
- [ ] Animations consistent across platforms

**Mobile app**
- [ ] Fits the platform it runs on (iOS or Android conventions)
- [ ] Clearly Bentley

**In-car**
- [ ] Works with the Curation Engine (lighting and UI colour moods), launching on the first EV
- [ ] Aligns with the driver display direction, or sets a new and exciting one
- [ ] Home screen shows **climate status** (the controls are physical, next to the screen)
- [ ] User customisation if appropriate, **with the risks discussed**
- [ ] Compatible with **apps shared with VW Group**
- [ ] Centre display is 1668 x 1592 px at 12.25 in

**Web**
- [ ] Works with heavy product photography
- [ ] Sells the brand, clearly Bentley
- [ ] Shows technical specs **and** tells the stories behind the product

**Presentation**
- [ ] The design system, the in-car home screen, the app landing page and a web page (Task 1)
- [ ] An unconstrained app concept (Task 2)
- [ ] Workflow with teams across the business, and how sign-off is achieved
- [ ] Critical analysis, AI use disclosed, improvements given more time

## Reference screens from Jai (`reference/jai-wireframes/`)
**Kombi (instrument cluster)**
- Central rev counter (RPM) with speed in the middle, plus fuel range, outside temperature, time and gear.
- **It's a petrol car's display, while the brief is for an EV.** One system must cover petrol, hybrid and EV across different platform lifecycles. That makes "lifecycles" concrete.
- The ADAS status is lime green, which isn't a brand colour.

**Centre display home**
- A status bar of shortcuts, search, a 5 x 2 grid of app tiles across 3 pages, a Detox button and a climate strip.
- **An app grid isn't a home screen:** it's a launcher with nothing live on it. Opportunity: live widgets for the Curation mode, now playing, next destination, range and charging, with the climate strip as status.
- Duplication: "Car Settings" and "Settings". "Wellness" probably overlaps with the Curation Engine. The Detox button sits on its own.
- Uppercase AUTO and SMART on controls is consistent with the brand rule.

**My Bentley app**
- Off-brand lime, red and grey status colours. The brand colours aren't used consistently.
- The dashboard is one long status list with no priority. **Service due is buried at the bottom**, against the "Responsive Customer Care" principle.
- Trust: "Last vehicle contact" was 6 days earlier, with no warning that the data is out of date. Lock and unlock are two equal icon-only buttons.
- Built for petrol only. An EV needs charge level, charging status and pre-conditioning.
- "Good Afternoon Service" is a demo account name: don't critique it.
- **The idea that connects Task 1:** set the Curation mode from the app before you get in.

## Customisation risks to discuss (required by the brief)
Driver distraction, inconsistency across shared VW Group apps, brand dilution if users can change colours freely, the support and QA burden, and multi-user profiles. A suggested position: customise *content* (widgets, order), not *brand* (colours and type stay fixed, apart from the Curation moods).
