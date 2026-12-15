---
name: bentley-follow-the-system
description: "Bentley: the design system is the brief. Check every request against it and say so first when a request contradicts it (radius 0, 4px base); use the bentley-design-system skill"
metadata:
  type: feedback
---

Jake, 14 Dec 2026: he asked for 2px corners, I applied them, then he found the system already said radius 0. "You should be telling me that the radius was set to 0. So why am I setting the radius to 2?" He wants me to follow the design system and to get better at telling him when a request goes against it.

**Why:** the point of the Bentley task is one consistent system. Applying a one-off that contradicts it wastes his time and breaks the story.

**How to apply:** before any Bentley visual work, load the `bentley-design-system` skill (~/.claude/skills and the repo's .claude/skills) and read `design-system/DESIGN-SYSTEM.md`. If a request contradicts a rule, say so in the first line with the rule and where it lives, and ask which wins. If the request is silent on something the system covers, use the system's value. Rules today: radius 0 (full only for circles, switches, radios; native chrome excepted), spacing on a 4px base, three cards (white with shadow, black tile, glass block; tokens --card-*), one button set (Light green, Dark solid white, Glass with a grey-glass secondary and pressed states). Run `python3 scripts/ds-audit.py` (0 = clean) before saying done. Also: test motion in the BUILT site; the build turns 320ms into .32s, which once made every animation run in 0.32 ms. Related: [[bentley-ds-site-rules]], [[bentley-everything-in-ds]].
