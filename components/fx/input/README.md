# FX · Input

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/Input/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

A text field: `.tfx-field[data-state][data-size]` > optional `label.tfx-field__label`, `.tfx-input > input`, and `.tfx-field__help` (Figma Input 513:1756).

- States: default · typing (applied automatically on `:focus-within`, with a Nitrogen border) · filled · success · error. Sizes: `l` and `m`.
- Width is 291px by default. Use `.tfx-field--fluid` for full width. The radius is 10px, an input-only exception to the scale.
