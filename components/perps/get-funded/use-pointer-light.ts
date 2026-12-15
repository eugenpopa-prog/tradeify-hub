"use client"

import {
  animate,
  useMotionValue,
  type AnimationPlaybackControls,
} from "motion/react"
import { useEffect, type RefObject } from "react"

import { duration, spring } from "./motion"

const RETURN_DELAY = 1000

/**
 * A light that follows the pointer over a button: the glow CTA's light
 * (components/ui/button-glow.tsx) and the secondary button's cursor light.
 *
 * - Tracks the pointer on spring.follow, in px from the element's centre.
 * - After the pointer leaves, lingers for a second, then glides home on
 *   spring.settle: `restInset` px inside the right edge, vertically centred.
 *   A light that fades out on leave (`glide: false`) isn't seen gliding, so
 *   it just jumps home once its fade is over.
 * - Ignores touch, and holds still under reduced motion or while disabled.
 * - `width` and `height` are the element's size, measured on resize only.
 */
export function usePointerLight(
  ref: RefObject<HTMLElement | null>,
  {
    disabled,
    restInset,
    glide = true,
  }: { disabled?: boolean; restInset: number; glide?: boolean }
) {
  const x = useMotionValue(105)
  const y = useMotionValue(0)
  const rest = useMotionValue(105)
  const width = useMotionValue(0)
  const height = useMotionValue(0)
  const hovered = useMotionValue(false)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let timeout: ReturnType<typeof setTimeout> | undefined
    let animations: AnimationPlaybackControls[] = []
    let inside = false

    function stop() {
      clearTimeout(timeout)
      animations.forEach((animation) => animation.stop())
      animations = []
    }

    function reset() {
      stop()
      inside = false
      hovered.set(false)
      x.jump(rest.get())
      y.jump(0)
    }

    const measure = () => {
      const rect = container.getBoundingClientRect()
      width.set(rect.width)
      height.set(rect.height)
      rest.set(Math.max(0, rect.width / 2 - restInset))
      if (!inside) reset()
    }

    const track = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reducedMotion.matches || disabled)
        return
      inside = true
      hovered.set(true)
      stop()
      const rect = container.getBoundingClientRect()
      animations = [
        animate(x, event.clientX - rect.left - rect.width / 2, spring.follow),
        animate(y, event.clientY - rect.top - rect.height / 2, spring.follow),
      ]
    }

    function leave() {
      inside = false
      hovered.set(false)
      stop()
      if (reducedMotion.matches || disabled) return
      if (!glide) {
        timeout = setTimeout(() => {
          x.jump(rest.get())
          y.jump(0)
        }, duration.feedback * 1000)
        return
      }
      timeout = setTimeout(() => {
        animations = [
          animate(x, rest.get(), spring.settle),
          animate(y, 0, spring.settle),
        ]
      }, RETURN_DELAY)
    }

    // The observer's first callback does the initial measure. Measuring here
    // too would set the same values twice under Strict Mode, and Motion skips
    // unchanged values, so the light would never leave its initial position.
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    container.addEventListener("pointerenter", track)
    container.addEventListener("pointermove", track)
    container.addEventListener("pointerleave", leave)
    container.addEventListener("pointercancel", reset)
    reducedMotion.addEventListener("change", reset)

    return () => {
      stop()
      observer.disconnect()
      container.removeEventListener("pointerenter", track)
      container.removeEventListener("pointermove", track)
      container.removeEventListener("pointerleave", leave)
      container.removeEventListener("pointercancel", reset)
      reducedMotion.removeEventListener("change", reset)
    }
  }, [disabled, glide, height, hovered, ref, rest, restInset, width, x, y])

  return { x, y, rest, width, height, hovered }
}
