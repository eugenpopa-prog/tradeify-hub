import { GlowButton } from "./button-glow";

/** Perps header CTA. Override href only when the consuming layout owns another
 * route; use the homepage production pricing URL from other pages. */
export function GetFundedHeader({ href = "#pricing" }: { href?: string }) {
  return (
    <span className="inline-flex transition-[opacity,visibility] duration-small ease-out in-data-menu-open:invisible in-data-menu-open:opacity-0 max-md:[&_.button-glow]:[--button-glow-rest:0.5] max-md:[&_.button-glow]:[--button-glow-spill:1px] max-[359px]:hidden">
      <GlowButton
        href={href}
        size="md"
        className="max-md:h-8.5! max-md:px-3! max-md:text-[0.875rem]! max-md:leading-5! max-md:after:absolute max-md:after:inset-x-0 max-md:after:-inset-y-1.5"
      >
        Get funded
      </GlowButton>
    </span>
  );
}
