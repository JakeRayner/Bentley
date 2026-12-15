---
name: bentley-everything-in-ds
description: "Bentley: every component used in the car, app and web designs must live in the design system (site + Figma DS page); no private buttons like the old Web / Button"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 6894252a-d9fc-45fd-b641-6924e3eaff3a
  modified: 2026-12-14T11:31:21.656Z
---

Jake, 14 Dec 2026: "all of the designs and components from the app and web and car need to live in the design system". The web header had its own outline and white buttons (Figma "Web / Button", site `WBtn` with `wc-btn`): they must be DS components, or the screens must use the DS Buttons.

**Why:** the brief is one design system across car, app and web; private one-off parts break that story.

**How to apply:** before finishing any Bentley screen or component, audit it: every instance's main component lives on the Figma page "FINAL Design System" (735:112575; the old page 0:1 was deleted 14 Dec) and has a page on the site. Fixed 14 Dec: Web / Button swapped to DS Button (On dark = Secondary in Brand dark mode, Link = Text) on the DS page and the Web page; site `WBtn` now renders the DS `ctl-btn`; Environment Dock item, Launcher item, Hotspot marker moved from 1 Car into "12 In-car components" and added to the site. The App Glass parts on page 5 are the free Crystal concept and stay outside on purpose. Related: [[bentley-ds-site-rules]], [[bentley-figma-structure]].
