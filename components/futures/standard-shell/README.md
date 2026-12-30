# Standard Futures header and footer

> **Live section: menu link.** On a page with its own pricing section, "Get funded" and "Pricing" go to `#pricing` on that page, so visitors and campaign tags stay. The Futures starter does this already. Production also shows the homepage offer banner above this header. See [docs/live-sections.md](../../../docs/live-sections.md).

The approved non-seasonal version. [Review both together](https://tradeify-futures-standard-shell.eugenpopa.chatgpt.site). It replaced the holiday header and footer, which were removed on December 29, 2026 because they carried the December sale.

- [Header only](./Tradeify-Futures-Standard-Header.html): regular logo from the Futures design system, product links, original navigation and mobile menu, and the approved Get funded glow. No seasonal promotion.
- [Footer only](./Tradeify-Futures-Standard-Footer.html): regular logo, company and education links, social links, and legal copy. No newsletter block or holiday artwork.
- [Both in one HTML](./Tradeify-Futures-Standard-Header-and-Footer.html): a portable review and handoff.

Download the HTML and open it in Chrome. The original production stylesheet, fonts, some images, and the mobile navigation runtime load from public CDNs, so an internet connection is required. These are Futures components and must not be used as Perps or FX defaults. Recheck links and legal copy before release.

## Live match (December 18, 2026)

The Get funded bolt now uses the live button's icon size: 26px wide, or 30px at 1280px and wider, with the same side margins as Webflow's `.tdfy-style-btn-img`. The visible face now lines up with the live button that the hidden sizer copies. This is the evergreen look: no December promo strip, Santa hat or tree icon.

## Live match: sizes, hover and breakpoints (December 18, 2026)

Checked against tradeify.co at 1920, 1440, 1280, 1200, 1024, 1000, 800, 700 and 500px browser widths. Rules live in the `tf-head-live-match` style block in both header files.

| What | Rule |
|---|---|
| Nav font | Mona Sans from Google Fonts (weights 300–700), as live loads it. Without it the links fall back to a system font and look smaller. |
| Nav link hover | Green `#00ff51`. The production class `inter-miami` turns them pink, so it is overridden. |
| Product strip (Futures / Perps / Forex) | 54px tall at every width, tabs fill the full height. No bottom gap on tablet, since the evergreen header has no promo row under it. |
| Logo | Box 168px wide, wordmark 21px tall. At 1280px and wider: box 209px, wordmark 27px. This matches the space of the live logo image, so the links start where live's do. |
| Nav links | 14px below 1280px, 16px at 1280px and wider (production CSS). Desktop menu from 992px; below that, sign-in, Get funded and the menu button. |

Below 480px could not be checked against live in a browser (the narrowest test window is 500px), so that range follows the same rules.

Taps: the menu button, menu links, close button, sign-in, Get funded and product tabs were each checked as the top element at 1920 down to 320px. Run the [resize and tap check](../../../docs/qa-resize-and-tap.md) again after any change.

## Hub status

**Status: approved** · Brand: Futures only · Updated 2026-12-29

- Preview: [Tradeify-Futures-Standard-Header-and-Footer.html](./Tradeify-Futures-Standard-Header-and-Footer.html). Pictures: [desktop](./shots/desktop.png), [mobile](./shots/mobile.png).
- The approved evergreen header and footer. Separate files for the header only and footer only are in this folder.
