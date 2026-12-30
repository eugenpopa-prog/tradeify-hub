# Live sections

Some parts of a landing page must always match the tradeify.co homepage. The hub never holds its own copy of them. Pages show a stand-in, and the handoff tells the developer to use the homepage piece.

**Josh's rule (December 30, 2026):** the plans and pricing section and the top banner discount are always synced with the homepage, unless Tradeify says otherwise.

Why: on tradeify.co/8-reasons, 7 of 16 plan buttons opened "This plan is no longer available", Growth showed old prices, Tradeify Terminal said Sold Out, the payout figure was $480M+ instead of $500M+, and "Get funded" sent people to the homepage without their campaign tags. All of it came from copying sections that change.

## The live sections

| Section | On a real page | In the hub |
|---|---|---|
| Pricing ("Choose your account") | The homepage pricing section (Webflow component) with its own plan buttons | A stand-in: `pricing-v2`, `pricing-01` to `04`, `price`. Never ship their plans, prices or plan links. The Futures starter has an empty `id="pricing"` slot. |
| Offer banner (discount, code, end date) | The homepage banner, as it is that day | Nothing. No codes, "% off" or deadlines in the repo. |
| Menu "Get funded" and "Pricing" | `#pricing` on the same page when it has a pricing section, so visitors and campaign tags stay. Otherwise the homepage pricing, with the campaign tags passed on. | The Futures starter links to `#pricing`. |
| Header (top bar) | The homepage layout: desktop has tabs left, offer in the middle and the "Use code" chip right in one 55px row. Tablet has equal-width tabs, then the offer line and chip. Phone has tabs, then a scrolling offer line and the chip. Tabs read Futures, Perps, Forex. No countdown unless the homepage shows one. | `standard-shell`. Don't bring back the old countdown bar (`tf-rail-promo`, `#tf-cd`): it hid the tabs on desktop and left an empty block on tablet. |
| Plan names and rules in the copy | The same names and numbers as the homepage pricing data (Growth Gauntlet, not Growth; consistency rules). | `data/futures-live.json` → `plans.facts`. Recheck the copy whenever pricing changes. |
| Payout figure ($500M+) | The current figure | `data-num="paid_out"` or `paid_out_words` from `data/futures-numbers.json`. Never typed by hand. |

What's active and what isn't is in `data/futures-live.json`: active plans, retired plans, plans to confirm and the date it was last checked.

## Exceptions

A page can differ from the homepage only when Tradeify says so in writing. Record it on the section:

```html
<div data-live-exception="offer_banner: Josh, #tradeify-marketing-design, 2027-01-05">…</div>
```

Use `pricing:` or `offer_banner:` and say who approved it, where and when. The check lets that section through.

## Checks

**In the repo** (no internet, no install):

```sh
node tools/live/check.mjs                 # all pages and components
node tools/live/check.mjs --page pages/futures/<page>/index.html
node tools/live/check.mjs --strict        # before a handoff: also fails if the data files are older than 14 days
```

It fails when a page:

- has its own pricing section but its menu links go to the homepage pricing
- links to `#pricing` with no pricing section
- has its own checkout or plan links
- has a sale price, "% off" or a real code (without an exception)
- shows a payout figure that isn't the one in `data/futures-numbers.json`
- still has the starter's "Page title"

- has an offer whose end date has passed (`data-promo-expires`, `data-end`)
- has a product tab that doesn't match the homepage ("Tradeify FX" instead of "Forex")

It warns when the tab title is almost the same as the heading but not quite ("8 Reason" vs "8 Reasons"), when the page uses the old countdown top bar, and when the copy names the old "Growth" plan (legal disclosures can keep their wording).

A review artifact that carries the day's homepage banner (for example "30% off with code DEC") fails the sale-code check on purpose: codes never go in the repo, but the artifact Tradeify reviews should show today's banner.

**Against the live site** (needs internet and Playwright from `tools/components`):

```sh
node tools/live/compare.mjs https://tradeify.co/8-reasons
node tools/live/compare.mjs --home-only    # homepage against the data files
```

It opens the landing page and the homepage and compares: offer banner (percent, code, end date), payout figure, plan names in pricing, Tradeify Terminal availability, plan buttons the homepage doesn't use, the menu "Get funded" link and the tab title. **Read only:** it never clicks, never opens a checkout link and never changes the data files. A plan link flagged as unused may still be valid (the homepage only shows its default plan and size), so a person checks it by hand. Don't buy.

The **Live sync** GitHub workflow runs `--home-only` every Monday and fails if the homepage moved away from the data files. Run it by hand with a page URL to compare a landing page before you confirm it in Slack.

## When the homepage changes

1. Update `data/futures-live.json` (plans, `checked` date) and `data/futures-numbers.json` (figures, `updated` date). Never add sale prices or codes.
2. Run `node tools/numbers/apply.mjs`, then `node tools/live/check.mjs`.
3. Open a pull request. Don't merge until the owner says yes.

## Before you confirm a page in Slack

1. `node tools/live/compare.mjs <live page url>`: every row should say MATCH, or have a written exception.
2. A person checks any plan buttons it flags: open each one and wait a few seconds for the message. No sign-in needed. Don't buy. (Claude never opens checkout links.)
3. Then post in the thread that it's confirmed. That's Josh's flow: fixes first, then confirm, then Rahul is told.

## Updating a review artifact (prototype) so it matches the homepage

What we did for the 8 Reasons prototype on December 30, 2026. Use the same steps next time.

1. **Start from what was sent.** Use the version Tradeify actually has (for 8 Reasons: the v78 ZIP, Long Form V1). Older artifacts may be weeks behind.
2. **Read the homepage pricing data, don't trust links.** In the browser on tradeify.co: `window.tradeifyPricingABTestBPlanData` (plans, sizes, prices, plan links, coupon) and `window.tradeifyPricingABTestBSettings` (visible plans, sold-out platforms, default plan). A dead plan link can mean an old ID, not a retired plan. Miami looked retired on December 30 but was live with new links.
3. **Take the pricing section from the homepage's raw source.** Run `fetch('/')`, parse it with `DOMParser` and take `#pricing`, not the rendered page: the rendered copy carries `data-pricing-ready` and won't start again. Inline its images (the viewer blocks Tradeify's CDN) and leave fonts as links (no font files). Save it from the browser as a file, because it's about 8 MB and too big to pass through chat. Put it in the pricing frame (`shared/futures-pricing/index.html`) with the height script that posts `tf-official-pricing-height`.
4. **Fonts in the viewer.** The viewer blocks Tradeify's font CDN, and a `@font-face` with a blocked URL still wins over a later local one. Rename the remote ones (for example `cdn-off-UpdatedPricingMona`) and point the families at the Mona Sans (OFL) the page already embeds. Tradeify Metric is licensed, so numbers use a stand-in.
5. **Banner, header, menu, figures, copy.** Match the homepage banner (text, code, end date), the header layout at every width (table above), "Get funded" and "Pricing" to the page's own pricing, the payout figure, and plan names and rules in the copy. At 992–1279 px the menu links are 13px and don't wrap. Keep at least a 24px gap to "Sign in".
6. **Check.** Run `node tools/live/check.mjs --page <file>`, then `tools/components/check.mjs --page` at every width and compare its flags with the version that was sent (only new flags are yours). Then compare the top bar with tradeify.co at 1440, 992, 768 and 390.
7. **Update, don't replace.** Keep the same artifact and link for later fixes. Post in the thread once it's confirmed.
