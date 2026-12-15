# Figma consolidation progress (agent D, 16 Dec)

File: BY-26 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26

Rules followed: clone only, no originals moved, nothing deleted, nothing detached, Design System / NEW SCREENS / WEB SCREENS / Old masters not edited.

Component count before: 2,247 components, 289 component sets (re-measured).

## Task A: audit (done)
- Frame-level table in claude-context/FIGMA-AUDIT.md.

## Task B: ALL DESIGNS slide sections (done, first pass)
Page ALL DESIGNS 988:5072. Sections in a vertical column to the right of "Part 2: surface options in situ" (988:5073, kept). Every frame is a clone, checked in the same call (parent, child count, outer instance count, main components resolve). Originals untouched.
Counts: HAVE 24 slides, PARTLY 12 (some frames, some MISSING), MISSING 3 (2, 18, 27), DECK ONLY 8 (3, 4, 13, 32, 33, 45, 46, 47). 23 grey MISSING placeholders in all.
Known: 239:35447 and 240:49032 (configurator Paint) already had 9 instances each with a missing main component ("Step / ..."); the clones carry the same 9, nothing new broke.

| # | Slide | Section | Status | Clones (and placeholders) |
|---|---|---|---|---|
| 01 | Title | [998:23699](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-23699) | HAVE | 998:23701 |
| 02 | The Bentley app and the Continental GT infotainment | [998:23884](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-23884) | MISSING | placeholders 998:23886, 998:23888 |
| 03 | The brief | [998:23890](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-23890) | DECK ONLY | 998:23892 |
| 04 | Process | [998:23894](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-23894) | DECK ONLY | 998:23896 |
| 05 | Brand and website, light | [998:23898](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-23898) | HAVE | 998:23900, 998:24618 |
| 06 | The HMI, dark | [998:25549](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-25549) | HAVE | 998:25551 |
| 07 | Website, app and HMI together | [998:25561](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-25561) | HAVE | 998:25563, 998:25573, 998:25776 |
| 08 | Design system, three themes | [998:34399](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-34399) | HAVE | 998:34401, 998:34568, 998:34734, 998:34901, 998:35020, 998:35142 |
| 09 | Car screen | [998:35264](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-35264) | HAVE | 998:35266 |
| 10 | App screen | [998:35449](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-35449) | PARTLY | 998:35451, 998:35593, 998:35738, 998:35883; MISSING flat dark 998:36014 |
| 11 | Website and configurator | [998:36016](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-36016) | PARTLY | 998:36018, 998:36289, 998:36611, 998:36928, 998:37064, 998:37200; MISSING 390 web 998:38131, Curation slice 998:38133 |
| 12 | Curation Engine across car, app and web | [998:38329](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-38329) | PARTLY | 998:38331, 998:38447, 998:38559, 998:38749, 998:38946; MISSING app Refresh 998:39144, web Curation 998:39146 |
| 13 | Design system (live demo) | [998:39148](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-39148) | DECK ONLY | 998:39150 |
| 14 | Home screen template | [998:39152](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-39152) | HAVE | 998:39154, 998:39249 |
| 15 | Home screen and Kombi, in the car | [998:40107](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-40107) | HAVE | 998:40109, 998:40292, 998:40354 |
| 16 | Climate, car and app | [998:40605](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-40605) | HAVE | 998:40607, 998:40768 |
| 17 | Car render home and charging | [998:40914](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-40914) | HAVE (needs fixing: green slab, missing rings) | 998:40916, 998:41099, 998:41261 |
| 18 | Customising the controls | [998:41370](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-41370) | MISSING | 998:41372 |
| 19 | Rest states | [998:41374](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-41374) | PARTLY | 998:41376, 998:41560, 998:41710; MISSING time only 998:41983 |
| 20 | Media, CarPlay and nav | [998:41985](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-41985) | PARTLY | 998:41987; MISSING media 998:42194, nav 998:42196 |
| 21 | App and web | [998:42198](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-42198) | HAVE | 998:42200, 998:42345 |
| 22 | Demo or animation, app and car side by side | [998:42667](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-42667) | PARTLY | 998:42669, 998:42859; MISSING send to car 998:43056, 998:43058 |
| 23 | Climate | [998:43060](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-43060) | HAVE | 998:43062, 998:43245, 998:43406, 998:43548 |
| 24 | Doors and sunroof | [998:43694](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-43694) | PARTLY | 998:43696, 998:43853; MISSING sunroof 998:43955, 998:43957 |
| 25 | Detox and splash | [998:43959](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-43959) | PARTLY | 998:43961, 998:44085; MISSING splash 998:44381 |
| 26 | Set the car up from the app | [998:44383](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-44383) | PARTLY | 998:44385; MISSING app edit 998:44650 |
| 27 | Calendar to car | [998:44652](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-44652) | MISSING | 998:44654, 998:44656 |
| 28 | Ask Bentley and preconditioning | [998:44658](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-44658) | PARTLY | 998:44660, 998:44794, 998:44963, 998:45202, 998:45271, 998:45364; MISSING preconditioning 998:45415 |
| 29 | Apps, car and app | [998:45417](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-45417) | PARTLY | 998:45419; MISSING 998:45615, 998:45617 |
| 30 | Synergies | [998:46625](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-46625) | HAVE | 998:46627 (Cayenne Electric), 998:46628 (Li Auto L6) |
| 31 | Renders | [998:46629](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-46629) | HAVE | 998:46631, 998:46792, 998:46949 |
| 32 | Everything together | [998:47111](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-47111) | DECK ONLY | 998:47113 (tiled on DECK SCREENS) |
| 33 | Part 2 | [998:47115](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-47115) | DECK ONLY | 998:47117 |
| 34 | Glass | [998:47119](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-47119) | HAVE | 998:47121, 998:47464, 998:47727, 998:48053 |
| 35 | Metal and Stone | [998:48225](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-48225) | HAVE | 998:48227, 998:48570 |
| 36 | Wood and Copper | [998:48833](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-48833) | HAVE | 998:48835, 998:49178 |
| 37 | Solid | [998:49442](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-49442) | HAVE | 998:49444, 998:49786 |
| 38 | Mood boards | [998:50048](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-50048) | HAVE | 998:50050, 998:50053, 998:50056, 998:50059 |
| 39 | All directions together | [998:50062](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-50062) | HAVE | 998:50064 (section clone) |
| 40 | Surface options in situ | [998:53102](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-53102) | HAVE | 998:53104 (clone of 988:5074) |
| 41 | Solid designs | [998:57947](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-57947) | HAVE | 998:57949, 998:58291, 998:58553, 998:58895 |
| 42 | More glass | [998:59157](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-59157) | HAVE | 998:59159, 998:61894, 998:63353 (section clones) |
| 43 | Bentley glass and iOS glass | [998:65399](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-65399) | HAVE | 998:65401, 998:65664 |
| 44 | Capture process | [998:65927](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-65927) | PARTLY | 998:65929; MISSING captures 998:65980 |
| 45 | Making it real | [998:65982](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-65982) | DECK ONLY | 998:65984 |
| 46 | Critical analysis and AI | [998:65986](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-65986) | DECK ONLY | 998:65988 |
| 47 | Thank you | [998:65990](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=998-65990) | DECK ONLY | 998:65992 |

## Task C: DECK SCREENS mockups (to do)
## Task D: page tidy (to do)
