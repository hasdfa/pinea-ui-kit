import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes pinea-dash{from{stroke-dasharray:0 1}}"

const SWEEP = 200
const CX = 100
const CY = 100
const R = 72
const TICKS = 41

// Angle in degrees from 12 o'clock, clockwise.
function polar(r: number, deg: number) {
  const rad = (deg * Math.PI) / 180
  return { x: +(CX + r * Math.sin(rad)).toFixed(2), y: +(CY - r * Math.cos(rad)).toFixed(2) }
}

const start = polar(R, -SWEEP / 2)
const end = polar(R, SWEEP / 2)
const arc = `M${start.x} ${start.y} A${R} ${R} 0 1 1 ${end.x} ${end.y}`

const ticks = Array.from({ length: TICKS }, (_, i) => {
  const deg = -SWEEP / 2 + (i * SWEEP) / (TICKS - 1)
  const major = i % 5 === 0
  return { a: polar(86, deg), b: polar(major ? 96 : 92, deg), major }
})

type GaugeProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 0–100. */
  value: number
  /** Center text. Defaults to "{value}%". */
  label?: React.ReactNode
  /** Small uppercase line under the value. */
  caption?: React.ReactNode
}

function Gauge({ value, label, caption, className, ...props }: GaugeProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const v = Math.min(100, Math.max(0, value))

  return (
    <div
      data-slot="gauge"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      aria-valuetext={`${v}%`}
      className={cn("relative w-full max-w-56", className)}
      {...props}
    >
      <style href="pinea-dash" precedence="pinea">
        {keyframes}
      </style>
      <svg aria-hidden viewBox="0 0 200 122" className="block w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}-arc`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--primary-deep)" />
            <stop offset="0.6" stopColor="var(--primary)" />
          </linearGradient>
        </defs>
        <g className="stroke-muted-foreground" strokeLinecap="round">
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={t.a.x}
              y1={t.a.y}
              x2={t.b.x}
              y2={t.b.y}
              strokeWidth={t.major ? 1.5 : 1}
              strokeOpacity={t.major ? 0.7 : 0.4}
            />
          ))}
        </g>
        <path d={arc} fill="none" className="stroke-track" strokeWidth={14} strokeLinecap="round" />
        {v > 0 ? (
          <path
            d={arc}
            fill="none"
            pathLength={1}
            stroke={`url(#${id}-arc)`}
            strokeWidth={14}
            strokeLinecap="round"
            className="motion-safe:animate-[pinea-dash_800ms_ease-out_backwards]"
            style={{ strokeDasharray: `${v / 100} 1` }}
          />
        ) : null}
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-1 leading-none">
        <span
          data-slot="gauge-value"
          className="text-4xl font-light tracking-tight tabular-nums"
        >
          {label ?? `${v}%`}
        </span>
        {caption ? (
          <span
            data-slot="gauge-caption"
            className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase"
          >
            {caption}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export { Gauge, type GaugeProps }
