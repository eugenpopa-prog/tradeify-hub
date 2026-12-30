# Futures · Pricing 01

> **Live section.** On a real page, pricing comes from the homepage pricing section and stays in sync with it (Josh, December 30, 2026: unless Tradeify says otherwise). This component is a stand-in for design and previews. Don't ship its plans, prices or plan links. See [docs/live-sections.md](../../../docs/live-sections.md).

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 3578:4988 / 4192:8707).

"Choose Your Account Size": a review line, heading, plan picker (Growth, Select, Lightning) and platform picker, then a table of four account sizes (25K to 150K) with the rules, the price and a Start Challenge button per size, a footer with payment methods and trust chips, and a row of included extras. Use it as the main pricing block on a Futures page. On mobile each account size is a card and the cards scroll sideways inside the section.

Prices: the Figma shows sale prices, struck-out prices and a sale code. The hub holds none of these: every evaluation price and reset fee is "$XX". Fill in full prices from the live pricing page when you use it (prices are snapshots). The rule values (profit target, drawdown, daily loss limit, contracts) are the Figma copy for the Growth plan, also a snapshot: check them before use. The plan and platform buttons only show the selected state; they don't switch the table (no script in the template).

Placeholders: review stars, Trustpilot logo, rating "X.X / 5" and "X,XXX reviews", platform logos (Tradovate, WealthCharts, Rithmic), payment method logos, trader count "XX,XXX+", all prices "$XX". Futures only: not for Perps or FX.

## Numbers

Figures marked `data-num` are filled from `data/futures-numbers.json` by `tools/numbers/apply.mjs`. Ones still empty in the data file keep their X placeholder. See [docs/numbers.md](../../../docs/numbers.md).
