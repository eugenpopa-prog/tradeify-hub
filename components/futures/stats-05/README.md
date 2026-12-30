# Futures · Stats 05

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 3681:2649 / 3788:4444).

A proof strip, close to Stats 01 with more room around it and a visible divider: a review-site rating on top, then one card with three headline stats and three award badges (stacked on narrow screens). The section has a visually hidden heading for screen readers.

Placeholders: review-site rating row, three award badges (wreath, awarder logo, award title), and every stat value ("$XXXM+", "X%", "XX,XXX+"): Figma shows real-looking figures; put in current, confirmed numbers only.

Futures only: not for Perps or FX.

## Numbers

Figures marked `data-num` are filled from `data/futures-numbers.json` by `tools/numbers/apply.mjs`. Ones still empty in the data file keep their X placeholder. See [docs/numbers.md](../../../docs/numbers.md).
