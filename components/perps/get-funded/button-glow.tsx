"use client";

import { domMin, LazyMotion, useSpring, useTransform, type MotionStyle } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { ButtonGlowParticles } from "./button-glow-particles";
import { usePointerLight } from "./use-pointer-light";
import "./button-glow.css";

// The light rests this far inside the right edge, and stops there when the
// pointer goes further: resting and hovering the right end are one position.
// The site's is 20; the Perps light sits 16px further out, on the end's curve.
const REST_INSET = 4;

// The halo's spill (its overshoot past the outline) belongs to the end. As
// the light moves in from the ends it shrinks to 0, gone by FADE_FROM of the
// way from the middle to the end and full from FADE_TO; the glow itself stays.
// --glow-fade carries it to the CSS (1 at the ends, 0 mid-button), eased
// (smoothstep) and on a critically damped spring (~250ms), so a jump of the
// pointer doesn't snap it.
const FADE_FROM = 0.4;
const FADE_TO = 0.9;
const FADE_SPRING = { stiffness: 400, damping: 40 };

function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-5 focus-visible:outline-brand";

// The face at each size. lg is the waitlist's (and the class string it has
// always rendered); md (40px, 8px corners; 44px on touch) is for the homepage
// header.
const SIZE = {
  lg: "button-glow-control h-12 gap-2 whitespace-nowrap px-5 text-button-16 sm:text-button-18",
  md: "button-glow-control h-10 gap-2 whitespace-nowrap px-4 text-button-16 pointer-coarse:h-11",
} as const;

// md's corners: the glow's edge, rim and halo follow --button-glow-radius.
const RADIUS: Record<keyof typeof SIZE, CSSProperties | undefined> = {
  lg: undefined,
  md: { "--button-glow-radius": "0.5rem" } as CSSProperties,
};

type GlowButtonOwnProps = {
  particles?: boolean;
  /** lg (48px, the default and the waitlist's) or md (40px). */
  size?: keyof typeof SIZE;
  children: ReactNode;
};

/** A <button> (the default), or a link when `href` is set. */
export type GlowButtonProps =
  | (ButtonHTMLAttributes<HTMLButtonElement> & GlowButtonOwnProps & { href?: undefined })
  | (AnchorHTMLAttributes<HTMLAnchorElement> & GlowButtonOwnProps & { href: string; disabled?: undefined });

/**
 * The Tradeify glow CTA, ported from tradeify-astro-website
 * (components/ui/button-glow.tsx + the .button-glow rules in app/globals.css)
 * and retuned for Perps (button-glow.css; decisions in ../DECISIONS.md): a
 * violet edge light and a halo in the button's shape that follow the cursor,
 * a violet-tinted gradient face, and a white shine inside it on hover. A
 * plain <button> stands in for Base UI's.
 *
 * The 3px gap around the face is decoration, like a shadow: the negative margin
 * keeps it out of layout, so the face lines up with the input beside it. Mark
 * a trailing icon with data-icon="inline-end" and it takes the violet.
 *
 * With `href` the face is an <a> with the same classes, for the homepage's
 * "Get funded" (a link that looks like the CTA, not a button that navigates).
 * Without it, the markup is exactly the waitlist's.
 */
export function GlowButton(allProps: GlowButtonProps) {
  const { children, className, disabled, particles = false, size = "lg", ...props } = allProps;
  const ref = useRef<HTMLSpanElement>(null);
  const { x: position, rest, hovered } = usePointerLight(ref, { disabled, restInset: REST_INSET });
  // The glow's light only moves sideways, and stops short of the ends.
  const x = useTransform(() => Math.max(-rest.get(), Math.min(rest.get(), position.get())));
  const fadeTarget = useTransform(() => {
    const t = Math.min(1, Math.max(0, (Math.abs(x.get()) / Math.max(1, rest.get()) - FADE_FROM) / (FADE_TO - FADE_FROM)));
    return t * t * (3 - 2 * t);
  });
  const fade = useSpring(fadeTarget, FADE_SPRING);
  // Motion drives CSS variables, but its style type doesn't list them.
  const fadeStyle = { "--glow-fade": fade } as MotionStyle;
  const shine = (
    <span className="button-tradeify-shine-clip" aria-hidden="true">
      <m.span className="button-tradeify-shine" style={{ x }} />
    </span>
  );

  // m.span with the minimal renderer, not motion.span: these layers only bind
  // motion values to styles, so the page skips Motion's gesture and layout
  // code. LazyMotion renders no element.
  return (
    <LazyMotion features={domMin}>
      <span className="-m-0.75 inline-flex shrink-0 *:grow">
        <span ref={ref} className="button-glow" data-disabled={disabled || undefined} style={RADIUS[size]}>
          {particles && !disabled && <ButtonGlowParticles lightX={x} rest={rest} hovered={hovered} />}
          <span className="button-tradeify-edge" aria-hidden="true">
            <m.span className="button-tradeify-border-light" style={{ x }}>
              <span className="button-tradeify-border-spread" />
            </m.span>
          </span>
          <span className="button-tradeify-rim" aria-hidden="true">
            <span className="button-tradeify-edge">
              <m.span className="button-tradeify-border-light" style={{ x }}>
                <span className="button-tradeify-border-spread" />
              </m.span>
            </span>
          </span>
          {/* The halo: a blurred copy of the outline, lit by a band at the light. */}
          <m.span className="button-tradeify-halo" style={fadeStyle} aria-hidden="true">
            <m.span className="button-tradeify-border-light" style={{ x }}>
              <span className="button-tradeify-halo-band" />
            </m.span>
          </m.span>
          {props.href === undefined ? (
            <button
              {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
              disabled={disabled}
              className={cx(SIZE[size], FOCUS, className)}
            >
              {shine}
              {children}
            </button>
          ) : (
            <a {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)} className={cx(SIZE[size], FOCUS, className)}>
              {shine}
              {children}
            </a>
          )}
        </span>
      </span>
    </LazyMotion>
  );
}
