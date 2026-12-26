"use client"

import { useEffect, useId, useRef } from "react"
import type { Transition } from "motion/react"
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
}

// Isometric projection helper (30 degree axes, centered inside 560x320)
const COS30 = Math.cos(Math.PI / 6)
const SIN30 = Math.sin(Math.PI / 6)
const U = 24 // grid unit size
const OX = 250
const OY = 38
const DEPTH = 20

function iso(x: number, y: number, z = 0): [number, number] {
  return [
    Math.round((OX + (x - y) * U * COS30) * 10) / 10,
    Math.round((OY + (x + y) * U * SIN30 - z) * 10) / 10,
  ]
}

function polyPath(pts: [number, number][]): string {
  return (
    pts
      .map((p, i) => `${i === 0 ? "M" : "L"}${p[0]} ${p[1]}`)
      .join(" ") + " Z"
  )
}

interface BoxSpec {
  x: number
  y: number
  w: number
  h: number
}

// Original Q + T isometric block layout
// Q: ring made of 4 bars + diagonal tail cube
// T: crossbar + vertical stem
const QT_BLOCKS: BoxSpec[] = [
  // Q ring (top-left on isometric grid)
  { x: 0, y: 0, w: 5, h: 1 }, // Q top
  { x: 0, y: 1, w: 1, h: 3 }, // Q left
  { x: 4, y: 1, w: 1, h: 3 }, // Q right
  { x: 0, y: 4, w: 5, h: 1 }, // Q bottom
  { x: 4, y: 4.4, w: 1.8, h: 1.2 }, // Q tail

  // T (right/front side on isometric grid)
  { x: 6.4, y: 0, w: 5, h: 1 }, // T crossbar
  { x: 8.4, y: 1, w: 1.2, h: 4.4 }, // T stem
]

function buildBoxPaths(box: BoxSpec, zTop: number) {
  const { x, y, w, h } = box
  const t0 = iso(x, y, zTop)
  const t1 = iso(x + w, y, zTop)
  const t2 = iso(x + w, y + h, zTop)
  const t3 = iso(x, y + h, zTop)

  const b1 = iso(x + w, y, 0)
  const b2 = iso(x + w, y + h, 0)
  const b3 = iso(x, y + h, 0)

  return {
    top: polyPath([t0, t1, t2, t3]),
    rightSide: polyPath([t1, t2, b2, b1]),
    leftSide: polyPath([t3, t2, b2, b3]),
    outline: [
      polyPath([t0, t1, t2, t3]),
      `M${t1[0]} ${t1[1]} L${b1[0]} ${b1[1]} L${b2[0]} ${b2[1]} L${b3[0]} ${b3[1]} L${t3[0]} ${t3[1]}`,
      `M${t2[0]} ${t2[1]} L${b2[0]} ${b2[1]}`,
    ].join(" "),
  }
}

const ANGLE_VERTEX = iso(11.4, 0, DEPTH)
const ANGLE_RADIUS = 56
const ANGLE_START = { x: ANGLE_VERTEX[0] + ANGLE_RADIUS, y: ANGLE_VERTEX[1] }
const ANGLE_END = {
  x: ANGLE_VERTEX[0] + ANGLE_RADIUS * COS30,
  y: ANGLE_VERTEX[1] + ANGLE_RADIUS * SIN30,
}
const ANGLE_LABEL = {
  x: ANGLE_VERTEX[0] + (ANGLE_RADIUS + 18) * Math.cos(Math.PI / 12),
  y: ANGLE_VERTEX[1] + (ANGLE_RADIUS + 18) * Math.sin(Math.PI / 12),
}

export function QtMarkIsometric() {
  const id = useId()
  const patternId = `qt-iso-pattern-${id}`
  const gradId = `qt-iso-grad-${id}`
  const ref = useRef<SVGSVGElement>(null)

  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.4)

  const cx = useSpring(useTransform(mouseX, [0, 1], [0, 560]), {
    stiffness: 260,
    damping: 28,
    mass: 0.15,
  })
  const cy = useSpring(useTransform(mouseY, [0, 1], [0, 290]), {
    stiffness: 260,
    damping: 28,
    mass: 0.15,
  })

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return
    if (window.matchMedia("(hover: none)").matches) return

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }

    window.addEventListener("mousemove", handleMove)
    return () => window.removeEventListener("mousemove", handleMove)
  }, [shouldReduceMotion, isInView, mouseX, mouseY])

  const normalBoxes = QT_BLOCKS.map((b) => buildBoxPaths(b, DEPTH))
  const pressedBoxes = QT_BLOCKS.map((b) => buildBoxPaths(b, 6))

  return (
    <motion.svg
      ref={ref}
      viewBox="0 8 560 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full cursor-pointer touch-manipulation overflow-visible select-none [--iso-pattern:color-mix(in_oklab,var(--foreground)_13%,var(--background))] [--iso-stroke:color-mix(in_oklab,var(--foreground)_20%,var(--background))]"
      aria-label="Interactive isometric QT monogram"
      initial="normal"
      whileTap="pressed"
    >
      <defs>
        <pattern
          id={patternId}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2-2M0 9l9-9M8 10l2-2"
            stroke="var(--iso-pattern)"
            strokeWidth="1"
          />
        </pattern>

        <motion.radialGradient
          id={gradId}
          cx={cx}
          cy={cy}
          r="190"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            className="dark:[stop-color:#ffffff]"
            stopColor="var(--color-zinc-800)"
            stopOpacity="0.95"
          />
          <stop
            className="dark:[stop-color:#71717a]"
            offset="0.55"
            stopColor="var(--color-zinc-500)"
            stopOpacity="0.35"
          />
          <stop offset="1" stopColor="var(--color-zinc-400)" stopOpacity="0" />
        </motion.radialGradient>
      </defs>

      {/* Subtle 30-degree CAD construction lines */}
      <g className="stroke-line" strokeWidth="1" strokeDasharray="4 3">
        <path d="M-160 290 L680 -195" />
        <path d="M60 360 L720 -20" />
        <path d="M680 280 L-120 -180" />
        <path d="M520 350 L-220 -75" />
      </g>

      {/* Extruded sides */}
      <g className="fill-background">
        {QT_BLOCKS.map((_, i) => (
          <g key={`side-${i}`}>
            <motion.path
              variants={{
                normal: { d: normalBoxes[i].leftSide },
                pressed: { d: pressedBoxes[i].leftSide },
              }}
              transition={transition}
              className="fill-muted/40 dark:fill-zinc-900/80"
            />
            <motion.path
              variants={{
                normal: { d: normalBoxes[i].rightSide },
                pressed: { d: pressedBoxes[i].rightSide },
              }}
              transition={transition}
              className="fill-muted/70 dark:fill-zinc-950"
            />
          </g>
        ))}
      </g>

      {/* Hatched top faces */}
      <g>
        {QT_BLOCKS.map((_, i) => (
          <g key={`top-${i}`}>
            <motion.path
              variants={{
                normal: { d: normalBoxes[i].top },
                pressed: { d: pressedBoxes[i].top },
              }}
              transition={transition}
              className="fill-background"
            />
            <motion.path
              variants={{
                normal: { d: normalBoxes[i].top },
                pressed: { d: pressedBoxes[i].top },
              }}
              transition={transition}
              fill={`url(#${patternId})`}
            />
          </g>
        ))}
      </g>

      {/* Base wireframe */}
      <g stroke="var(--iso-stroke)" strokeWidth="1">
        {QT_BLOCKS.map((_, i) => (
          <motion.path
            key={`wire-${i}`}
            variants={{
              normal: { d: normalBoxes[i].outline },
              pressed: { d: pressedBoxes[i].outline },
            }}
            transition={transition}
          />
        ))}
      </g>

      {/* Cursor-following highlight wireframe */}
      <g stroke={`url(#${gradId})`} strokeWidth="1.25">
        {QT_BLOCKS.map((_, i) => (
          <motion.path
            key={`glow-${i}`}
            variants={{
              normal: { d: normalBoxes[i].outline },
              pressed: { d: pressedBoxes[i].outline },
            }}
            transition={transition}
          />
        ))}
      </g>

      {/* 30° CAD angle annotation */}
      <g
        className="pointer-events-none text-muted-foreground/60 max-sm:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path
          d={`M${ANGLE_VERTEX[0]} ${ANGLE_VERTEX[1]} H${ANGLE_START.x + 10}`}
        />
        <path
          d={`M${ANGLE_START.x} ${ANGLE_START.y} A${ANGLE_RADIUS} ${ANGLE_RADIUS} 0 0 1 ${ANGLE_END.x} ${ANGLE_END.y}`}
        />
        <text
          x={ANGLE_LABEL.x}
          y={ANGLE_LABEL.y}
          fill="currentColor"
          stroke="none"
          fontSize="11"
          fontFamily="var(--font-mono)"
          textAnchor="middle"
          dominantBaseline="central"
        >
          30°
        </text>
      </g>
    </motion.svg>
  )
}
