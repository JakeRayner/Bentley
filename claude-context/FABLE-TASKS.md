# Fable tasks: the glass surfaces (16 Dec)

**DONE 16 Dec** (see STATUS.md, top entry): sections 1, 3 and 4 complete; plates in (Glass VAR01, Metal VAR01, Wood VAR03); P2 / Stage added. The Ask Bentley orb and DS buttons were left as they are.

Everything else is built. Fable finishes the glass only. File BY-26. Add only: never delete Jake's nodes.

Rules: radius 0 (full only on rings), 4 px spacing, text black or white, DS icons at 1 px, legibility beats texture, every text passes WCAG AA. Glass is cut, not frosted. Borrow Apple's layering, not its shapes.

## 1. The master components (do these first: every screen updates)
Page "Part 2: material directions", section Components https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12837
- [x] `P2 / Card` https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12838, variants `Material=Glass, Mode=Dark, Size=Car` and `Size=App`. The background layer "Surface" is a plain `Surfaces / Card / Glass` instance. Replace it with the finished glass.
- [x] `P2 / Ring Control` https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12839, `Material=Glass, Mode=Dark` (Car 104 px and App 56 px). Layer "Ring" > "Surface".
- [x] `P2 / Climate Bar` https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=963-12840, `Material=Glass, Mode=Dark`. Layer "Surface".

## 2. Plates (leave for Jake's captures)
Every glass frame has a background rectangle named `Plate: Glass car dark` or `Plate: Glass phone dark`, and a "Stage light" ellipse. Keep the plate as a plain dark placeholder so Jake can drop the capture-room images in. Tune the stage light only if needed (soft, no glow under the car).

## 3. Frames to check once 1 is done (Glass layout)
Page "Car and app screens" https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9350
- Group 1 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9351: Car home, controls https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9352; Rest state 1 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9521; Rest state 2 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9618; Rest state 3 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9706; Rest state 4 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9760; Car charge https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=965-9793; App home https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=967-9734; App charge https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=967-9886; App Curation preconditioning https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=967-10009
- Group 2 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=968-10067: Ask Bentley, car https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=968-10068; Ask Bentley, app https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=968-10193; App, edit the car home https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=968-10313; App, calendar to car https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=968-10550; Car home, destination from calendar https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=968-10675
- Group 3 https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=969-10629: App wellbeing https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=969-10630; App music to the car https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=969-10759
- Direction Glass: Car home, Glass https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=970-12805; App home, Glass https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=971-18067

## 4. After the glass
- [x] Measure contrast on the finished glass and replace the "about 16:1 (estimate)" lines under each frame with the real ratio.
- [x] The Ask Bentley orb uses `In-Car / Ask Bentley / States / Glass` (Speaking). Make sure it reads as the same cut glass.
- [x] Optional: the CONFIRM PLAN and SEND TO CAR buttons are DS `Buttons / Glass` instances; leave them unless the DS button changes.
