# FX · Dropdown

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/Dropdown/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

A select-style menu: `.tfx-dropdown[data-open]` > `.tfx-dropdown__trigger` + `.tfx-dropdown__menu` with `[role=option][aria-selected]` (Figma Dropdown 1754:10357). The bundle script opens it, closes it and updates the label.
