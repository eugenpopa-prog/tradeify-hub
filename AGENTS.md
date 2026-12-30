# Tradeify Hub agent instructions

- Read README.md and identify the target product. The hub holds navigation, shared process and a component library: one folder per brand under `components/` (futures, perps, fx). See docs/components.md. New pages: docs/build-a-page.md and the starters in `pages/_starters/`.
- Work in the target repo under its local instructions. Check approved Figma, the task brief, and existing production components. Report conflicts or missing access; do not guess.
- Reuse existing components, tokens, assets, and interaction patterns. No cross-product reuse unless documented and approved. Never mix styles between brands: a component uses only its own brand folder (`components/<brand>/`, including its `_shared/`). Every component has a preview, desktop and mobile pictures, a README with its source and a status (draft, approved or outdated), and a `component.json` for the gallery.
- Verify desktop and mobile, relevant interaction states, and the repo’s checks. Report specific evidence and any unverified behavior. Do not mark a task complete on build success alone.
- Update the hub only with stable references or reusable practices. Never store credentials, customer data, licensed font files, or private session exports here.
- Start by reading docs/HANDOFF.md: the owner's standing rules, where things are, and mistakes not to repeat. Add to it when a task teaches something new.
- When matching a live page, compare at the live site's breakpoints (1280, 992, 768 and 480px, plus one width on each side) and note the browser's scrollbar width. Check fonts actually load: a missing web font quietly makes text smaller.
- Numbers use Tradeify Metric in every brand (Futures, Perps, FX), not just pricing. That means any number that changes or lines up: prices, old prices, P&L, balances, payouts, percentages, stats, table and rule values, counters, tickers.
  - `font-family: "Tradeify Metric", "Tradeify Metric VF",` then the element's current Mona Sans stack as the fallback. Add `font-variant-numeric: tabular-nums` and `font-kerning: none`. Weights 400, 500, 600 or 700 only.
  - Keep labels like `USD` or `/ month` in their own element (`hub-unit` puts them back in Mona Sans).
  - Write losses with a true minus (−, U+2212), in the same string as the digits.
  - Headlines and fixed figures in a heading ("$400 million") stay in Mona Sans. So do body text, labels and buttons. Never use Metric for text people type (names, chat, search).
  - No font files in the repo. Each brand's `components/<brand>/_shared/numbers.css` holds the rule; mark new numbers with `hub-num`. A standalone page with its own styles gets a `<style id="tradeify-metric">` in its head (see Futures Pricing v2). Run the resize and tap check after: font changes can shift widths. Details: docs/fonts.md.
- Before marking UI done, run the resize and tap check in docs/qa-resize-and-tap.md at every listed width. Decorative layers must never take taps (`pointer-events: none`).

## Motion

Every animation is listed in [docs/motion.md](docs/motion.md) with its timing and file. When you add or change motion: use the brand's motion tokens, add a reduced-motion rule in the same change, add or update its row in docs/motion.md, and add no motion libraries.

## Real numbers

Components take real figures from `data/<brand>-numbers.json` through `data-num`. Refresh the file and run `tools/numbers/apply.mjs` before building an artifact. See [docs/numbers.md](docs/numbers.md).

## Live sections

Pricing, the top offer banner, the menu "Get funded" link and the payout figure always match the tradeify.co homepage, unless Tradeify says otherwise in writing (Josh, December 30, 2026). Pages use stand-ins and point to the homepage pieces; never copy plan links, prices or codes. Run `node tools/live/check.mjs` before handoff. See [docs/live-sections.md](docs/live-sections.md).
