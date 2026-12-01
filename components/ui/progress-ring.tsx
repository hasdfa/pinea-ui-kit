import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes pinea-dash{from{stroke-dasharray:0 1}}"

const progressRingVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center",
  {
    variants: {
      size: {
        sm: "size-16 [&_[data-slot=progress-ring-value]]:text-base",
        md: "size-28 [&_[data-slot=progress-ring-value]]:text-3xl",
        lg: "size-40 [&_[data-slot=progress-ring-value]]:text-4xl",
      },
    },
    defaultVariants: { size: "md" },
  }
)

const strokes = { sm: 10, md: 8, lg: 7 } as const

type ProgressRingProps = Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof progressRingVariants> & {
    /** 0–100. */
    value: number
    /** Center text. Defaults to "{value}%". */
    label?: React.ReactNode
    /** Small line under the value, e.g. "fresh". Hidden at size sm. */
    caption?: React.ReactNode
  }

function ProgressRing({
  value,
  label,
  caption,
  size,
  className,
  ...props
}: ProgressRingProps) {
  const v = Math.min(100, Math.max(0, value))
  const stroke = strokes[size ?? "md"]
  const r = 50 - stroke / 2

  return (
    <div
      data-slot="progress-ring"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      aria-valuetext={`${v}%`}
      className={cn(progressRingVariants({ size }), className)}
      {...props}
    >
      <style href="pinea-dash" precedence="pinea">
        {keyframes}
      </style>
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
        <circle cx={50} cy={50} r={r} fill="none" className="stroke-track" strokeWidth={stroke} />
        {v > 0 ? (
          <circle
            cx={50}
            cy={50}
            r={r}
            fill="none"
            pathLength={1}
            className="stroke-primary motion-safe:animate-[pinea-dash_800ms_ease-out_backwards]"
            strokeWidth={stroke}
            strokeLinecap="round"
            style={{ strokeDasharray: `${v / 100} 1` }}
          />
        ) : null}
      </svg>
      <div className="relative flex flex-col items-center leading-none">
        <span
          data-slot="progress-ring-value"
          className="font-light tracking-tight tabular-nums"
        >
          {label ?? `${v}%`}
        </span>
        {caption && size !== "sm" ? (
          <span data-slot="progress-ring-caption" className="mt-1 text-sm text-muted-foreground">
            {caption}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export { ProgressRing, progressRingVariants, type ProgressRingProps }
