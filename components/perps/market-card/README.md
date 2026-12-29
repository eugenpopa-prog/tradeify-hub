# Perps · Market card

**Status: draft** · Brand: Perps only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: Perps design system (Claude), `project/components/MarketCard/` ([link](https://claude.ai/artifact/P2SfTiovxUm4GN5FGbu5Yq), version `1798554089-5564`, read 2026-12-29).

A price card for one perpetual market, from the "Market cards" social template: the coin disc, trading pair (`text-caption`) and asset name in Mona Sans Expanded, a "Mark Price" caption (`text-axis`), the price as a metallic figure (`figure-top` → `figure-bottom`, Expanded ExtraBold), a change chip, and a violet price line bleeding off the card's bottom with a glowing endpoint.

- The lead card has the 2px Iris border (`card-edge-lead`). Cards stacked behind it use `card-edge` and sit lower and smaller.
- Change chip: up is `success` text and border on `success-subtle`, with a ↗ arrow. Down is `loss` on `loss-subtle`, with ↘.
- Ground `card-ground`, radius about 16px at this scale (26px on the 1080 canvas), shadow `0 12px 34px #0009`.
- The consumer provides the pair, name, coin mark, price, change and the price series. Coin and company logos aren't kept in this system: the preview uses monogram discs. Use each issuer's official mark, from the Figma kit, in real artwork.
- Prices are snapshots. Never publish a price that isn't current.

Figures are samples from the design system, not live data.
