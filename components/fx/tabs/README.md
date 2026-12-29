# FX · Tabs

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/Tabs/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

A segmented tab list: `.tfx-tabs[role=tablist]` > `button.tfx-tab[role=tab][aria-selected]`, with an optional bolt or icon (Figma Tabs 910:12275 / Tab 910:12191). The bundle script switches `aria-selected` on click. Used for Daily / Classic / Direct and 1-Step / 2-Step.
