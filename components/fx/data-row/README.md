# FX · Divider & data row

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/DataRow/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

A market ticker entry: `span.tfx-datarow[data-status="up|down"]` > `__pair · __sep · __price · __chg`, placed inside `.tfx-ticker` (Figma Data row 513:1992). Up is `tfx-positive` and down is `tfx-negative`, and the sign is always shown ("EUR/USD • $ 1.02 +0.02%"). Values come from the consumer's price feed.
