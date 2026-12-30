# Tradeify Perps components

Perps only. Never use these styles, buttons, accents or motion for another brand. Shared preview files are in `_shared/` (fonts, tokens, numbers, preview helper); they belong to Perps too.

| Component | Status | Core | Preview |
|---|---|---|---|
| [Feature list](./feature-list/) | draft |  | [open](./feature-list/index.html) |
| [Footer](./footer/) | draft | footer | [open](./footer/index.html) |
| [Get funded (header)](./get-funded/) | approved | buttons | [open](./get-funded/index.html) |
| [Header](./header/) | draft | header | [open](./header/index.html) |
| [Market card](./market-card/) | draft |  | [open](./market-card/index.html) |
| [Overlines](./overline/) | draft |  | [open](./overline/index.html) |
| [Payout card](./payout-card/) | draft |  | [open](./payout-card/index.html) |
| [Pill](./pill/) | draft |  | [open](./pill/index.html) |
| [Pricing](./pricing/) | draft | pricing | [open](./pricing/index.html) |
| [Social post](./social-post/) | draft |  | [open](./social-post/index.html) |
| [Stat card](./stat-card/) | draft |  | [open](./stat-card/index.html) |
| [Testimonial](./testimonial/) | draft |  | [open](./testimonial/index.html) |
| [Ticker chip](./ticker-chip/) | draft |  | [open](./ticker-chip/index.html) |
| [Volume card](./volume-card/) | draft |  | [open](./volume-card/index.html) |

All of them are in the [gallery](../../gallery/index.html).

## Site pages vs. social templates

**For site pages** (these are on the live tradeifyperps.co and match it): `product-switcher`, `header`, `hero`, `get-funded`, `pricing`, `markets`, `final-cta`, `footer`. Every page loads `_shared/interactions.js`, which runs the live interactions (glow button light, pricing toggles and card flip, tips, mobile menu, markets reveal and list).

**Social templates only** (from the Perps design system / Figma asset kit, not used on the live site): `pill`, `overline`, `feature-list`, `stat-card`, `market-card`, `ticker-chip`, `payout-card`, `volume-card`, `testimonial`, `social-post`. Don't put these on a site page: the live site has no pill overlines, kickers or sparkline cards.

The live stylesheet (`_shared/live.css`) is a snapshot. The site redeploys often; if a captured section looks wrong, re-capture the stylesheet first (2026-12-29: a deploy added the phone hero height rule).
