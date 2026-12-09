# Glass capture: swapping in the cut crystal photographs

The Glass material (`web/src/glass/CutGlass.jsx`) draws its facets as a stand-in. As soon as this folder holds real photographs and `manifest.json` lists them, every Glass surface on the site and in both prototypes uses the photographs instead. No code changes.

**Photographs only. No AI-generated or AI-edited imagery, in line with the brand book.**

## Steps
1. Export each photograph as a JPG (or WebP) and copy it into this folder.
2. Open `manifest.json` in this folder and list the files, one entry per role:

```json
{
  "images": [
    { "role": "facet",   "file": "crystal-facet.jpg" },
    { "role": "edge",    "file": "crystal-edge.jpg" },
    { "role": "caustic", "file": "crystal-caustic.jpg" }
  ]
}
```

3. Reload the site. To go back to the drawn facets, set `"images": []`.

All three roles are optional. Add only the ones you have.

## The three roles
| Role | What to shoot | Where it shows | Size | Notes |
|---|---|---|---|---|
| `facet` | The cut pattern itself, straight on, filling the frame, on a black background | Fills the Glass frame behind the text plate, and the large panel behind the mode switch | 2400 px on the long edge, JPG quality 80, under 600 KB | Keep it dark overall with a few hard highlights. It replaces the drawn facets. |
| `edge` | A bevelled rim or a single cut line catching the light | The 1 px bright line round every Glass surface | 1200 px, under 200 KB | Only the brightest parts read, so high contrast works best. |
| `caustic` | Light thrown through the crystal onto a dark surface | Laid over the facets with a screen blend, so black disappears and light stays | 2400 px, under 600 KB | Must have a true black background or it will fog the surface. |

## Shooting notes
- Dark room, one hard light (a torch), cut glass on black card. Move the light, not the glass.
- Shoot straight on for `facet` so the pattern tiles cleanly at any card size. The image is scaled to cover the surface and centred.
- Leave the colour neutral. The drive mode tints the crystal in code, so a colour cast in the photograph would fight it.
- Edit for exposure and crop only.

## What stays the same whatever you drop in
- Text sits on a near-solid plate, so contrast stays at AA with any photograph.
- With reduced motion on, the light does not move.
- With reduced transparency on (system setting, or the switch on the Glass and Accessibility pages), the photographs are not shown at all and surfaces are solid.
