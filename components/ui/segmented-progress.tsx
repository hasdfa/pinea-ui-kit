import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes pinea-grow-x{from{scale:0 1}}"

type SegmentedProgressProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Filled segments. */
  value: number
  /** Total segments. */
  segments?: number
  /** Header text, e.g. "Rows cut 3/4". */
  label?: React.ReactNode
  /** Show the percentage on the right of the header. */
  showPercentage?: boolean
}

function SegmentedProgress({
  value,
  segments = 4,
  label,
  showPercentage = true,
  className,
  ...props
}: SegmentedProgressProps) {
  const labelId = React.useId()
  const filled = Math.min(segments, Math.max(0, Math.round(value)))
  const percent = Math.round((filled / segments) * 100)

  return (
    <div
      data-slot="segmented-progress"
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      <style href="pinea-grow-x" precedence="pinea">
        {keyframes}
      </style>
      {label || showPercentage ? (
        <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span id={labelId}>{label}</span>
          {showPercentage ? <span className="tabular-nums">{percent}%</span> : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-labelledby={label ? labelId : undefined}
        aria-valuemin={0}
        aria-valuemax={segments}
        aria-valuenow={filled}
        aria-valuetext={`${filled} of ${segments}, ${percent}%`}
        className="flex gap-2"
      >
        {Array.from({ length: segments }, (_, i) => (
          <div
            key={i}
            data-slot="segmented-progress-segment"
            data-filled={i < filled || undefined}
            className="relative h-7 flex-1 overflow-hidden rounded-xl bg-track"
          >
            {i < filled ? (
              <div
                className="absolute inset-0 origin-left bg-linear-to-r from-primary-deep to-primary motion-safe:animate-[pinea-grow-x_500ms_ease-out_backwards]"
                style={{ animationDelay: `${i * 120}ms` }}
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}

export { SegmentedProgress, type SegmentedProgressProps }
