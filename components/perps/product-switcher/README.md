# Perps · Product switcher

**Status: draft** · Brand: Perps only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Live markup of https://www.tradeifyperps.co/ captured 2026-12-29, with the production stylesheet and `_shared/interactions.js`.

The bar above the header that switches between Tradeify Futures, Perps (New) and Forex. The current product has a violet underline; the bar has the slow violet drift behind it.

Changes from live: the sale strip and the code button are removed (no sale content in the hub). Live shows only the sale strip on phones, so with no sale the bar is hidden below 768 px. The sparkle canvas is left out.

Interactions come from [`_shared/interactions.js`](../_shared/interactions.js), rebuilt from the live code. Images load from the live site; none are stored here.
