# Components

One folder per brand: `components/futures`, `components/perps`, `components/fx`. Never mix styles between brands. A component uses only files from its own brand folder, including that brand's `_shared/` folder.

## What every component has

| File | What it is |
|---|---|
| `index.html` (or the file named in `component.json`) | A working preview. Serve the repo over localhost (`python3 -m http.server`) and open it. |
| `shots/desktop.png`, `shots/mobile.png` | Pictures at 1440 px and 393 px. |
| `README.md` | What it is, where it came from (source and version), its status, and any snapshot warnings. |
| `component.json` | Name, brand, status, preview file and source, for the gallery. |

## Status

- **approved**: the owner approved it. Use it.
- **draft**: built from a design system or captured from the live site, not approved yet. Check before use.
- **outdated**: replaced by something newer. Kept for reference only.

All FX components are drafts until the FX team confirms the FX design system.

## Rules

- No font files, customer images, credentials or sale prices. Fonts load from Google Fonts or the brand's production site. Prices and promos are snapshots: every note says so.
- Numbers (prices, payouts, stats, table values) use Tradeify Metric, falling back to Mona Sans. Each brand's `_shared/numbers.css` sets this. See [fonts.md](fonts.md).
- Decorative layers get `pointer-events: none`.
- Previews show a yellow bar when the brand font did not load, so a stand-in font is never mistaken for the real one.

## Checks and pictures

```sh
cd tools/components
npm install && npx playwright install chromium
node check.mjs              # every component at every width in qa-resize-and-tap.md
node check.mjs --shots      # also refresh the pictures
node gallery.mjs            # rebuild gallery/index.html
```

The check looks for overlapping text, sideways overflow, blocked taps (the [resize and tap check](qa-resize-and-tap.md)), fonts that did not load, and numbers that are not in Tradeify Metric. It needs internet for fonts and CDN styles. The **Component checks** GitHub workflow runs it on every pull request that touches components, and uploads the pictures. Run the workflow by hand with "commit pictures" to save real-font pictures to the branch.

## Building a page

Start from a brand starter in `pages/_starters/` and follow [build-a-page.md](build-a-page.md). `node check.mjs` also checks every page under `pages/`, or one page with `--page`.

## Adding a component

1. Put it in `components/<brand>/<name>/` with the four files above.
2. Use the brand's `_shared/` styles, never another brand's.
3. Run the check and the gallery script, then open a pull request.
