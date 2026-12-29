# Perps · Payout card

**Status: draft** · Brand: Perps only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: Perps design system (Claude), `project/components/PayoutCard/` ([link](https://claude.ai/artifact/P2SfTiovxUm4GN5FGbu5Yq), version `1798554089-5564`, read 2026-12-29).

A card for one payout milestone, from the "Payout model" and "Payout progress" social templates. It shows the day ("Day 5", Expanded ExtraBold), a **Completed** badge, a caption ("Your Profit" or "Cumulative PnL") with a mini trend line, the amount as a metallic figure, and the change with an up arrow.

- The **Completed** badge has a black fill with a 0.75px `brand-strong` border, a lavender-to-violet check disc and white Expanded Medium text.
- The lead card has the Iris border (`card-edge-lead`), a lavender-violet light above its top edge (`.tp-toplight`) and the change in `lavender`. Earlier payouts stack behind it as ghost cards: `card-edge`, smaller and lower, at 30–60% opacity, with the change in `text-caption`.
- The consumer provides the day, caption, amount, change and trend. Payout figures in marketing must be real payouts and match production.

Figures are samples from the design system, not live data.
