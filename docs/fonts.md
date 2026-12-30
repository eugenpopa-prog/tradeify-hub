# Fonts

## Tradeify Metric: the numbers font

**[Download Tradeify Metric](https://tradeify-metric.vercel.app/s1/s2/index.html)**. The download buttons are at the top of the page.

| Download | What's in it | Size |
|---|---|---|
| [Designer kit](https://tradeify-metric.vercel.app/s1/s2/TradeifyMetric-Designer-2.002.zip) | Four TTFs (Regular, Medium, SemiBold, Bold) for Figma and desktop | 225 KB |
| [Full package](https://tradeify-metric.vercel.app/s1/s2/TradeifyMetric-2.002.zip) | Variable and static desktop fonts, webfonts, `fonts.css`, `fallback.css`, README | 6.0 MB |

Version 2.002 (December 12, 2026). [Changelog](https://tradeify-metric.vercel.app/s1/s2/data/FONTLOG.txt) · [1.000 archive](https://tradeify-metric.vercel.app/s1/archive/1.000/v2/) · Licence: SIL Open Font License 1.1. The licence covers the font, not the tdfy wordmark or bolt.

### What it's for

Use it for numbers that change or line up: prices, P&L, balances, percentages, table values, counters. It's built on Mona Sans, and its digits keep the same width at every weight, so prices don't jump.

| Text | Font |
|---|---|
| Headlines and fixed figures ("30-day summary", "$400 million") | Mona Sans VF SemiExpanded |
| Body text, labels and buttons | Mona Sans VF |
| Live balances, P&L, prices and table values | Tradeify Metric |

Never use it for text people type (names, chat, search): it draws Tradeify's logos for some characters.

### Names after installing

- Variable fonts: **Tradeify Metric VF**. Static fonts: **Tradeify Metric**.
- In Figma and on macOS, use the variable font. In Windows Office, use the static fonts.
- On the web, `fonts.css` names it **Tradeify Metric**.

### On the web

Production serves `fonts.css`, `fallback.css` and the `webfonts/` folder from the full package, together in one versioned folder:

```html
<link rel="preload" as="font" type="font/woff2" crossorigin href="webfonts/TradeifyMetricVF-Core.woff2">
<link rel="stylesheet" href="fonts.css">
<link rel="stylesheet" href="fallback.css">
```

```css
.num {
  font-family: "Tradeify Metric", "Tradeify Metric Fallback", sans-serif;
  font-variant-numeric: tabular-nums;
  font-kerning: none;
}
```

- Weights for prices and balances: 400, 500, 600 or 700.
- Write losses with a true minus (−, U+2212), in the same string as the digits. A typed hyphen clips in Safari.
- `font-kerning: none` tightens letters in the same element, so keep labels like `USD` in their own element.

### In this hub

Tradeify Metric is the numbers font for every brand: Futures, Perps and FX. The full rule is in AGENTS.md.

- Each brand's `components/<brand>/_shared/numbers.css` puts its number elements in Tradeify Metric. The fallback is that element's own Mona Sans stack (body, Display or Expanded), so nothing moves when the font isn't installed. Add `hub-num` to a new number, and `hub-unit` to a label inside it.
- Futures Pricing v2 is a standalone page with its own styles, so it has `<style id="tradeify-metric">` in its head.
- No font files are kept here. Install the font from the link above to see it. The landing page doesn't host the web files on their own, so a component can't load the font from it.
