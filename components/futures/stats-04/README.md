# Futures · Stats 04

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 3681:2648 / 3785:8522).

A partner-program stat bar: one navy card with four stats, each with a small icon tile, a big green value and a label (a 2 × 2 grid on tablet and mobile). Icons are simple inline line icons. The section has a visually hidden heading for screen readers. Figma has no approved Mobile symbol for this layout yet (the mobile node is marked "built by Claude, for review").

Placeholders: every value ("XXX+" partners, "$XXX" average order, "X%" on resets and fees, "Up to XX%+" commission): Figma shows real-looking figures; put in current, confirmed partner-program numbers only.

Futures only: not for Perps or FX.

## Numbers

Figures marked `data-num` are filled from `data/futures-numbers.json` by `tools/numbers/apply.mjs`. Ones still empty in the data file keep their X placeholder. See [docs/numbers.md](../../../docs/numbers.md).
