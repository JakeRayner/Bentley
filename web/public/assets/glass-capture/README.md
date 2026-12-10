# Glass capture: swapping in the cut crystal photographs

One step: **drop the photographs into this folder with these names.** Nothing else to edit.

| File name | What it is | Where it shows |
|---|---|---|
| `facet.jpg` | The cut pattern, straight on, filling the frame, on black | Fills every Glass frame behind the text plate, and the large panel behind the mode switch |
| `edge.jpg` | Highlight map: a bevelled rim or one cut line catching the light | The thin bright line round every Glass surface |
| `caustic.jpg` | Refraction map: light thrown through the crystal onto a dark surface | Laid over the facets with a screen blend, so black disappears and light stays |

`.jpg`, `.jpeg`, `.png` and `.webp` all work. All three are optional: add only the ones you have.

The site picks the files up by itself. `manifest.json` in this folder is written automatically when the site is started (`npm run dev`) or built (`sh build-public.sh`), so do not edit it by hand. To go back to the drawn stand-in for a layer, remove its file.

To check: open `#/glass/capture` on the site. It shows which of the three photographs are in use.

To publish: build and push the `gh-pages` branch as described in `DEMO.md`.

## Sizes
- `facet` and `caustic`: 2400 px on the long edge, JPG quality 80, under 600 KB.
- `edge`: 1200 px, under 200 KB.

## Shooting notes
- Dark room, one hard light (a torch), cut glass on black card. Move the light, not the glass.
- Shoot straight on for `facet`, so the pattern tiles cleanly at any size.
- Keep the colour neutral. The drive mode tints the crystal in code.
- `caustic` needs a true black background, or it will fog the surface.
- Photographs only. No generated or AI-edited imagery. Edit for exposure and crop only.

## Two tunings from the same photographs
- **Car:** the photograph covers the surface at full size. Large facets for a large, dark screen.
- **App:** the same photograph is tiled smaller and the refraction layer is turned down (`.cg-fine` in `web/src/proto.css`). Finer facets, less refraction, and contrast that holds outdoors.

## What stays the same whatever you drop in
- Text sits on a solid plate, so contrast stays at AA with any photograph.
- With reduced motion on, the light does not move.
- With reduced transparency on, Glass becomes a solid surface with a hairline.
