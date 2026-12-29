# Perps · Volume card

**Status: draft** · Brand: Perps only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: Perps design system (Claude), `project/components/VolumeCard/` ([link](https://claude.ai/artifact/P2SfTiovxUm4GN5FGbu5Yq), version `1798554089-5564`, read 2026-12-29).

A chart card for a trading-volume figure, from the "Trading volume" social template. It shows a caption ("Total Trading Volume", `text-caption`), the total as a metallic figure with its change in `success`, and the period ("7D") on the right. Below sits an area chart: a 2px `brand-strong` line over a violet fade, dashed `card-edge` gridlines, axis labels in `text-axis` on the right and bottom, and a selected point (violet dot with a white ring and a glow) on a dashed crosshair.

- The tooltip is a small `card-ground` panel with a hairline and shadow. It holds a timestamp with a violet marker, then two columns (Volume, Trades) split by a `plum` divider, with values as small metallic figures.
- The lead card has the Iris border and the light above its top edge. A second card can sit offset behind it with `card-edge`.
- The consumer provides the series, the selected point and the figures. Volume figures must match production.

Figures are samples from the design system, not live data.
