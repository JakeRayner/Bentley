# Bentley Design System: the rules

One design system for the car, the app and the website. This file is the reference for anyone, person or agent, building with it. If a request breaks a rule here, say so before building (see "When a request breaks the system").

- Site: https://jakerayner.github.io/Bentley/ (source: `web/src`, branch `presentation-16-dec`)
- Figma: BY-26, file `b1439ZjOEc1e7kGeahpbtl`. Everything is on one page, "FINAL Design System" (735:112575), laid out in the same order as the site menu (see "Figma structure").
- Check: `python3 scripts/ds-audit.py` reports anything off the radius and spacing rules. `--fix` corrects it.

## 1. The idea

Consistency is the point of the task. The brand book is light and the car is dark, so the system has to make both feel like one family.

- **Three modes:** Light, Dark and Bentley Glass (Glass for short). The switch is sun, moon and the Bentley B. Glass is dark only.
- **Two experiences, not touch points:** Brand is choosing a Bentley (brochure, website, configurator). Vehicle is owning one (HMI and Kombi, the connected car app, the watch, phone widgets).
- **One rule ties them:** anything dark uses the car's components and surfaces. Put the app or the website into Dark and it matches the car. Light uses the brand components. There is no Brand / Vehicle toggle.

## 2. Primitives

| Primitive | Rule |
|---|---|
| **Radius** | **0.** Every surface and control is sharp: cards, buttons, inputs, tiles, widgets, sheets, imagery, in every mode. The only other value is **full**: circles, switches, radios, dots. Native iOS and Android chrome and device frames keep their platform's corners. |
| **Spacing** | **4 px base.** Steps: 2 (hairline gaps only), 4, 8, 12, 16, 24, 32, 48, 64, 96. Every padding, margin and gap is a multiple of 4. |
| **Colour** | Bentley Green `#183319`, Heritage White `#DCD8C0`, White `#FFFFFF`, Black `#040404` (never `#000000`). Heritage 50 `#FBFAF5` is the box behind specimens in Light. |
| **Text colour** | Black on light, white on dark. No grey for labels, values or descriptions: build hierarchy with size and weight. |
| **Type** | Bentley (Light and Regular), Bentley Expanded for small caps labels. Web: Display 104/104, H1 64/68, H2 40/46, H3 24/32, Body 18/28, Label 14/20 caps. App: Display 44/48, H1 32/38, H2 20/26, Body 17/24, Label 13/16 caps. In-car: Display 112/120, H1 64/72, H2 44/52, Body 32/44, Label 28/36 caps. |
| **Icons** | The library only (`web/src/icon-paths.js`, Figma "Icon Library" board on the FINAL Design System page). 24 px box, 1 px line at any size. Add to the Figma library first, then the site. |
| **Motion** | Durations: instant 100, quick 200, base 320, slow 560, deliberate 800, ambient 1200 ms. Easings: standard, enter, exit, bentley, linear. Nothing appears instantly: toasts pop up from the foot, sheets slide up, alerts fade in from 96%, tabs move on one sliding line. Reduced motion: a short fade. |

## 3. Surfaces: three cards

One card per mode. Every card in the system draws from the same tokens (`--card-bg`, `--card-shadow`, `--card-raised-shadow`, `--card-blur` in `web/src/bb.css`).

| Mode | Background | Card | Card raised |
|---|---|---|---|
| **White** | `#FFFFFF` | White on white, with a shadow: `0 1 2 #040404 3%, 0 8 24 #040404 5%` | Deeper shadow: `0 2 4 3%, 0 16 48 7%` |
| **Black** | `#040404`, lit by the drive mode | The dark tile, the car's card: white 7% to 2% top to bottom, blur 24, a shine along the top edge | The same tile with a stronger shine |
| **Glass** | `#050505` with the haze: heavy blurred light behind everything | Frosted block: white 13% to 3.5%, blur 28, saturate 160%, a subtle top shine | The same block with a stronger shine |

Glass rules: light bleeds through every block, so there is always some transparency. No outlines, no dark ring around a block, the shadow falls below only. White is the only flat app.

## 4. Components

- **Buttons: one set, everywhere.** Primary, Secondary, Tertiary, Text; 390 wide (56 high, Small 44 high); all caps, 0.12em tracking; radius 0. A button fills narrower layouts (on a web page the layout sets 320, or 240 small).
  - Icon buttons are the same button: icon and text (the icon to the left of the words), icon alone at 390, and icon alone square (56 x 56). There are no other sizes. Every one has the five states: Default, Pressed, Disabled, Loading, Success.
  - The app's lock and unlock buttons are the 390 icon button, filling their half of the row.
  - Light: Primary Bentley Green, Secondary outline, Tertiary Heritage fill.
  - Dark: Primary solid white, Secondary white outline, Tertiary subtle fill. The old in-car glass buttons are retired.
  - Glass: Primary the bright glass block, Secondary the quieter grey glass (as the HMI uses today), Tertiary clear glass.
  - Every button has a pressed (touchdown) state that looks different from default, in every mode.
- **Controls in Dark and Glass are the vehicle's:** segmented control, tabs, cells, toggle cards, switches, inputs. The flat outlined dark segmented control and tabs are retired.
- **Inputs** are 390 wide, the same as the buttons.
- **Radio and checkbox:** a 1 px outline, 24 px. Radio: a ring, and a 12 px dot when selected. Checkbox: a square, filled with the library tick when selected. The same drawing in every mode; only the colour changes (green in Light, white in Dark and Glass).
- **Segmented control in Dark and Glass:** a glass block; the selected segment has no fill, only the white line and its glow along the foot.
- **One switch.** Green when on in Light, the lighter fill in Dark, white in Glass. Widgets use the same one.
- **Maps** are the Kombi street map (`StreetMap`), in the Centre View, the Navigation widget and the Map component.
- **IODs** are dark tiles with a 0.5 px coloured edge and shine.
- **Kombi camera area:** Jake's shape (Figma 839:188858), grey at 20%, no outline, wherever the Kombi is drawn. The Kombi's range, time, mode and gear are components too (Screen Furniture).
- **Drive mode rings** are the glass ring: a 2.5 px stroke of white light that brightens and fades round the circle, never a flat outline.
- **Widgets hug:** 520 wide, as tall as what is in them.
- **In the car a part is the system part at 1.5:** scale it, so the text scales with it. Never stretch it.
- **Labels** (was Environment): dock item, launcher item, hotspot marker.
- **Doors diagram** uses the top-down render of the car in every mode.
- **Climate strip** follows Figma 534:32576.
- **Car:** Dark and Glass are the designed modes. The in-car components also exist in Light (the daylight theme), so the light car in the examples is built from components too.
- **App nav bar:** four variants: Large, Standard, Top Level (no back button) and Title Only. The buttons and the tab bar sit on Apple's glass exactly as the iOS kit draws it (two layers, Fill + Shadow and Glass Effect; no stroke), in Light, Dark and Glass. It is its own component, iOS Glass. In Dark the header has no fill. On Android the gesture bar carries the fill of the navigation bar above it. Titles are all caps in Bentley Light. The Dashboard has no header, only the status bar. A page with nothing to act on shows its title alone (Notifications has no search or bell). In Glass the header has no fill. The tab bar is frosted (background blur 24) so content blurs as it passes under.
- **App:** Light is flat. Dark follows the car (lit black screen, dark tiles). Glass follows the car glass. Native iOS and Android bars stay as the platform draws them.
- **Ask Bentley:** the assistant is a crystal orb in three states: Default, Thinking (two arcs of light), Speaking (rings rippling out). Jake's artwork, 400 x 400 with the orb centred; the black behind it is taken out of the files and the edge feathered in a circle. It sits on a dark surface, in every mode, and the drive mode colours the glow behind it. In the app, talking to it is a dark screen: what you said, the orb, what it says, then the replies as buttons.
- **Page indicator:** dashes, not dots. In-car 32 x 4 with an 8 gap, app 16 x 2 with a 4 gap, radius 0. The current page is 100% opacity, the others 30%.
- **Glass never sits on glass.** A button on a glass card, an alert or a frosted panel over an image is the solid white primary (then a white outline, then a flat tint), never a glass button.
- **Every web slice has a Desktop and a Mobile version**, on the site and in Figma. A full-width image slice is the Image Mosaic (the Image Grid is retired).
- **Slice:** a page is a stack of full-width slices: White, Black, or a full-bleed photograph for Glass. A component takes its look from its slice. Never recolour a component in an instance: pick the Light, Dark or Glass component that matches the slice.
- **Web imagery** is high resolution (1,920 px and up) and every slice of a page uses a different photograph. The originals are in `web/public/ds/web/hi`.
- **Banner:** the lighter pane behind the frosted panel is a square, cut out where the panel covers it, so only its top and side show.
- **Card in Glass:** the same card as on black, sitting on one glass card. No glass fill on its text.
- **The website does not switch mode.** Each slice of a page picks one of the three themes, Light, Dark or Glass, so one page can carry all three. A slice with a glass card over an image takes the solid button.
- **Everything used in a screen lives in the system.** No private one-off components. If a part is missing, add it to the system first (Figma master and a page on the site), then use it.

- **Never scaled.** Examples and specimens are drawn at real size. A page never shrinks a component with a transform: a 1 px outline must land on a whole pixel. The Surfaces examples are columns of 520 that wrap to fit the page, and they use each component at its own size (no local restyling; a part only takes the width of its cell).

## 5. Site structure

Foundations (Colour, Surfaces, Typography, Layout and Frames, Motion, Icon Library, Logos, Imagery, Drive Modes), Components (the shared set), Vehicle Components (In-Car, App), Brand Components (Website and Configurator), Examples (In-Car, App, Website).

Page rules: one page per component or group, labels above components, specimens sit in a box in every mode, the page's own cards follow the mode, examples are built only from system components.

## 6. Figma structure

One page, "FINAL Design System" (735:112575). It matches the site one to one: same order, same names, same three modes.

- **Rows, in menu order:** Foundations, Components, Vehicle Components (In-Car, then App), Brand Components, Examples. One board per site page and mode, named `Section / Page / Mode`.
- **Components:** named as the site page, with a prefix for where they belong (`In-Car /`, `App /`, `Web /`, none for the shared set) and the mode at the end (`Button / Light`, `Button / Dark`, `Button / Glass`). Pick the mode by picking the component: Light for brand screens, Dark and Glass for anything dark.
- **Variables, four collections only:** Colour (the Colour page, same names), Mode (Light, Dark, Glass: Surface/Background, Surface/Card, Text/Primary, Action/Primary, Action/Text, Line/Hairline), Spacing (Space/2 to Space/96), Radius (None, Full).
- **Text styles:** the Typography page, per platform: `Web/`, `App/`, `In-Car/` then Display, H1, H2, H3 (web only), Body, Label, Caption.
- **Effect styles:** the three cards and their raised states: `Card/White`, `Card/Black`, `Card/Glass`, each with `raised`.
- **Icons and logos:** the Icon Library and Logos boards on the same page. Every icon in a component is an instance of a library icon.
- **Examples** are built from component instances. A part stays plain layers only where the screen draws it differently from its component; that is a finding to fix on the site, not to hide.
- **Layout:** auto layout, horizontal or vertical, with parts grouped and spaced. No grid layouts. Clipping is off, except where it crops a picture, rounds a device screen or holds a light effect inside its stage.
- **Names say what the thing is.** A component or variant is never a number. Tabs are `Selected=Tab 1`, telltales carry their name (`Turn signal left`), the mode selector is `Mode=Sport`. If a part has no name on the site, name it on the site first.
- **A page is not a component.** Documentation sections (Typography, Layout and Frames, Motion, Imagery, Drive Modes) are plain named frames. Only real parts are components, one per thing and per mode, never one set that wraps a page.
- **Surfaces board:** per surface (White, Black, Glass) the components `Surfaces / Background`, `Card`, `Card Raised`, and the example cards `Surfaces / Modal`, `Quick Settings`, `Settings`, `Form`. The example is four columns of 520, built from instances: widgets from In-Car / Widgets, controls from Components. On a glass card the buttons are the Dark set (no glass on glass).
- **Components stretch.** Inputs, cells, buttons and the segmented control keep their designed width as the default and fill a wider cell when placed in one. The Segmented Control is three instances of its own Segment.
- **Hug:** every frame hugs what is in it, width and height. The only fixed sizes are a component's own designed size (a 390 button, an input, a device screen), table cells (so columns line up) and picture crops.
- **Nesting:** a part used inside another part is an instance of the real component (a switch in a row goes back to the Switch).
- **Text in components** is auto width when it is one line, so changing the words never wraps at the old width.
- Collections named "zz Old, ..." are the previous variables. They are hidden from the pickers and stay only because the NEW DESIGNS screens are still bound to them. Do not use them. The page "Old masters, still used by NEW DESIGNS" (806:25657) holds 21 previous masters for the same reason.
- To refresh Figma from the site: `scripts/figma-capture/` (v4: `freeze3.mjs` freezes the built site, `process4.js` builds the boards and component sets, `link4.js` places nested instances and scales them, `hug4.js` makes every frame hug, `glass4.js` draws the iOS glass, `layout4.js` lays the page out).

## 7. Writing

British English. No em dashes. No middle dots as separators. Bentley voice: simple, confident, authentic (skill: `bentley-writing`).

## 8. When a request breaks the system

The system is the brief. Before building anything:

1. Check the request against sections 2 to 4.
2. If it contradicts a rule, say so in the first line, with the rule and where it lives. Example: "The system sets radius to 0 (Layout and Frames). You're asking for 2. Change the system, or keep 0?"
3. If the answer is to change it, change the rule here, the token, the site and Figma together, then run the audit. Never apply a one-off.
4. If a request is silent on something the system covers (corner, spacing, colour, button, card), use the system's value without asking.

## 9. Before saying anything is done

- `python3 scripts/ds-audit.py` reports 0.
- The page is checked in Light, Dark and Glass.
- Motion is checked in the built site, not only in dev (the build rewrites `320ms` as `.32s`).
- Icons are library icons at 1 px; close buttons are 16 px.
- The same change is in Figma, or listed as still open.
