# Futures · CTA 04

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 1026:5591 / 3785:5197).

An ambassador call to action: badge, heading with a trader count, one line of text, three video cards (the side ones tilted and blurred on desktop, peeking from the edges on mobile) over a lit arc, then the Get funded button. The arc is drawn with CSS. The Figma button label carried a sale; here it says only "Get funded".

Placeholders: three athlete video cards (photo or video still, with a play icon on top; the play icons are decorative until real videos are wired). Trader count "XX,XXX+" (Figma shows a real-looking figure; use the current confirmed number). Button links to `#`.

Futures only: not for Perps or FX.

## Numbers

Figures marked `data-num` are filled from `data/futures-numbers.json` by `tools/numbers/apply.mjs`. Ones still empty in the data file keep their X placeholder. See [docs/numbers.md](../../../docs/numbers.md).
