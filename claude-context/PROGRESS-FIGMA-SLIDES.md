# PROGRESS, editable deck slides in Figma (16 Dec, for the 08:00 presentation)

Figma BY-26, new page **DECK SLIDES (editable)** 1071:14710, directly after PART 2 SCREENS: https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14710

Source: the live deck `web/src/pages/Deck.jsx` (39 slides). Nothing deleted, nothing detached, nothing moved between pages.

## How the slides are built
- 39 frames, 1920 x 1080, named "01 Title" to "39 Thank You", grid of 8 per row, 200 gap. Slide frames clip their content.
- Background: #040404 with the dark infotainment background (the deck export `deck/g/bg-dark.jpg` of layer 1038:204410, which is vector, not an image) as an image fill. Slide 7 is white. Slide 10 is half white, half dark.
- Words: live text, Bentley Light (eyebrows and slide numbers Bentley Regular), white on dark, black on light. Titles in Title Case, labels in sentence case.
- Logo: instance of Logo / Bentley Wings 237:72503 (Background=Black; Background=White on slide 7), bottom left. Slide number bottom right. Slide 10 has no footer, as in the deck.
- Screens: instances of components made in place from the original frames (map below), scaled with rescale. Edit the component on its own page and every slide updates.
- Photos, benchmark collage, exploration wall, live site shots and design system site shots: rectangles with image fills, named "Image: <file>" (93 files uploaded from `web/public/deck`).
- Phone frames and browser frames are plain frames around the instance. Web pages are cropped to the top of the page by a clipping frame (needed to crop a 6,406 px page); the cabin crop on slide 19 and the small crops on slides 3, 31 and 38 clip for the same reason.
- Diagrams (slide 4 process, slide 37 ways of working): live text, lines and two vector curves.
- Slide 36: empty frame "Image slot: Comfort particles capture" 700 x 480 with the caption "AI-generated stand-in".

## Slides (all 39 built)
| Slide | Frame | Link |
|---|---|---|
| 01 Title | 1071:14711 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14711 |
| 02 The First UX Playbook | 1071:14732 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14732 |
| 03 The Brief | 1071:14751 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14751 |
| 04 The Process | 1071:14769 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14769 |
| 05 Brand Book, Audit and Benchmarking | 1071:14787 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14787 |
| 06 Figma Exploration Wall | 1071:14805 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14805 |
| 07 The Brand Book Is Light | 1071:14822 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14822 |
| 08 The Car Is Dark | 1071:14841 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14841 |
| 09 Three Touchpoints, Three Different Bentleys | 1071:14860 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14860 |
| 10 Light and Dark | 1071:14878 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14878 |
| 11 Car Home, Dark | 1071:14879 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14879 |
| 12 App Home, Dark, Light and Flat | 1071:14897 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14897 |
| 13 Website and Configurator, Light and Dark | 1071:14915 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14915 |
| 14 The Curation Engine on the HMI | 1071:14933 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14933 |
| 15 Curation in the App and on the Web | 1071:14951 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14951 |
| 16 The Design System | 1071:14969 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14969 |
| 17 Part 1 Divider | 1071:14987 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-14987 |
| 18 Home Screen Template | 1071:15006 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15006 |
| 19 Head Unit and Kombi | 1071:15024 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15024 |
| 20 Climate, Car and App | 1071:15042 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15042 |
| 21 Controls Around the Car, and Charging | 1071:15060 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15060 |
| 22 Choosing the Controls | 1071:15078 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15078 |
| 23 Home Layouts and Rest Views | 1071:15096 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15096 |
| 24 Media, Navigation and CarPlay | 1071:15114 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15114 |
| 25 App and Web, Light | 1071:15132 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15132 |
| 26 Detox and Splash | 1071:15150 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15150 |
| 27 Group-Aligned, Industry-Proven | 1071:15168 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15168 |
| 28 Render Driven | 1071:15186 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15186 |
| 29 All the Part 1 Screens | 1071:15204 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15204 |
| 30 A New Standard | 1071:15222 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15222 |
| 31 Mood Boards | 1071:15242 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15242 |
| 32 The Three Directions | 1071:15260 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15260 |
| 33 Card Surface Options | 1071:15278 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15278 |
| 34 More Glass | 1071:15296 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15296 |
| 35 Bentley Glass and iOS Glass | 1071:15314 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15314 |
| 36 Torcal and Cumbria Crystal | 1071:15332 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15332 |
| 37 Ways of Working | 1071:15349 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15349 |
| 38 Critical Analysis and AI | 1071:15367 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15367 |
| 39 Thank You | 1071:15385 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-15385 |

## Later click steps of the stepped slides (13 frames, below the grid at y 7000)
The deck shows these on a second or later click. They are not part of the 39; delete the row if not wanted.
| Frame | Id | Link |
|---|---|---|
| 11 Car Home, Dark (step 2) | 1076:45978 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-45978 |
| 13 Website and Configurator, Light and Dark (step 2) | 1076:46158 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-46158 |
| 13 Website and Configurator, Light and Dark (step 3) | 1076:46901 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-46901 |
| 14 The Curation Engine on the HMI (step 2) | 1076:47164 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-47164 |
| 15 Curation in the App and on the Web (step 2) | 1076:47533 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-47533 |
| 18 Home Screen Template (step 2) | 1076:47586 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-47586 |
| 19 Head Unit and Kombi (step 2) | 1076:47819 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-47819 |
| 21 Controls Around the Car, and Charging (step 2) | 1076:48323 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-48323 |
| 22 Choosing the Controls (step 2) | 1076:48828 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-48828 |
| 23 Home Layouts and Rest Views (step 2) | 1076:49025 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-49025 |
| 32 The Three Directions (step 2) | 1076:49759 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-49759 |
| 32 The Three Directions (step 3) | 1076:50225 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-50225 |
| 32 The Three Directions (step 4) | 1076:50691 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1076-50691 |

## Frames turned into components in place (old frame id -> new component id)
Same parent, same position, same name. Old ids no longer exist; use the new ids. The DECK PAIRS clones were not touched.

### PART 1 SCREENS (1039:86043)
| Frame | Old id | New component id | Link |
|---|---|---|---|
| Home, resting | 1041:24608 | 1071:41882 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41882 |
| Home, ring controls | 1041:24846 | 1071:41883 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41883 |
| Home, charging | 1041:25295 | 1071:41884 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41884 |
| Home template | 1043:56688 | 1071:41885 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41885 |
| Home, populated | 1043:56862 | 1071:41886 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41886 |
| Home, Bentley | 1043:56887 | 1071:41887 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41887 |
| Home, Comfort | 1043:56911 | 1071:41888 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41888 |
| Home, Sport | 1043:57146 | 1071:41889 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41889 |
| Home, Refresh | 1043:57387 | 1071:41890 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41890 |
| Home, Dirt and Trail | 1043:57629 | 1071:41891 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41891 |
| Home, Snow and Grass | 1043:57871 | 1071:41892 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41892 |
| Dial screen | 1043:58113 | 1071:41893 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41893 |
| Customise controls | 1044:50080 | 1071:41894 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41894 |
| Rest, car in the mode light | 1044:50304 | 1071:41895 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41895 |
| Rest, time only | 1044:50412 | 1071:41896 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41896 |
| Rest option A, photo and clock | 1044:50506 | 1071:41897 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41897 |
| Rest option B, mode light and clock | 1044:50712 | 1071:41898 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41898 |
| Rest option C, photo tile and dial (not used on a slide) | 1044:50840 | 1071:41899 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41899 |
| Kombi, drive | 1044:51063 | 1071:41900 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41900 |
| Kombi, park | 1044:51105 | 1071:41901 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41901 |
| Head unit home (not used on a slide) | 1044:51119 | 1071:41902 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41902 |
| Media, full screen | 1045:45122 | 1071:41903 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41903 |
| Navigation, full screen | 1045:45255 | 1071:41904 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41904 |
| CarPlay, inset | 1045:45422 | 1071:41905 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41905 |
| Doors | 1050:36997 | 1071:41906 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41906 |
| Detox | 1051:30956 | 1071:41907 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41907 |
| App home, Light | 1040:32816 | 1071:41908 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41908 |
| App home, Dark | 1040:32838 | 1071:41909 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41909 |
| App home, Dark, Reduce transparency | 1040:32860 | 1071:41910 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41910 |
| App climate, Dark | 1041:16568 | 1071:41911 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41911 |
| App doors and sunroof, Dark | 1041:42385 | 1071:41912 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41912 |
| App charging, Dark | 1043:53053 | 1071:41913 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41913 |
| App home, Bentley | 1045:44345 | 1071:41914 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41914 |
| App home, Comfort | 1045:44381 | 1071:41915 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41915 |
| App home, Sport | 1045:44417 | 1071:41916 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41916 |
| App home, Refresh | 1045:44453 | 1071:41917 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41917 |
| App home, Dirt and Trail | 1045:44489 | 1071:41918 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41918 |
| App splash, Dark | 1047:41520 | 1071:41919 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41919 |
| Web Torcal page, Light, Desktop | 1051:32381 | 1071:41920 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41920 |
| Web Torcal page, Dark, Desktop | 1051:32661 | 1071:41921 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41921 |
| Web Torcal page, Light, Mobile | 1051:32985 | 1071:41922 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41922 |
| Web Torcal page, Dark, Mobile | 1051:33147 | 1071:41923 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41923 |
| Web configurator, paint step, Light, Desktop | 1051:33376 | 1071:41924 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41924 |
| Web configurator, paint step, Dark, Desktop | 1051:33588 | 1071:41925 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-41925 |

### PART 2 SCREENS (993:13210)
| Frame | Old id | New component id | Link |
|---|---|---|---|
| Glass, car home | 993:14416 | 1071:53683 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53683 |
| Glass, app home | 993:14759 | 1071:53684 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53684 |
| Metal and stone, car home | 993:15640 | 1071:53685 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53685 |
| Metal and stone, app home | 993:15983 | 1071:53686 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53686 |
| Wood and copper, car home | 993:16144 | 1071:53687 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53687 |
| Wood and copper, app home | 993:16328 | 1071:53688 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53688 |
| Mood board: Glass | 993:29258 | 1071:53689 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53689 |
| Mood board: Metal and stone | 993:29260 | 1071:53690 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53690 |
| Mood board: Wood and copper | 993:29262 | 1071:53691 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53691 |
| Glass A, app home | 993:28969 | 1071:53692 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53692 |
| Glass G, app home | 993:29113 | 1071:53693 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-53693 |

### Originals that live on other pages (the deck shows them; converted in place on their own page)
| Frame | Old id | New component id | Link |
|---|---|---|---|
| Climate, detailed (NEW DESIGNS) | 777:114245 | 1071:64557 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-64557 |
| Idea 1, car with dial tiles (NEW DESIGNS) | 810:6446 | 1071:64558 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-64558 |
| Idea 4, image and watch tiles (NEW DESIGNS) | 810:7965 | 1071:64559 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-64559 |
| Environment home, Sport (NEW DESIGNS) | 694:82860 | 1071:64560 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-64560 |
| Idea 1, car with dial tiles, Comfort (NEW DESIGNS) | 865:12531 | 1071:64561 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-64561 |
| Slide 31, tyre pressure, car (NEW SCREENS (16 Dec)) | 1001:25897 | 1071:68423 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-68423 |
| Web / Curation Engine / Bentley / Glass / Desktop (WEB SCREENS (16 Dec)) | 1000:12989 | 1071:69747 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-69747 |
| Surface options in situ (KEY SCREENS) | 988:5074 | 1071:154823 | https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=1071-154823 |

## Which slide uses what
- 03: web Torcal dark, Home resting, App home Dark, Glass car home. 11: Home resting in the cabin. 12: App home Dark, Light, Reduce transparency. 13: web Torcal Light desktop and mobile (steps: Dark; configurator Light and Dark). 14: six Curation homes (step: Dial screen). 15: five app Curation homes (step: web Curation slice).
- 16: mosaic of design system site shots and widget board shots (images) with app instances. 18: Home template (step: Home, populated). 19: Home, populated in the cabin and Kombi, drive (step: Kombi drive and park). 20: Climate, detailed and App climate. 21: Home, ring controls in the cabin (step: ring controls, charging, App charging). 22: Customise controls. 23: Home populated, Dial screen, Rest option A (step: Rest car, Rest time, Rest option B, Detox). 24: Media, Navigation, CarPlay. 25: App home Light, web Torcal Light. 26: Detox, App splash. 28: Climate, Doors, Home charging, tyre pressure. 29: 28 instances.
- 31: three mood boards. 32: Glass, Metal and stone, Wood and copper car homes (steps: each with its app home). 33: Surface options board (33 stand-in labels hidden in the instance). 34: four glass ideas from NEW DESIGNS. 35: Glass A and Glass G app homes. 38: Glass car home.

## Not done, or different from the deck
- Slide 16: the two link rows ("Web design system", "Figma") have no icons; the widget boards in the mosaic are images, not widget instances.
- Slides 5 and 6: tiles are image rectangles in a tilted grid (28 and 60 tiles, 19 and 45 files).
- The cabin photo is the deck file `cabin-mockup.jpg` as an image fill, not an instance of Jake's mockup frame 995:72077.
- The title gradient ("shine") is plain white. Eyebrow numbers are white, not Heritage White (text is white or black only).
- Slide 28: one stand-in label hidden inside the tyre pressure instance (an instance override, the component is unchanged).
- Slide 33 still shows the board on its pale background, as the deck does.
- Rest option C 1044:50840 and Head unit home 1044:51119 were turned into components but no slide uses them.
