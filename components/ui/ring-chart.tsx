import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes pinea-dash{from{stroke-dasharray:0 1}}"

const STROKE = 14
const GAP = 6
const SWEEP = 270

type RingChartDatum = {
  name: string
  value: number
  /** Any CSS color. Defaults to var(--chart-1…4) by position: accent, deep, foreground tint. */
  color?: string
}

const ringColor = (d: RingChartDatum, i: number) => d.color ?? `var(--chart-${Math.min(i, 3) + 1})`

function arcPath(r: number) {
  const pt = (deg: number) => {
    const rad = (deg * Math.PI) / 180
    return `${(100 + r * Math.sin(rad)).toFixed(2)} ${(100 - r * Math.cos(rad)).toFixed(2)}`
  }
  return `M${pt(-SWEEP / 2)} A${r} ${r} 0 1 1 ${pt(SWEEP / 2)}`
}

type RingChartProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** One concentric ring per item, outermost first. */
  data: RingChartDatum[]
  /** Value of a full ring. Defaults to 100 (values are percentages). */
  max?: number
  /** Center value, e.g. 840. */
  value?: React.ReactNode
  /** Small uppercase line under the center value. */
  label?: React.ReactNode
  /** Unit appended to each value in the accessible summary. */
  unit?: string
}

function RingChart({
  data,
  max = 100,
  value,
  label,
  unit = "%",
  className,
  ...props
}: RingChartProps) {
  const summary = data.map((d) => `${d.name} ${d.value}${unit}`).join(", ")

  return (
    <div
      data-slot="ring-chart"
      role="img"
      aria-label={summary}
      className={cn("relative aspect-square w-40 shrink-0", className)}
      {...props}
    >
      <style href="pinea-dash" precedence="pinea">
        {keyframes}
      </style>
      <svg aria-hidden viewBox="0 0 200 200" className="block size-full">
        {data.map((d, i) => {
          const r = 100 - STROKE / 2 - 3 - i * (STROKE + GAP)
          const path = arcPath(r)
          const fraction = Math.min(1, Math.max(0, d.value / max))
          return (
            <g key={d.name}>
              <path
                d={path}
                fill="none"
                className="stroke-track"
                strokeWidth={STROKE}
                strokeLinecap="round"
              />
              {fraction > 0 ? (
                <path
                  d={path}
                  fill="none"
                  pathLength={1}
                  stroke={ringColor(d, i)}
                  strokeWidth={STROKE}
                  strokeLinecap="round"
                  className="motion-safe:animate-[pinea-dash_800ms_ease-out_backwards]"
                  style={{ strokeDasharray: `${fraction} 1`, animationDelay: `${i * 90}ms` }}
                />
              ) : null}
            </g>
          )
        })}
      </svg>
      {value !== undefined || label ? (
        <div
          aria-hidden
          className="absolute inset-0 flex flex-col items-center justify-center leading-none"
        >
          {value !== undefined ? (
            <span className="text-2xl font-light tracking-tight tabular-nums">{value}</span>
          ) : null}
          {label ? (
            <span className="mt-1 text-[9px] tracking-[0.14em] text-muted-foreground uppercase">
              {label}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

type RingChartLegendProps = Omit<React.ComponentProps<"ul">, "children"> & {
  data: RingChartDatum[]
  unit?: string
}

function RingChartLegend({ data, unit = "%", className, ...props }: RingChartLegendProps) {
  return (
    <ul
      data-slot="ring-chart-legend"
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      {data.map((d, i) => (
        <li key={d.name} className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <span
              aria-hidden
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: ringColor(d, i) }}
            />
            {d.name}
          </span>
          <span className="pl-4 text-2xl leading-none font-light tracking-tight tabular-nums">
            {d.value}
            {unit}
          </span>
        </li>
      ))}
    </ul>
  )
}

export { RingChart, RingChartLegend, type RingChartDatum, type RingChartProps }
