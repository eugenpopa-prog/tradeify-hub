# Futures Pricing v2

> **Live section.** On a real page, pricing comes from the homepage pricing section and stays in sync with it (Josh, December 30, 2026: unless Tradeify says otherwise). This component is a stand-in for design and previews. Don't ship its plans, prices or plan links. See [docs/live-sections.md](../../../docs/live-sections.md).

The "Choose your account" pricing prototype ("Pricing Options Updates + Mobile"). It shows option B: plan tabs (Growth Gauntlet, Select, Lightning, Miami), a platform picker, an account-size slider, the evaluation and funded rules, and a summary card with the price, bundle switch and checkout button.

[Tradeify-Futures-Pricing-v2.html](./Tradeify-Futures-Pricing-v2.html) is one file: images, styles and the app script are inside it. It needs no network except for the checkout links (app-f.tradeify.co). Serve it over localhost or HTTPS and open it directly.

Saved from the published prototype on December 18, 2026. The scripts that the Claude artifact viewer had injected were removed.

## Prices: full prices only

The hub holds no sale prices or codes. Every price is the full price, with no "% off", struck-out price or code. Add a running promotion in the page that uses this component, not here.

The numbers match the new pricing page from December 28, 2026:

- Growth Gauntlet: $46, $89, $136, $243 and $384 for 10K to 150K.
- Select: $174 at 50K (40% consistency). Reset fees: $73, $119, $179 and $253 for 25K to 150K.
- Lightning 100K: $3,500 loss limit and $2,250 daily limit.
- Miami: 10, 20 and 30 micros for 10K, 25K and 50K.

Not added yet, because this design has no place for them: Select at 300K, the Tradeify Terminal platform, and Lightning's profit goal and payout cap per size.

## Fonts: stand-in

The licensed fonts (Mona Sans, Tradeify Metric and the EOTM Face fonts used on the canvas art) were taken out. The prototype uses Arial as a stand-in, and a yellow bar at the top says so. Text is a little wider than with the real fonts, so check final spacing in the product repo with the real fonts.

## Using it in a page

The prototype is its own React app with its own Tailwind build, so embed it in a same-origin iframe instead of pasting it into another page. Then size the iframe to its content with a ResizeObserver on the frame's document, as the Marcus story page does. Its media queries then follow the page width. Two notes:

- Checkout links open in a new tab. Inside a sandboxed frame, pass link clicks up to the parent page.
- On mobile, the plan tabs stick to the top of the prototype's own window. Inside a frame that is as tall as its content, they scroll with the page instead.

## Layout fixes

- 640 to 860 px: the plan details sit in two columns (`tdf-tablet-stats-css`).
- 861 to 1080 px: the evaluation and funded cards stack, one above the other, so their rows no longer overlap beside the summary card. The summary card keeps its own height and stays in view while you scroll (`tdf-laptop-stack-css`).

## Checked, December 29, 2026

All 19 widths in [the resize and tap check](../../../docs/qa-resize-and-tap.md), from 1920 to 320 px, on all four plans: no overlapping text, no sideways overflow, no blocked taps, no page errors. Prices and limits checked at every account size. Checked with the stand-in font only.

## Hub status

**Status: draft** · Brand: Futures only · Updated 2026-12-29

- Preview: [Tradeify-Futures-Pricing-v2.html](./Tradeify-Futures-Pricing-v2.html). Pictures: [desktop](./shots/desktop.png), [mobile](./shots/mobile.png).
- The "Choose your account" pricing prototype, merged December 29, 2026 with the numbers from the new pricing page and full prices only. Draft until its numbers are compared with tradeify.co (check booked for January 2, 2027).
- Prices and promos are snapshots, not a live feed. Check them against production before reuse. Full prices only: this hub holds no sale prices or codes.
