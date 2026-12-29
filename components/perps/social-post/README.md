# Perps · Social post

**Status: draft** · Brand: Perps only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: Perps design system (Claude), `project/components/SocialPost/` ([link](https://claude.ai/artifact/P2SfTiovxUm4GN5FGbu5Yq), version `1798554089-5564`, read 2026-12-29).

The 1080×1080 social post, shown here at half size, from "Performance overview". Every template shares the same frame: the logo top left and "tradeifyperps.co" top right, 72px in from the edges. Below that, one centred stack: overline, a semi-expanded headline at 600 (about 76px on the canvas, tight leading), one or two lines of `foreground-muted` copy, a proof element, and the glow CTA.

- **Ground:** `background-base` with violet light rising from a bottom corner and fine horizontal "brushed metal" lines. Production uses the kit's raster backgrounds (BG-01 purple brushed metal, BG-02 rising particulate), which this CSS only approximates.
- **Proof element:** one per post. Use a `FeatureList`, `MarketCard` stack, `TickerChip` rows, `PayoutCard` stack, `VolumeCard`, a `Testimonial`, or a raster object or scene (coin chest, leverage dial, hooded figure).
- **CTA labels in the kit:** "Get Funded Now", "Access Tradeify Now", "Growth Account". Each has the sparkle.
- Some layouts move the logo to the bottom centre (giveaway, volume) or put the headline top left with a scene on the right (leverage, Perps traders).
- The consumer provides the copy, the proof and the artwork. Claims and figures must match production.
