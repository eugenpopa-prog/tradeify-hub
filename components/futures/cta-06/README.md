# Futures · CTA 06

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 3541:4876 / 4139:15243).

An athlete call to action: a dark green card with the athlete photo on the left (below the text on mobile), a rating badge, a two-line heading, one line of text and the Get funded button. The green glows are CSS. The Figma button label carried a sale; here it says only "Get funded". Figma has no approved Mobile symbol for this layout yet (the mobile node is marked "built by Claude, for review").

Placeholders: athlete photo (488 × 534 px on desktop, square on mobile), rating badge (135 × 65 px; use the real review-site badge only if licensed), trader count "XX,XXX+". Button links to `#`.

Futures only: not for Perps or FX.

## Numbers

Figures marked `data-num` are filled from `data/futures-numbers.json` by `tools/numbers/apply.mjs`. Ones still empty in the data file keep their X placeholder. See [docs/numbers.md](../../../docs/numbers.md).
