# Perps · Product switcher

**Status: draft** · Brand: Perps only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Live markup of https://www.tradeifyperps.co/ captured 2026-12-29, with the production stylesheet and `_shared/interactions.js`.

The bar above the header that switches between Tradeify Futures, Perps (New) and Forex. The current product has a violet underline; the bar has the slow violet drift behind it.

The promo strip is on the right: a message, a "Use code" chip and the moving violet light behind them. It shows on phones too, where it's the only thing in the bar.

- **Placeholder text only.** The message ("Promo message goes here • Ends date and time") and the code ("CODE") stand in for a real promo. Promos are snapshots: put the real wording in on the page, never in the hub.
- The message stays still when it fits. When it doesn't, it scrolls three times and pauses on hover or press.
- The chip copies the code and shows "Copied" for 2 seconds. A light sweeps across it every 6 seconds, three times.
- The light is the live WebGL shader with the same settings: up to 30 fps, paused off screen, drawn once with reduced motion. Without WebGL you get the violet drift only.
- All of this is in [`_shared/top-bar.js`](../_shared/top-bar.js), rebuilt from the live code on 2026-12-30.

Interactions come from [`_shared/interactions.js`](../_shared/interactions.js), rebuilt from the live code. Images load from the live site; none are stored here.
