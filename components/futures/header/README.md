# Futures Header

Approved responsive header for Tradeify Futures. [Open the approved preview](https://tradeify-futures-header-review.eugenpopa.chatgpt.site).

Serve this folder over localhost (for example, python3 -m http.server 8080) and open index.html. Keep its four companion assets beside it. The original Webflow stylesheet, nav runtime and fonts load from the public site CDN; internet access is required. No font binaries are committed.

The header preserves the live Futures navigation, pricing and sign-in destinations and mobile menu. Get funded uses the layout variants and pointer-follow glow from the [Futures design system](https://github.com/tevant/tradeify-futures-design-system/blob/main/src/components/header.html). The button type follows the same live responsive sizes (12, 14 or 16 px).

The DEC banner is a December 16, 2026 snapshot. Refresh or remove the promotion before reuse. Pressing its copy control attempts to copy DEC and shows confirmation when the browser accepts the write. Preview only; this does not change production.

## Hub status

**Status: outdated** · Brand: Futures only · Updated 2026-12-29

- Preview: [index.html](./index.html). Pictures: [desktop](./shots/desktop.png), [mobile](./shots/mobile.png).
- Replaced by the evergreen [standard header](../standard-shell/). Still shows the DEC promo strip from December 16, 2026: a sale code and date, so do not reuse it as is.
- Prices and promos are snapshots, not a live feed. Check them against production before reuse. Full prices only: this hub holds no sale prices or codes.
