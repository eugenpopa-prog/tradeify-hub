# Futures · Pricing 03

> **Live section.** On a real page, pricing comes from the homepage pricing section and stays in sync with it (Josh, December 30, 2026: unless Tradeify says otherwise). This component is a stand-in for design and previews. Don't ship its plans, prices or plan links. See [docs/live-sections.md](../../../docs/live-sections.md).

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 3541:4874 / 4139:15269).

"Choose your Account": plan picker (Growth, Select, Lightning) with short descriptions, platform picker, then four account cards (25K to 150K, 50K marked "Most popular"), each with the price, rules, a 40% / 50% consistency switch, a "View Funded Rules" link and a Start button, and a footer with payment methods and trust chips. Use it as a full pricing block. Four across from 1280 px, two by two below that, and sideways-scrolling cards on mobile.

Prices: the Figma shows sale prices, struck-out prices, sale codes and a "Buy 5 accounts, save 5%" bundle line. The hub holds none of these: each evaluation price and reset fee is "$XX", and the bundle line and its gift artwork are left out. Fill in full prices from the live pricing page when you use it (prices are snapshots). The rule values are the Figma copy for the Select plan, also a snapshot. The pickers and consistency switches show the selected state only; they don't change the cards (no script in the template). The light beam at the top is a CSS approximation.

Placeholders: platform logos (small circles), payment method logos, all prices "$XX". Futures only: not for Perps or FX.

## Numbers

Figures marked `data-num` are filled from `data/futures-numbers.json` by `tools/numbers/apply.mjs`. Ones still empty in the data file keep their X placeholder. See [docs/numbers.md](../../../docs/numbers.md).
