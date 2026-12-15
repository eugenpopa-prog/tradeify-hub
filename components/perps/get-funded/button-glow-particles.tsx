"use client"

import {
  animate,
  transform,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react"
import * as m from "motion/react-m"
import { useCallback, useEffect, useRef } from "react"

const MAX_PARTICLES = 32
const HOVER_SPEED = 1.6
const FLICKER = [0, 1, 0.25, 0.95, 0.35, 1, 0.15, 0.65, 0]
const FLICKER_TIMES = [0, 0.07, 0.18, 0.32, 0.45, 0.58, 0.72, 0.86, 1]
const BURNOUT = [0.4, 1, 0.8, 0.95, 0.55, 0.7, 0.35, 0.12]
const BURNOUT_TIMES = [0, 0.1, 0.26, 0.44, 0.6, 0.74, 0.88, 1]
const PATH_TIMES = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1]

type Particle = {
  xs: number[]
  ys: number[]
  opacity: number
  size: number
  duration: number
  minX: number
  maxX: number
}

type Flight = {
  driftX: (t: number) => number
  y: (t: number) => number
  opacity: (t: number) => number
  scale: (t: number) => number
  minX: number
  maxX: number
}

type Slot = {
  fire: (particle: Particle) => void
  stop: () => void
  busy: () => boolean
}

const scaleAt = transform(BURNOUT_TIMES, BURNOUT)
const SLOTS = Array.from({ length: MAX_PARTICLES }, (_, index) => index)

// One of a fixed pool of particle elements. Firing a particle reuses the
// element: its path lives in a ref and its motion values are driven directly,
// so emitting never re-renders React.
function ParticleSlot({
  lightX,
  hovered,
  register,
  index,
}: {
  lightX: MotionValue<number>
  hovered: MotionValue<boolean>
  register: (index: number, slot: Slot) => void
  index: number
}) {
  const element = useRef<HTMLSpanElement>(null)
  const flight = useRef<Flight | null>(null)
  const progress = useMotionValue(0)
  // Bumped on every fire and stop, so the transforms re-read the flight.
  const generation = useMotionValue(0)
  // Read every input first: Motion tracks what the first run reads.
  const read = () => [progress.get(), lightX.get(), generation.get()] as const
  const x = useTransform(() => {
    const [t, light] = read()
    const f = flight.current
    return f ? Math.min(f.maxX, Math.max(f.minX, light + f.driftX(t))) : 0
  })
  const y = useTransform(() => {
    const [t] = read()
    return flight.current ? flight.current.y(t) : 0
  })
  const opacity = useTransform(() => {
    const [t] = read()
    return flight.current ? flight.current.opacity(t) : 0
  })
  const scale = useTransform(() => {
    const [t] = read()
    return flight.current ? flight.current.scale(t) : 0
  })

  useEffect(() => {
    let animation: AnimationPlaybackControls | undefined
    const end = () => {
      flight.current = null
      generation.set(generation.get() + 1)
    }
    // A shared clock keeps drift and burnout in sync as hover changes
    // playback speed.
    const unsubscribe = hovered.on("change", (active) => {
      if (animation) animation.speed = active ? HOVER_SPEED : 1
    })
    register(index, {
      fire(particle) {
        animation?.stop()
        const node = element.current
        if (node) {
          node.style.width = node.style.height = `${particle.size}px`
          node.style.marginLeft =
            node.style.marginTop = `${-particle.size / 2}px`
        }
        flight.current = {
          driftX: transform(PATH_TIMES, particle.xs),
          y: transform(PATH_TIMES, particle.ys),
          opacity: transform(
            FLICKER_TIMES,
            FLICKER.map((value) => value * particle.opacity)
          ),
          scale: scaleAt,
          minX: particle.minX,
          maxX: particle.maxX,
        }
        progress.jump(0)
        generation.set(generation.get() + 1)
        animation = animate(progress, 1, {
          duration: particle.duration,
          ease: "linear",
          onComplete: end,
        })
        animation.speed = hovered.get() ? HOVER_SPEED : 1
      },
      stop() {
        animation?.stop()
        animation = undefined
        end()
      },
      busy: () => flight.current !== null,
    })
    return () => {
      unsubscribe()
      animation?.stop()
    }
  }, [generation, hovered, index, progress, register])

  return (
    // An m.span: GlowButton provides the renderer (LazyMotion).
    <m.span
      ref={element}
      className="button-glow-particle"
      style={{ x, y, opacity, scale }}
    />
  )
}

function ButtonGlowParticles({
  lightX,
  rest,
  hovered,
}: {
  lightX: MotionValue<number>
  rest: MotionValue<number>
  hovered: MotionValue<boolean>
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const slots = useRef<Slot[]>([])
  // Oldest first, so a full pool reuses the particle that has flown longest.
  const order = useRef<Slot[]>([])
  const register = useCallback((index: number, slot: Slot) => {
    slots.current[index] = slot
  }, [])

  useEffect(() => {
    const layer = ref.current
    if (!layer) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const forcedColors = window.matchMedia("(forced-colors: active)")
    let onScreen = false
    let timer: ReturnType<typeof setTimeout> | undefined

    const allowed = () =>
      onScreen &&
      !document.hidden &&
      !reducedMotion.matches &&
      !forcedColors.matches

    function launch(particle: Particle) {
      const slot =
        slots.current.find((candidate) => candidate && !candidate.busy()) ??
        order.current[0]
      if (!slot) return
      order.current = [...order.current.filter((s) => s !== slot), slot]
      slot.fire(particle)
    }

    function tick() {
      if (!allowed()) return
      const { left, width } = layer!.getBoundingClientRect()
      const minX = -left - width / 2 + 4
      const maxX = document.documentElement.clientWidth - left - width / 2 - 4
      const originX = lightX.get()
      const outwardBias = Math.min(
        1,
        Math.max(-1, originX / Math.max(rest.get(), 1))
      )
      const active = hovered.get()
      const count = active
        ? 2 + Number(Math.random() < 0.55)
        : 1 + Number(Math.random() < 0.55) + Number(Math.random() < 0.15)
      const batch: Particle[] = []

      for (let i = 0; i < count; i++) {
        const x0 = Math.min(
          maxX,
          Math.max(minX, originX + (Math.random() - 0.5) * 18)
        )
        const y0 = (Math.random() - 0.5) * 24
        const angle = Math.random() * Math.PI * 2
        const distance = 38 + Math.random() * 40
        const curl = (Math.random() - 0.5) * 24
        const wind = outwardBias * (6 + Math.random() * 10)
        const lift = (Math.random() - 0.65) * 20
        const dx = Math.cos(angle)
        const dy = Math.sin(angle)

        // One continuous angular spread, with curved drift on a shared timeline.
        const xs = PATH_TIMES.map(
          (t) =>
            x0 +
            dx * distance * (1 - (1 - t) ** 1.3) -
            dy * curl * Math.sin(Math.PI * t) +
            wind * t * t
        )
        const ys = PATH_TIMES.map(
          (t) =>
            y0 +
            dy * distance * (1 - (1 - t) ** 1.3) +
            dx * curl * Math.sin(Math.PI * t) +
            lift * t * t
        )
        const leftward = x0 - Math.min(...xs)
        const rightward = Math.max(...xs) - x0
        // Shorten the whole trajectory at viewport edges instead of flattening it.
        const reach = Math.min(
          1,
          leftward ? (x0 - minX) / leftward : 1,
          rightward ? (maxX - x0) / rightward : 1
        )
        batch.push({
          xs: xs.map((value) => x0 - originX + (value - x0) * reach),
          ys: ys.map((value) => y0 + (value - y0) * reach),
          opacity: active ? 1 : 0.85,
          size: (active ? 2.5 : 2) + Math.random() * 2,
          duration: 0.55 + Math.random() * 0.5,
          minX,
          maxX,
        })
      }
      batch.forEach(launch)
      timer = setTimeout(
        tick,
        (active ? 80 : 120) * (0.5 + Math.random() * 0.9)
      )
    }

    function sync() {
      clearTimeout(timer)
      slots.current.forEach((slot) => slot?.stop())
      order.current = []
      if (allowed()) tick()
    }

    const unsubscribeHover = hovered.on("change", (active) => {
      if (active && allowed()) {
        clearTimeout(timer)
        tick()
      }
    })

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      sync()
    })
    observer.observe(layer)
    document.addEventListener("visibilitychange", sync)
    window.addEventListener("resize", sync)
    reducedMotion.addEventListener("change", sync)
    forcedColors.addEventListener("change", sync)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
      unsubscribeHover()
      document.removeEventListener("visibilitychange", sync)
      window.removeEventListener("resize", sync)
      reducedMotion.removeEventListener("change", sync)
      forcedColors.removeEventListener("change", sync)
    }
  }, [hovered, lightX, rest])

  return (
    <span ref={ref} className="button-glow-particles" aria-hidden="true">
      {SLOTS.map((index) => (
        <ParticleSlot
          key={index}
          index={index}
          lightX={lightX}
          hovered={hovered}
          register={register}
        />
      ))}
    </span>
  )
}

export { ButtonGlowParticles }
