# Tradeify Hub

Start here to find the right project, its approved design references, its components, and the checks to run before handoff.

**Components:** one folder per brand: [Futures](components/futures/), [Perps](components/perps/), [FX](components/fx/). Open the [gallery](gallery/index.html) to see all of them with their status. How it works: [docs/components.md](docs/components.md). To build a new page, start from a [page starter](pages/_starters/) and follow [docs/build-a-page.md](docs/build-a-page.md). Claude Code reads [CLAUDE.md](CLAUDE.md) first; its commands and guards are in [docs/claude-code.md](docs/claude-code.md).

| Project | Live product | Design and code |
| --- | --- | --- |
| Futures | [tradeify.co](https://tradeify.co/) | [Figma](https://www.figma.com/design/LeNjnKM0FZAnTx4wKEPn1y/Tradeify---Futures-Website-Updated?node-id=1-612) · [Current working DS repo](https://github.com/tevant/tradeify-futures-design-system) · [Claude design system](https://claude.ai/artifact/83rxw7kFPhVrCgH6V8FSPt) |
| Perps | [tradeifyperps.co](https://www.tradeifyperps.co/) | [Current working DS repo](https://github.com/tevant/tradeify-perps-design-system) · [Academy pilot brief](https://linear.app/mishaharbr/issue/MIS-104/design-a-perps-academy-promotion-widget-for-the-tradeify-blog) · [Claude design system](https://claude.ai/artifact/P2SfTiovxUm4GN5FGbu5Yq) |
| FX | [tradeifyfx.co](https://www.tradeifyfx.co/) | [Candidate DS repo](https://github.com/Liviuas/tradeify-fx-design-system), not yet confirmed as canonical · [Claude design system](https://claude.ai/artifact/9iVnoY2Qc6qDh7eUAqx3sm) |

The Claude design systems are browsable references generated from code, one per product. Futures is built from this hub's approved Futures captures, checked against tradeify.co and aligned with the Futures brand guidelines in Figma. FX is a port of the candidate FX repo, verified against the FX Figma UI kit. Perps is built from the live tradeifyperps.co stylesheet, this hub's Perps Get funded CTA and the Perps asset kit in Figma. The code stays the source of truth: when a source changes, ask Claude to re-sync that system. Each system records the commit it was synced from.

Working links may require their own access. A hub invitation does not grant access to linked repositories, Figma files, or Linear issues.

## Start a task

1. Open the target product repo and its AGENTS.md. Use the ticket for scope and the approved Figma frame for the intended layout. Use the product's existing code and live site to verify components and interaction behavior.
2. Find the existing component and reuse it with its tokens and states. If it is missing, note the gap and propose the smallest addition. Do not silently use another product's button, accent, font, or motion.
3. Run the product repo's documented checks. Compare desktop and mobile at the same viewport as the reference. Check hover, focus, click destinations, motion/reduced motion, and overflow where relevant.
4. Hand off the exact preview, Figma frame, and PR or commit. State what matched, what remains unverified, and any open decisions.

## Share context without mixing styles

Share checklists and workflow patterns here. Keep assets, product rules, tokens, and component implementations in the product repo. When a team approves a reusable implementation across products, record the source and version plus any required adaptations. Do not copy private assets, font binaries, credentials, customer data, or chat transcripts into the hub.

## Pilot: Perps Academy

Use MIS-104 as a clean-start exercise. Give a colleague or Claude/Codex the Perps repo, the brief, and the approved Figma reference. Reuse the Perps CTA with its interactions, verify inline and sidebar placements plus the mobile fallback, and compare the result visually. Keep unconfirmed lesson URLs marked as open. Record any missing links or instructions here after the trial.

## Fonts

- **Tradeify Metric**, the numbers font for prices, P&L, balances and tables: [download page](https://tradeify-metric.vercel.app/s1/s2/index.html) · [Designer kit (TTF)](https://tradeify-metric.vercel.app/s1/s2/TradeifyMetric-Designer-2.002.zip) · [Full package (web and desktop)](https://tradeify-metric.vercel.app/s1/s2/TradeifyMetric-2.002.zip). Version 2.002. Headlines and body text stay in Mona Sans. How to use it: [docs/fonts.md](docs/fonts.md).

## QA

- [Resizes and taps](docs/qa-resize-and-tap.md): widths to check and a console check for buttons that something covers.
- [Live sections](docs/live-sections.md): pricing, the offer banner, the menu link and the payout figure always match the tradeify.co homepage. Checks: `tools/live/check.mjs` and `tools/live/compare.mjs`.
