# Motion

Every animation in the hub, in one place: where it is, what starts it, how long it runs, and the file to change.

Change a value in the file named in the table. If the row says "token", change the token and every place that uses it follows.

## Rules for all motion

- **Reduced motion.** Every animation needs a `prefers-reduced-motion: reduce` rule. Loops stop. Pointer effects stay at rest. Moving content shows its final state.
- **Touch.** Effects that follow the pointer ignore touch (`pointerType === 'touch'`).
- **Loops pause.** A ticker or marquee pauses on hover.
- **Off screen.** Canvas and WebGL pause when off screen (IntersectionObserver).
- **Decorative layers** get `pointer-events: none` so they never block a tap.
- **One brand.** Futures motion stays in Futures, Perps in Perps. Don't copy a Perps spring into a Futures page.
- **No new libraries.** No smooth-scroll, GSAP or motion libraries. Write it in CSS or a few lines of JS.
- **Check.** Run `tools/components/check.mjs` after any motion change. It checks layout and taps, not timing, so also look at it in a browser.

## Futures

### Tokens

In `components/futures/_shared/tokens.css`. Every Futures template loads this file.

| Token | Value | Used for |
|---|---|---|
| `--tf-dur-fast` | .15s | Presses |
| `--tf-dur-menu` | .2s | FAQ chevrons, nav burger and menu |
| `--tf-dur` | .3s | Glow button parts (for new work) |
| `--tf-ease-out` | cubic-bezier(.2,.8,.2,1) | Settling, sliding in |
| `--tf-ease-snap` | cubic-bezier(.22,1,.36,1) | Quick snaps, header show and hide |
| `--tf-press` | = `--tf-dur-fast` | Nav button press |

### Animations

| What | Where | Starts on | Timing | Reduced motion | File |
|---|---|---|---|---|---|
| Glow button: light follows the pointer | Every primary button (`.pp-glow`) | Mouse move | Waits 5 ms between updates. Parts ease with `all .3s ease-in` (outline, dot), `.3s linear` (glow box), `.2s linear` (border) | Stays at rest | `header/futures-glow.js`, `header/futures-glow.css` |
| Glow button: back to rest | Same | Pointer leaves | Returns after 1 s | n/a | `header/futures-glow.js` (`DEBOUNCE_TIME`) |
| Glow button: first fade in | Same | Page load | `pp-glow-in` .3s ease-in, after 1.5 s. Turned off once `.pp-glow-ready` is set (after 1.8 s) | Off | `header/futures-glow.css` |
| Nav button face | Header button | Hover | `all .2s cubic-bezier(0,.447,.25,1)` | Off | `header/futures-glow.css` |
| Secondary button | `.tf-btn2` | Hover, focus | Colour change only | n/a | `_shared/buttons.css` |
| Promo ticker | announcement-03 | Always | 40 s per loop, linear, moves half its width. Pauses on hover | Off | `announcement-03/style.css` |
| FAQ chevron | faq-01, 02, 03 | Open, close | Rotates, `--tf-dur-menu` ease | Off | `faq-0x/style.css` (token) |
| Burger and mobile menu | nav-01, 02, 03 | Tap | transform and opacity, `--tf-dur-menu` | Off | `nav-0x/style.css` (token) |
| Card slider | testimonials-02, 03 | Arrow buttons | Browser smooth scroll | Jumps | `testimonials-0x/index.html` |

All other templates are still. Many have a reduced-motion rule already, so motion can be added later without forgetting it.

## Perps

These arrive with PR #10 (`page/trade-24-7`). They copy the live site.

### Springs

In `components/perps/_shared/interactions.js`. The live site's presets.

| Name | Stiffness | Damping | Other | Used for |
|---|---|---|---|---|
| FOLLOW | 10000 | 200 | | Glow light follows the pointer |
| SETTLE | 157.9 | 25.1 | about 0.5 s, no bounce | Glow light goes back to rest |
| FADE | 400 | 40 | | Glow fades near the edges (from 40% to 90% of the way out) |
| FLIP | 128 | 21.25 | mass 1.65 | Pricing card flip |
| PILL | 322 | 28.7 | | Toggle pill sliding between options |

With reduced motion every spring jumps straight to its end value.

### Animations

| What | Where | Starts on | Timing | Reduced motion | File |
|---|---|---|---|---|---|
| Glow button | Primary buttons | Pointer | FOLLOW, then SETTLE 1 s after leaving | At rest | `_shared/interactions.js` |
| Card flip | Pricing cards | Flip button | FLIP spring. Card lifts 18 px, comes forward 115 px, shine passes, shadow stretches 26% | Jumps to the other face | `_shared/interactions.js` |
| Toggle pill | Pricing tabs | Click | PILL spring | Jumps | `_shared/interactions.js` |
| Price change | Pricing | Option change | Slides up from 35%, 320 ms, cubic-bezier(.22,1,.36,1) | Off | `_shared/interactions.js` |
| Tip close | Pricing info tips | Close | 160 ms | Instant | `_shared/interactions.js` |
| Reveal | Markets hands | Scrolled into view (20%) | Once | Shown | `_shared/interactions.js` |
| Button press | Buttons | Press | scale and colours, .15s (`--ease-press`, `--ease-hover`) | | `_shared/live.css` (`.button-press`) |
| Top bar light | Promo strip | Always | WebGL, 30 fps, paused off screen. Hue 286.759/360, intensity .8, size .9, spread 220, height .87, y −.62, sway 30, reach 420 | One still frame | `_shared/top-bar.js` |
| Top bar ticker | Promo strip | Only when text doesn't fit | 32 px per second, 3 passes after 1.5 s, pauses on hover | Still | `_shared/top-bar.js` |
| Code chip | Promo strip | Click | "Copied" for 2 s. Sweep 2 s in, then every 6 s, 3 times, 800 ms each | Off | `_shared/top-bar.js` |
| Closing dial | closing-dial | Always | Sweep 22 s back and forth between 25° and 155°. Glow breathes, 9 s | Off | `_shared/sections.css` |
| "Now" marker | hero-24-7 | Every minute | Moves to the current time | Same (no motion) | `_shared/sections.js` |

## FX

No motion yet. FX components are drafts: ask before adding any.

## Ideas: Tradeify Terminal landing

Reference only, not in the repo. From the Terminal landing artifact (Futures look). Use these when a Futures page needs more life. Before building one, make it a Futures component with its own reduced-motion rule.

What could be read from the page:

| What | How it works | Timing |
|---|---|---|
| Rolling number counters | Each digit is a reel of 0 to 9 that rolls to its value. Digits start one after another | 1200 ms, cubic-bezier(.2,.8,.2,1), 60 ms between digits. Off with reduced motion |
| Glow button, CSS version | Pointer x goes into `--gx` (kept 20 px from each end). Light and halo slide to it; a white shine shows on hover | left .3s cubic-bezier(.2,.8,.2,1). Shine opacity .2s. Press scale .97 |
| Header that hides | Scrolling down hides the promo strip; scrolling up 12 px brings it back. Keyboard focus also brings it back | top .28s cubic-bezier(.22,1,.36,1) |
| Menus on hover | Open after 60 ms (90 ms when another is open). Close 260 ms after leaving. Menu slides in 6 px and fades. Page dims | .18s cubic-bezier(.2,.8,.2,1) |
| FAQ open and close | The answer's height animates with `interpolate-size` | height .4s ease, opacity .3s, chevron .3s ease-in-out |
| Product marquee | Three rows of product pills, middle row goes the other way | 90 s, 80 s, 100 s per loop |
| Payout ticker | Verified payouts sliding past | 48 s, pauses on hover |
| Pricing pulse | A ring grows from the chosen option | Keyframes `pr-pulse` (fades in by 25%, out at 100%) |
| Offer card | Corner card rises and grows in | 16 px up, from .94 scale |

Seen on the page but the scripts couldn't be read (they are separate files in that artifact):

- Hero: a dotted candlestick chart along the bottom, with the terminal rising out of it.
- On scroll the terminal grows, the dots land in its chart, then it moves aside while steps (charts, orders, positions, risk) light up its parts.
- A live-feeling terminal: buy and sell, order book, tabs, desktop and mobile view.
- Trade journal P&L line and copy-trading canvas.
- "More tools" rows that come in one after another (`--n` per row), with price-alert sparklines.

Note: that page uses a smooth-scroll library (Lenis). Don't bring it into the hub: no new external dependencies.

## Adding a new animation

1. Use a token if one fits. If not, add one to the brand's `tokens.css`.
2. Add the reduced-motion rule in the same change.
3. Add a row to this file and a "Motion" line in the component's README.
4. Run the check and look at it in a browser.
