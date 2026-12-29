# FX · CTA card

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/CtaCard/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

Discord and Support cards: `.tfx-cta-card` has the body on the left and art on the right; `--center` is the centred Support layout (Figma Discord 525:2621 / Suport 2189:69368). Inside: `__body > h3` (with a `.tfx-accent` phrase) + `p` + `__actions`. It uses an inner blue glow (`tfx-inner-glow-card`) and a gradient hairline. The consumer provides the art. The 3D Discord and support art wasn't exported.
