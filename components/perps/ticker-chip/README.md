# Perps · Ticker chip

**Status: draft** · Brand: Perps only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: Perps design system (Claude), `project/components/TickerChip/` ([link](https://claude.ai/artifact/P2SfTiovxUm4GN5FGbu5Yq), version `1798554089-5564`, read 2026-12-29).

A pill showing one market's live price, from the "Trading instruments" social template. It holds a coin disc, the symbol (`ticker-symbol`), a dot and the price (`ticker-price`), and the 24h change in `success` or `loss`. Set in Mona Sans Expanded Medium with tabular figures, on a `chip-ground` gradient with a 0.6px `chip-edge` hairline.

- Rows of chips run edge to edge, offset from each other and faded at both sides (`.tp-marquee`). In motion they scroll sideways (the site's `animate-marquee`). Under reduced motion they stay still.
- The consumer provides the symbol, coin mark, price and change. The preview uses monogram discs, not the real coin logos.
- Prices are snapshots. Never publish a price that isn't current.

Figures are samples from the design system, not live data.
