import * as React from "react"
import { Meter as MeterPrimitive } from "@base-ui/react/meter"

import { cn } from "@/lib/utils"
import { glassVariants } from "@/components/ui/glass"

/** Eyebrow, big value with unit, a thin meter and a caption on a glass card. */
function MeasureCard({
  className,
  label,
  value,
  unit,
  progress,
  caption,
  action,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Eyebrow, rendered uppercase (Height). */
  label: React.ReactNode
  value?: React.ReactNode
  unit?: React.ReactNode
  /** Meter fill, 0–100. Omit to hide the meter. */
  progress?: number
  caption?: React.ReactNode
  /** Top-right slot, usually a GlassIconButton. */
  action?: React.ReactNode
}) {
  const labelId = React.useId()

  return (
    <div
      data-slot="measure-card"
      className={cn(
        glassVariants({ intensity: "subtle" }),
        "flex min-w-0 flex-col gap-3 rounded-3xl p-4",
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <p id={labelId} className="pt-1 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          {label}
        </p>
        {action}
      </div>
      {value !== undefined ? (
        <p className="-mt-1 flex items-baseline gap-1.5 leading-none">
          <span data-slot="measure-card-value" className="text-6xl font-extralight tracking-[-0.04em] tabular-nums">{value}</span>
          {unit ? <span className="text-lg font-light text-muted-foreground">{unit}</span> : null}
        </p>
      ) : null}
      {progress !== undefined ? (
        <MeterPrimitive.Root
          value={Math.min(100, Math.max(0, progress))}
          aria-labelledby={labelId}
          className="mt-auto"
        >
          <MeterPrimitive.Track className="h-1 overflow-hidden rounded-full bg-foreground/15">
            <MeterPrimitive.Indicator className="rounded-full bg-primary motion-safe:transition-[width] motion-safe:duration-700 motion-safe:ease-out" />
          </MeterPrimitive.Track>
        </MeterPrimitive.Root>
      ) : null}
      {caption ? <p className="text-sm text-muted-foreground">{caption}</p> : null}
      {children}
    </div>
  )
}

export { MeasureCard }
