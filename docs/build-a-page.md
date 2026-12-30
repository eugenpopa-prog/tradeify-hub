# Building a page

How to build a new Tradeify page in this hub, with Claude Code or by hand. Read [CLAUDE.md](../CLAUDE.md), [AGENTS.md](../AGENTS.md) and [HANDOFF.md](HANDOFF.md) first.

## 1. Before you start

- Know the brand: Futures, Perps or FX. One page is one brand. Never use another brand's header, button, accent, font or motion.
- Have the brief, the approved Figma frame if there is one, and the live site to compare with.
- FX: every FX component is a draft. Ask the owner before building an FX page.
- Work on a new branch and open a pull request. Never commit to `main`, and don't merge until the owner says yes.

## 2. Start from the starter

Copy the brand's starter to a new folder and fix the `../` paths (one more `../` per extra folder level):

| Brand | Starter | Header and footer |
|---|---|---|
| Futures | `pages/_starters/futures/index.html` | Standard header and footer (approved) |
| Perps | `pages/_starters/perps/index.html` | Live header and footer (draft) |
| FX | `pages/_starters/fx/index.html` | Candidate design system (draft) |

New pages go in `pages/<brand>/<page-name>/index.html`. Keep the header and footer as they are. Put sections inside `<main id="page-content">`.

## 3. Build sections from components

1. Open the [gallery](../gallery/index.html) and pick components of the same brand. Prefer **approved**, then **draft**. Never use **outdated**.
2. Copy the component's markup from its preview, and link the brand's `_shared/` styles. Read its README first: it says what it is for, its sizes, and what not to do.
3. Use only headings, pills, buttons and card patterns that exist on the live site. Measure them there first.
4. If a section you need doesn't exist, say so and propose the smallest new one in the brand's style. Don't borrow from another brand.
5. Content:
   - Numbers (prices, payouts, stats, table values) use Tradeify Metric, falling back to Mona Sans: give them the `hub-num` class or use the brand's `numbers.css` selectors.
   - Full prices only. No sale prices, codes or "% off" in the repo. Prices are snapshots: check them against production.
   - **Live sections:** pricing, the offer banner, the menu "Get funded" link and the payout figure always come from the homepage (Josh's rule, unless Tradeify says otherwise). Keep the starter's `#pricing` slot and links, use `data-num` for figures, and never copy plan links. See [live-sections.md](live-sections.md).
   - No customer images, trader photos or payout certificates in the repo. Load approved images from the production CDN.
   - Short, plain copy, in sentence case.
6. Decorative layers (glows, gradients, textures) get `pointer-events: none`.
7. Keep motion slow and settled, and give it a reduced-motion version.

## 4. Check it

```sh
cd tools/components
node check.mjs --page pages/<brand>/<page-name>/index.html --shots
```

Then the live sections check (no install needed):

```sh
node tools/live/check.mjs --page pages/<brand>/<page-name>/index.html --strict
```

The first command runs the [resize and tap check](qa-resize-and-tap.md) at every width: overlapping text, sideways scrolling, blocked taps, fonts that didn't load, and numbers not in Tradeify Metric. It also saves desktop and mobile pictures next to the page.

Then:

- Compare with the live site side by side at 1280, 992, 768 and 480 px plus one width on each side. Measure positions, not impressions.
- Check hover, focus, the mobile menu and every link destination. Never click buy or checkout.
- Read every flagged line, including the end of the output.

In Claude's workspace there is no internet, so fonts and CDN styles don't load: treat those results as a first pass. The **Component checks** GitHub workflow runs the same checks with internet.

## 5. Hand it off

In the pull request, say:

- what the page is, its brand and its sections, with the components used
- what matched live, at which widths
- what you couldn't check, and why
- which live sections the page uses (pricing, offer banner, menu link, payout figure) and that they must come from the homepage, plus any written exception
- any open decisions

Add a line to [HANDOFF.md](HANDOFF.md) when the work taught something new.
