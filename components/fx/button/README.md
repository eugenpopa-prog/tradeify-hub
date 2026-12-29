# FX · Button

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/Button/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

The CTA: `a|button.tfx-btn[data-hierarchy][data-size]` > `.tfx-btn__face`, with the bolt as the default right icon (Figma Button 331:895).

- Hierarchy: `primary` (light `tfx-primary-face` with a Nitrogen glow, which becomes Nitrogen on hover) · `secondary` · `outline`. Use **one Primary per view**. Outline is for dense UI only.
- Size: `l` 60 (hero, sections, navs) · `m` 48 (cards, forms) · `s` 39 (mobile nav; an 80% scale of M).
- States: `:hover` or `.is-hover`, and `disabled` or `aria-disabled="true"`. The disabled label is `tfx-text-disabled`, which corrects Figma's illegible label.
- Icons: put `i.tfx-bolt` or a Lucide `svg.tfx-icon` before or after the label. `.tfx-btn--block` makes the button full width.
- Labels are Title Case ("Explore Plans", "Start with 50k"). The consumer provides the label and the link.
