# FX · Accordion

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/Accordion/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

The FAQ list: `.tfx-accordion > .tfx-acc[data-open]` > `button.tfx-acc__head` (title and a mono `[+]` or `[-]` glyph) + `p.tfx-acc__body` (Figma Accordion 513:1967). The bundle script toggles it. Place it in the 874px `.tfx-narrow` column.
