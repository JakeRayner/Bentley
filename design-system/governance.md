# Governance

How the system stays one master that every team trusts.

## Ownership

- **Core team (Holistic Design, UX/UI):** owns `tokens.json`, the core components and these docs.
- **Platform contributors:** in-car HMI (with the Functional team), app, web and VW Group partners each nominate a design and an engineering contact.
- **UX/UI Forum:** the decision-making forum for anything that changes the brand layer or affects more than one platform.

## Layers and who can change them

| Layer | Example | Change route |
|---|---|---|
| Brand | `brand-green`, the typeface | Brand Communications approval only |
| Semantic | `action-primary`, `surface-raised` | UX/UI Forum |
| Platform | in-car type scale, touch targets | Platform lead plus core team review |
| Component | Button, Gauge | Contribution model below |

## Contribution model

1. **Propose:** raise a request with the problem, evidence and the platforms affected.
2. **Explore:** design it in a Figma branch, using only existing tokens where possible.
3. **Review:** a core team crit, an accessibility check (contrast, target size, screen reader and rotary focus) and a feasibility check with engineering.
4. **Forum:** cross-platform or brand-affecting changes go to the UX/UI Forum.
5. **Release:** merge the Figma branch, update `tokens.json`, regenerate the platform packages, publish versioned release notes.

## Sign-off gates (for a programme such as the Torcal home screen)

1. **Direction:** principles and mood boards signed off by the Head of Design.
2. **Foundations:** tokens and themes signed off by the UX/UI Forum, including VW Group alignment for shared apps.
3. **Components and screens:** usability tested, then signed off by the product owner and engineering.
4. **Vehicle validation:** driver distraction and legibility testing on the target display, then HMI release.

## Versioning

Semantic versioning on `tokens.json` and every platform package. The vehicle generations pin a major version, so a Torcal on v1 is never broken by a v2 change made for a later car. That is how the system respects different platform lifecycles.
