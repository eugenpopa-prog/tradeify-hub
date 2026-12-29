# Futures Pricing v2

The "Choose your account" pricing prototype ("Pricing Options Updates + Mobile"). It shows option B: plan tabs (Growth Gauntlet, Select, Lightning, Miami), a platform picker, an account-size slider, the evaluation and funded rules, and a summary card with the price, code, bundle switch and checkout button.

[Tradeify-Futures-Pricing-v2.html](./Tradeify-Futures-Pricing-v2.html) is one self-contained file: fonts, images, styles and the app script are all inside it. It needs no network except for the checkout links (app-f.tradeify.co). Serve it over localhost or HTTPS and open it directly.

Saved from the published prototype on December 18, 2026. The scripts that the Claude artifact viewer had injected were removed; nothing else was changed.

## Using it in a page

The prototype is its own React app with its own Tailwind build, so embed it in a same-origin iframe instead of pasting it into another page. Then size the iframe to its content with a ResizeObserver on the frame's document, as the Marcus story page does. Its media queries then follow the page width. Two notes:

- Checkout links open in a new tab. Inside a sandboxed frame, pass link clicks up to the parent page.
- On mobile, the plan tabs stick to the top of the prototype's own window. Inside a frame that is as tall as its content, they scroll with the page instead.

Checked at 1440, 1024, 393 and 320 px: plan tabs, the slider, the checkout link, the frame resizing when the plan changes, and no sideways overflow.

Tablet fix, December 29, 2026: from 640 to 860 px the plan details now sit in two columns, so they no longer print on top of each other (`tdf-tablet-stats-css`, at the end of the file). Checked at 12 widths from 320 to 1440 px on all four plans and every account size. Known issue, not fixed: from 861 to about 1080 px some details still overlap on Growth Gauntlet, Select and Lightning.
