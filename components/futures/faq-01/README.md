# Futures · FAQ 01

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 1022:3414 / 3785:8874).

A full FAQ for the affiliate program: headline, intro, seven questions that open and close, then a support card with two buttons and 3D artwork at both sides. The questions are native `<details>` elements, so they work with mouse, touch and keyboard (Tab, then Enter or Space) and need no script; the first one starts open. Different from the older `faq` component: this is the Figma section template.

**Placeholders:** commission rates (`XX%`, `X%`), payout threshold (`$X,XXX`), payout day and lock period (`XX`): fill from the current affiliate terms as snapshots. 3D artwork: headset and chat icon. Help Center and Discord buttons link to `#`.

Futures only: not for Perps or FX.

## Motion

See [docs/motion.md](../../../docs/motion.md#futures).

## Numbers

Figures marked `data-num` are filled from `data/futures-numbers.json` by `tools/numbers/apply.mjs`. Ones still empty in the data file keep their X placeholder. See [docs/numbers.md](../../../docs/numbers.md).
