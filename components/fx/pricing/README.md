# FX · Pricing

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/Pricing/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

The plan selector plus price cards: `button.tfx-plan[aria-pressed]` (Lightning · Growth · Select, with a `.tfx-tag`) and `.tfx-price(--popular)` > `__head`, `__body > dl.__rows > .__row`, `__foot` (Figma Pricing 2056:34756). Four per row in `.tfx-grid-4` (gap 16). Prices are in Nitrogen. Every figure and rule must come from production. Put a compliance footnote in small grey text below.

Prices and promos are snapshots, not a live feed. Check them against production before reuse. Full prices only: this hub holds no sale prices or codes.
