# Numbers

Real figures live in one data file per brand: `data/futures-numbers.json` (Perps and FX later). Components point at them with `data-num="key"`. A script writes the values in.

## Before you build an artifact

1. Open the live site and the current pricing page. Compare them with the data file.
2. Change any value that moved. Set `updated` to today and note the source.
3. Run `node tools/numbers/apply.mjs --check` to see what would change, then `node tools/numbers/apply.mjs`.
4. Run the resize and tap check (numbers change widths).
5. Build the artifact from the updated components.

A scheduled job compares the file with tradeify.co on January 2, 2027. It asks before changing any number.

Plans, the offer banner and the menu link are tracked in `data/futures-live.json`: see [live-sections.md](live-sections.md).

## Rules

- **Full prices only.** No sale prices, codes, struck-out prices or deadlines. Prices are snapshots.
- **`null` means "not on the live site".** The component keeps its X placeholder. Don't guess.
- **Samples are not facts.** Dashboard-style figures in a mock screen (for example hero-02 balances) use `data-sample`, not `data-num`. They are made up, look real, and are never claimed as Tradeify results.
- **Tradeify Metric.** Every number keeps its `hub-num` class and the unit in its own element. Losses use a true minus (−).
- **Keys.** Lower case with underscores (`first_payout_days`). Add a key to the data file before using it; the script reports keys it can't find.

## Keys

See `data/futures-numbers.json`. Main groups: payouts and traders (`paid_out`, `traders`), funding (`funding_max`), timing (`first_payout_days`, `support_hours`), Elite (`elite_*`), and prices per plan and size (`price_growth_50k`, `reset_select_50k`, ...). Affiliate and rating keys are still `null`.
