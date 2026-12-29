# Trade Like Claudia: what worked, what didn't

Affiliate landing page concept for Tradeify Futures, December 2026. The page is artifact `6db99c8c-856c-4281-a0e8-0ee5cfe955fa` ("Trade like Claudia | Tradeify Futures", [link](https://claude.ai/artifact/EYruD9zjtcLv2zokPUJAbj)).

The pictures here are for reference, not assets to reuse. Her portrait, certificates and phone screenshot are left out on purpose, because this hub holds no customer data. See the page for those.

## The short version

1. Measure tradeify.co first and use its headings, pills, buttons and card patterns. Most rejected rounds came from inventing something.
2. A visual has to say something about the story. Decoration, charts and stock-looking 3D were rejected almost every time.
3. Nothing sits on top of a picture. Put the figure on the card: green number, plain label.
4. Motion is slow, goes one way, settles on something, and never shows an edge.
5. Look at the result at real size and on phones before saying it's done. Passing checks missed things the owner saw straight away.

## Before and after

### Facts on a picture

![Gold card with a glass box, and the ten-bar version](01-story-card.webp)

- **Rejected:** a wide glass box over a stock gold photo. It looked like a toolbar and hid the picture.
- **Kept:** figures straight on the card, like the live hero stats. Ten bars with one in gold, because one MGC contract is a tenth of a full one.
- The live site does use small glass labels on its "How it works" photos. Small and tilted is fine; a full-width bar is not.

### Benefits section

![Chart and table bento, and the three picture cards](02-why-cards.webp)

- **Rejected:** a five-card bento of charts, progress bars and tables.
- **Kept:** three cards, one object and one sentence each. The middle card flips text and picture, so the row has rhythm. Gold is in the middle.

![Two rejected ways of explaining the drawdown](08-rejected-explainers.webp)

- Both tries at drawing the drawdown rule failed. A lock with a clock face, plus one sentence, did the job.

### Materials

![Green bars and gold bars](03-gold-material.webp)

- Gold must look like gold. Light it with warm lights only, and keep green light off it. In Blender, light linking does this.

### Closing section

![Gold stacks and the arc](04-closing.webp)

- **Rejected:** gold stacks on both sides. They looked cheap and competed with the offer.
- **Kept:** the ring around her portrait, scaled up into an arc, so the page ends on the motif it opens with.
- Give the arc room. The first version almost touched the headline.

### Code and button

![Ticket with a code, and the button pair](05-code-and-button.webp)

- **Rejected:** ticket and boxed panel designs.
- **Kept:** the site's own green button, with the code as a secondary copy button beside it.

### Timeline

![Ruler with months, and the ruler with only story dates](06-timeline.webp)

- **Kept:** only the dates in the story. The marker rests on a date while its chapter is on screen.

### The seam in the light

![Ticks with a sudden brightness change, and the fixed version](07-light-seam.webp)

- The glow had a fixed strength and was cut off when the light had almost faded, which showed as a border. The glow's opacity now fades with the light.

## Motion recipes that worked

- **Marker that moves between stops:** scrolling only picks the target. A critically damped spring moves the marker, following a target that is itself smoothed, so it starts gently and never overshoots. Tying position straight to scroll made it stall between dates.
- **Light travelling along ticks:** a bell curve with a short rise ahead (about 0.06 of the path) and a longer fade behind (0.11 to 0.15). A linear ramp over a few ticks looks like popping.
- **Glow:** tie both blur and shadow opacity to the light's strength. Never switch it on at a threshold.
- **Direction:** every wave in the same motif must travel the same way, including the faint ripple.
- **Off screen:** stop the loop and freeze its clock, so it doesn't jump when it scrolls back.
- **Reduced motion:** draw one complete still frame with the final numbers.
- **How to test:** step the page's clock by hand and measure each frame: backwards steps, overshoot, and the biggest brightness change on ticks that are on screen.

## Mistakes, and what to do instead

| Mistake | What to do instead |
|---|---|
| Hero heading at 112px, a size the site doesn't have. | Use the live scale: 48/56, then 36/42 at 991px and below. |
| Small portrait enlarged to 320px and looked soft. | Show it no larger than its pixels allow (144px here), or ask for a bigger file. |
| Two certificates failed to load in the viewer. | Put key images inside the page, and check them in the saved artifact. |
| Two plans were dropped from pricing. | Keep every plan unless asked to remove one. |
| Reported "all widths pass" when the check had flagged overlapping pricing text on tablets (640 to 860px). | Read every flagged line. Fix it or report it. Don't count only the clean ones. |
| The check script had stopped halfway on renamed elements, and nobody noticed. | Look at the end of the output, not just the first lines. Update the script when the markup changes. |
| Said the live site has no glass labels before looking. | Look at live first, then make the claim. |
| The page had been edited and made public between two updates. | Fetch the current version before every save, compare it, and keep changes that aren't yours. |

## Still open (December 28, 2026)

- Checkout links for Growth Gauntlet and Miami, and whether the code CLAUDIA works on both.
- Claudia's approval of the three "why" reasons.
- Compliance: whether "not typical" in the hero, FAQ and footer is enough.
- Claudia and compliance approval of the edited hero certificate: her handle now sits on the car's number plate. The amount, name, date and signature are unchanged.
- The pricing block looks out of date against live (Miami $25K showed 10 micros; live showed 20).
- The Trustpilot count is typed in by hand.
- A larger portrait.
