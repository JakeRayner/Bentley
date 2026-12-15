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

## Integration of NEW SCREENS / WEB SCREENS into ALL DESIGNS (done)
Each ALL DESIGNS slide section got a row "From NEW/WEB SCREENS (16 Dec)" with clones; the MISSING placeholders they replace are hidden, not deleted.
Slides updated: 10, 11, 12, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29, 31. Still MISSING after this: slide 2 (old app and Continental GT images, Jake to supply), slide 44 (Cumbria Crystal capture photos).
Web screens (slides 11, 12, 21) are re-cloned at the very end because WEB SCREENS was being updated (see below).

## Task C: DECK SCREENS mockups (done)
- Component **Deck / Car interior mockup** [999:16841](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=999-16841) on DECK SCREENS: Torcal press cabin photo (152:31517, cropped 3x) with a skewed "Screen slot" rectangle 999:16843 over the head unit (approximate perspective) and a hidden flat Kombi slot 999:16844. The head unit clone sits on the slot via relativeTransform [[0.9683, -0.4396 f, 1165], [0.2499, 0.8982 f, 182]] (f = 527.7 / clone height), times the instance scale. Recipe in the component description.
- Phone: 426 x 898 black device, radius 56, 12 px bezel, screen clipped at radius 44. Browser: light grey bar with three dots, page cropped to the first 1600 px (900 on 05 and 07, built before the change).
- Each slide: section "Deck NN: title" with a 1920 x 1080 frame. Older outline sections (01 Opening etc.) left as they were.

| # | Section | Frame |
|---|---|---|
| 01 | [1001:5072](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-5072) | 1001:5074 |
| 02 | [1001:5422](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-5422) | 1001:5424 |
| 03 | [1001:5429](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-5429) | 1001:5431 |
| 04 | [1001:22174](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-22174) | 1001:22176 |
| 05 | [1001:22178](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-22178) | 1001:22180 |
| 06 | [1001:23840](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-23840) | 1001:23842 |
| 07 | [1001:23853](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-23853) | 1001:23855 |
| 08 | [1001:25007](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-25007) | 1001:25009 |
| 09 | [1001:26062](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-26062) | 1001:26064 |
| 10 | [1001:26412](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-26412) | 1002:7755 (v2; v1 1001:26414 hidden) |
| 11 | [1001:27426](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-27426) | 1003:162342 (11a Torcal page) and 1003:163077 (11b Configurator), v2 from the final WEB SCREENS; v1 1001:27428 hidden |
| 12 | [1001:29533](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-29533) | 1003:163538 (v2: two car modes, app Refresh, two web Curation slices); v1 1001:29535 hidden |
| 13 | [1001:31099](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-31099) | 1001:31101 |
| 14 | [1001:31103](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-31103) | 1001:31105 |
| 15 | [1001:31548](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-31548) | 1001:31550 |
| 16 | [1001:32211](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-32211) | 1001:32213 |
| 17 | [1001:32724](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1001-32724) | 1002:8760 (v2; v1 1001:32726 hidden) |
| 18 | [1002:9668](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-9668) | 1002:9670 |
| 19 | [1002:10082](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-10082) | 1002:10084 |
| 20 | [1002:10849](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-10849) | 1002:10851 |
| 21 | [1003:164148](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-164148) | 1003:164150 (light app + Torcal desktop, final web) |
| 22 | [1002:11877](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-11877) | 1002:11879 |
| 23 | [1002:13286](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-13286) | 1002:13288 |
| 24 | [1002:14410](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-14410) | 1002:14412 |
| 25 | [1002:15391](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-15391) | 1002:15393 |
| 26 | [1002:15652](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-15652) | 1002:15654 |
| 27 | [1002:16631](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-16631) | 1002:16633 |
| 28 | [1002:26296](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-26296) | 1002:26298 |
| 29 | [1002:27732](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-27732) | 1002:27734 |
| 30 | [1002:28243](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-28243) | 1002:28245 |
| 31 | [1002:28248](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1002-28248) | 1002:28250 |
| 32 | [1003:22624](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-22624) | 1003:22626 (tiled overview, no mockups) |
| 33 | [1003:27383](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-27383) | 1003:27385 |
| 34 | [1003:27387](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-27387) | 1003:27389 |
| 35 | [1003:28508](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-28508) | 1003:28510 |
| 36 | [1003:29124](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-29124) | 1003:29126 |
| 37 | [1003:29740](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-29740) | 1003:29742 |
| 38 | [1003:34072](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-34072) | 1003:34074, 1003:34078, 1003:34082, 1003:34086 (one per mood board) |
| 39 | [1003:34090](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-34090) | 1003:34092 |
| 40 | [1003:35405](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-35405) | 1003:35407 (clone of 988:5074) |
| 41 | [1003:44106](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-44106) | 1003:44108 |
| 42 | [1003:45331](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-45331) | 1003:54848 (v2, four explorations in mockups; v1 1003:45333 hidden) |
| 43 | [1003:54247](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-54247) | 1003:54249 |
| 44 | [1003:54780](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-54780) | 1003:54782 |
| 45 | [1003:54836](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-54836) | 1003:54838 |
| 46 | [1003:54840](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-54840) | 1003:54842 |
| 47 | [1003:54844](https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1003-54844) | 1003:54846 |

## Task D: page tidy (done)
- "Car and app screens" (empty) renamed "ARCHIVED, Car and app screens" and moved to the end of the archive block.
- Order: DECK SCREENS, ALL DESIGNS, PART 2 SCREENS (16 Dec), NEW SCREENS (16 Dec), WEB SCREENS (16 Dec), -----, Design System, 7 Bentley Glass Design System, Mood Board, Reference, PRESENTATION INSPO, NEW DESIGNS, EXAMPLES, ----, numbered pages and explorations, ---- ALSO TO REVIEW ----, ---- RESEARCH ----, ---- ARCHIVE ---- and archived pages. No other renames.

## Final web re-clone (done, last step)
WEB SCREENS (16 Dec) re-cloned after its update into ALL DESIGNS slides 11 (1003:160760 to 1003:161815), 12 (1003:161929 to 1003:162016) and 21 (1003:162047), under a "WEB SCREENS, final clone (16 Dec)" label; the earlier web clones are hidden, not deleted. Deck 11, 12 and 21 built from these.

## Component counts
- Before: 2,247 components, 289 sets. After: 2,389 components, 303 sets.
- Mine: +13 components, 0 sets. 1 intended (Deck / Car interior mockup 999:16841). 12 accidental: section 810:6078 holds 6 local components ("Widget / Car / Dial ...", "Widget / Car / Image ...", "Widget / Car / Range and ..."), so cloning it for slide 42 duplicated them in ALL DESIGNS (inside 998:59159) and in DECK SCREENS (inside the hidden Deck 42 v1 frame 1003:45333). Not deleted (rule: delete nothing); safe for Jake to delete those 12 copies, nothing uses them.
- The rest (+110 components and +14 sets on Design System, 19 on NEW SCREENS) came from the other agents working in parallel.

## Not done
- Slide 2 and slide 44 still MISSING (public images and capture photos to supply).
- Deck 05 and 07 browsers crop at 900 px (built before the 1600 px crop rule); Deck 39 and 40 are whole boards scaled down (k 0.24 and 0.10); Deck 32 tiles are small (k 0.18).
- Mockup perspective is an affine approximation of the press photo, not a true perspective warp.
