# Futures · How It Works 01

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 1022:3409 / 3785:4391).

Three steps to a payout: a badge, a headline, three cards (photo on top, a green time pill, step title and one line), then the Get funded button, over a soft green band. Cards sit side by side on desktop and stack on mobile. Use it high on a landing page to explain the path from sign-up to payout.

**Placeholders:** the three step photos (each with its overlay chips: account created, funded balance, payout amounts); day counts (`X`), capital (`$XXXk`) and profit split (`XX%`): fill from the current offer and treat them as snapshots. The Figma button carried a discount label; it was removed. Button links to `#`.

Futures only: not for Perps or FX.

## Numbers

Figures marked `data-num` are filled from `data/futures-numbers.json` by `tools/numbers/apply.mjs`. Ones still empty in the data file keep their X placeholder. See [docs/numbers.md](../../../docs/numbers.md).
