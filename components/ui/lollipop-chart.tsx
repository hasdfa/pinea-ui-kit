import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes pinea-height{from{height:0}}"

type LollipopChartProps = Omit<React.ComponentProps<"div">, "children"> & {
  data: number[]
  /** Category names, used in the accessible summary. */
  labels?: string[]
  /** Top of the scale. Defaults to the larger of the data maximum and `maxLine`. */
  max?: number
  /** Value of the dashed reference line. */
  maxLine?: number
  /** Tag on the reference line. Defaults to "Max {maxLine}". */
  maxLabel?: React.ReactNode
  /** Index of the stem drawn in the accent color. */
  highlightIndex?: number
  /** Metric name used in the accessible summary. */
  label?: string
}

function LollipopChart({
  data,
  labels,
  max,
  maxLine,
  maxLabel,
  highlightIndex,
  label = "Values",
  className,
  ...props
}: LollipopChartProps) {
  const scaleMax = max ?? Math.max(...data, maxLine ?? 0, 1)
  const pct = (v: number) => Math.min(100, Math.max(0, (v / scaleMax) * 100))
  const summary = `${label}: ${data
    .map((v, i) => `${labels?.[i] ?? i + 1} ${v}${i === highlightIndex ? " (highlighted)" : ""}`)
    .join(", ")}${maxLine !== undefined ? `; max ${maxLine}` : ""}`

  return (
    <div
      data-slot="lollipop-chart"
      role="img"
      aria-label={summary}
      className={cn("relative h-24 w-full px-4 pt-3", className)}
      {...props}
    >
      <style href="pinea-height" precedence="pinea">
        {keyframes}
      </style>
      <div aria-hidden className="relative h-full">
        {maxLine !== undefined ? (
          <div
            data-slot="lollipop-chart-max"
            className="absolute -inset-x-4 border-t border-dashed border-muted-foreground/50"
            style={{ bottom: `${pct(maxLine)}%` }}
          >
            <span className="absolute top-0 left-2 -translate-y-1/2 rounded-md bg-foreground px-1.5 py-0.5 text-[11px] leading-none font-medium text-background">
              {maxLabel ?? `Max ${maxLine}`}
            </span>
          </div>
        ) : null}
        <div className="relative flex h-full items-end justify-between">
          {data.map((v, i) => {
            const highlighted = i === highlightIndex
            return (
              <div
                key={i}
                data-slot="lollipop-chart-stem"
                data-highlighted={highlighted || undefined}
                className={cn(
                  "relative w-0.5 rounded-full motion-safe:animate-[pinea-height_700ms_ease-out_backwards]",
                  highlighted
                    ? "bg-primary"
                    : "bg-linear-to-t from-foreground/40 to-foreground/80"
                )}
                style={{ height: `${pct(v)}%`, animationDelay: `${i * 40}ms` }}
              >
                <span
                  className={cn(
                    "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full",
                    highlighted
                      ? "size-3.5 bg-primary ring-4 ring-primary/25"
                      : "size-2.5 bg-foreground"
                  )}
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export { LollipopChart, type LollipopChartProps }
