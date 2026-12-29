# FX · Global Nav

**Status: draft** · Brand: FX only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: FX design system (Claude), `project/components/GlobalNav/` ([link](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm), version `1798550619-2fc0`, read 2026-12-29). Candidate source: built from `Liviuas/tradeify-fx-design-system@5ae3a9f`, not confirmed by the FX team.

The product switcher strip above the nav bar: `.tfx-globalnav` > `__products` (Futures · Perps · Forex, with `aria-current` on the active one) + `__promo` (`.sep` slashes and `.tfx-code-chip`) (Figma Global Nav 518:4101). Promo copy is time-bound and must come from the live site.

Prices and promos are snapshots, not a live feed. Check them against production before reuse. Full prices only: this hub holds no sale prices or codes.

Changed from the source: the promo strip's sale offer and code are replaced by a placeholder.
