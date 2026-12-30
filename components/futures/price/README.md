# Futures · Price

> **Live section.** On a real page, pricing comes from the homepage pricing section and stays in sync with it (Josh, December 30, 2026: unless Tradeify says otherwise). This component is a stand-in for design and previews. Don't ship its plans, prices or plan links. See [docs/live-sections.md](../../../docs/live-sections.md).

**Status: draft** · Brand: Futures only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: Futures design system (Claude), `project/components/Price/` ([link](https://claude.ai/artifact/83rxw7kFPhVrCgH6V8FSPt), version `1798550567-9688`, read 2026-12-29).

A plan price set in Tradeify Metric (`metric`) at 700, falling back to `expanded` Mona Sans. The current price uses `price` (28px) or `price-lg` (32px) in `ink`. When a plan is discounted, the original price appears beside it in `navy-150` at 20px/500 with a strike-through. A unit or term follows in `small`/`ink-subtle`. The consumer provides the amounts. Prices and promos are snapshots, so always take them from production checkout data.

Prices and promos are snapshots, not a live feed. Check them against production before reuse. Full prices only: this hub holds no sale prices or codes.

Changed from the design system: the sample prices are full prices ($136 and $174, from the new pricing page of December 28, 2026), with no struck-out sale price.
