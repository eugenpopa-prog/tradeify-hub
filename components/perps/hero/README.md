# Perps · Hero

**Status: draft** · Brand: Perps only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Live markup of https://www.tradeifyperps.co/ captured 2026-12-29, with the production stylesheet and `_shared/interactions.js`.

The live home hero: two-line headline sized to its column, three checks, the glow "Get funded" button and a "How it works" link, and the hooded figure with two glass notification cards. Below 768 px the photo moves above the text.

Changes from live: the button says "Get funded" (no "% off"). The intro script that waits for the photo is left out, so the cards animate in straight away.

Interactions come from [`_shared/interactions.js`](../_shared/interactions.js), rebuilt from the live code. Images load from the live site; none are stored here.
