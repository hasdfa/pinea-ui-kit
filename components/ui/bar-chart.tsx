"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes pinea-height{from{height:0}}"

const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
})
const formatValue = (v: number) => compact.format(v).toLowerCase()

type BarChartDatum = { label: string; value: number }

type BarChartProps = Omit<React.ComponentProps<"figure">, "children"> & {
  data: BarChartDatum[]
  /** Top of the scale. Defaults to the largest y tick or data value. */
  max?: number
  /** Y-axis tick values. Defaults to six even steps from 0 to max. */
  yTicks?: number[]
  /** Index drawn with the accent gradient and the pill tooltip. */
  highlightIndex?: number
  /** Move the highlight and tooltip with the pointer. */
  interactive?: boolean
  /** Unit shown in the tooltip and the data table, e.g. "trees". */
  unit?: string
  /** Accessible name for the chart's data table. */
  label?: string
}

function niceMax(v: number) {
  if (v <= 0) return 1
  const step = 10 ** Math.floor(Math.log10(v))
  return Math.ceil(v / step) * step
}

function BarChart({
  data,
  max,
  yTicks,
  highlightIndex,
  interactive = false,
  unit,
  label = "Bar chart",
  className,
  ...props
}: BarChartProps) {
  const [hovered, setHovered] = React.useState<number>()
  const dataMax = Math.max(0, ...data.map((d) => d.value))
  const scaleMax = max ?? Math.max(niceMax(dataMax), ...(yTicks ?? []))
  const ticks = yTicks ?? Array.from({ length: 6 }, (_, i) => (scaleMax / 5) * i)
  const pct = (v: number) => Math.min(100, Math.max(0, (v / scaleMax) * 100))
  const active = hovered ?? highlightIndex
  const activeDatum = active !== undefined ? data[active] : undefined
  const columns = { gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }

  return (
    <figure data-slot="bar-chart" className={cn("w-full", className)} {...props}>
      <style href="pinea-height" precedence="pinea">
        {keyframes}
      </style>
      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Label</th>
            <th scope="col">{unit ? `Value (${unit})` : "Value"}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{d.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div aria-hidden className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 pt-9">
        <div data-slot="bar-chart-y-axis" className="relative h-44 w-7">
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute right-0 translate-y-1/2 text-xs leading-none text-muted-foreground tabular-nums"
              style={{ bottom: `${pct(t)}%` }}
            >
              {formatValue(t)}
            </span>
          ))}
        </div>
        <div
          data-slot="bar-chart-plot"
          className="relative grid h-44"
          style={columns}
          onPointerLeave={interactive ? () => setHovered(undefined) : undefined}
        >
          {data.map((d, i) => {
            const highlighted = i === active
            return (
              <div
                key={d.label}
                className="flex h-full justify-center px-[18%]"
                onPointerEnter={interactive ? () => setHovered(i) : undefined}
              >
                <div
                  data-slot="bar-chart-track"
                  className="@container relative h-full w-full max-w-8 rounded-full bg-track/70"
                >
                  <div
                    data-slot="bar-chart-bar"
                    data-highlighted={highlighted || undefined}
                    className={cn(
                      "absolute inset-x-0 bottom-0 min-h-[100cqw] rounded-full motion-safe:animate-[pinea-height_700ms_ease-out_backwards]",
                      highlighted
                        ? "bg-linear-to-t from-primary-deep via-primary to-primary-soft shadow-[0_0_24px_-6px_var(--primary)]"
                        : "bg-linear-to-t from-chart-4/70 to-chart-3/80"
                    )}
                    style={{ height: `${pct(d.value)}%`, animationDelay: `${i * 35}ms` }}
                  />
                </div>
              </div>
            )
          })}
          {activeDatum && active !== undefined ? (
            <div
              data-slot="bar-chart-tooltip"
              className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-full bg-primary px-3 py-1.5 text-xs leading-none font-medium whitespace-nowrap text-primary-foreground shadow-lg transition-[left,bottom] duration-300 ease-out motion-reduce:transition-none"
              style={{
                left: `${((active + 0.5) / data.length) * 100}%`,
                bottom: `calc(max(${pct(activeDatum.value)}%, 2rem) + 10px)`,
              }}
            >
              {activeDatum.label} · {formatValue(activeDatum.value)}
              {unit ? ` ${unit}` : ""}
            </div>
          ) : null}
        </div>
        <div />
        <div
          data-slot="bar-chart-x-axis"
          className="mt-2 grid border-t border-border pt-2"
          style={columns}
        >
          {data.map((d, i) => (
            <span
              key={d.label}
              className={cn(
                "truncate text-center text-xs text-muted-foreground",
                i === active && "text-foreground"
              )}
            >
              {d.label}
            </span>
          ))}
        </div>
      </div>
    </figure>
  )
}

export { BarChart, type BarChartDatum, type BarChartProps }
