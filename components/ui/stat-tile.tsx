import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const statTileVariants = cva(
  "group/stat-tile relative flex min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border p-4",
  {
    variants: {
      variant: {
        default: "border-foreground/[0.06] bg-surface-3/70",
        flat: "border-border bg-surface-1",
        glass: "border-glass-border bg-glass backdrop-blur-xl",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function StatTile({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof statTileVariants>) {
  return (
    <div
      data-slot="stat-tile"
      className={cn(statTileVariants({ variant }), className)}
      {...props}
    />
  )
}

function StatTileHeader({
  className,
  label,
  icon,
  ...props
}: React.ComponentProps<"div"> & { label: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div
      data-slot="stat-tile-header"
      className={cn(
        "flex items-center justify-between gap-2 text-sm text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      <span className="truncate">{label}</span>
      {icon}
    </div>
  )
}

/** Big light-weight number; the unit is smaller and dimmer than the value. */
function StatTileValue({
  className,
  value,
  unit,
  children,
  ...props
}: React.ComponentProps<"div"> & { value: React.ReactNode; unit?: React.ReactNode }) {
  return (
    <div
      data-slot="stat-tile-value"
      className={cn("flex items-center justify-between gap-3", className)}
      {...props}
    >
      <p className="flex items-baseline gap-1 text-3xl leading-none font-light tracking-tight tabular-nums">
        {value}
        {unit ? (
          <span className="text-base font-normal text-muted-foreground">{unit}</span>
        ) : null}
      </p>
      {children}
    </div>
  )
}

function StatTileBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="stat-tile-badge"
      className={cn(
        "inline-flex h-6 shrink-0 items-center rounded-full bg-primary/15 px-2.5 text-xs font-medium text-primary",
        className
      )}
      {...props}
    />
  )
}

/** Full-bleed slot for a sparkline, lollipop or gauge. */
function StatTileChart({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-tile-chart"
      className={cn("-mx-4 -mb-4 mt-auto min-h-16", className)}
      {...props}
    />
  )
}

export {
  StatTile,
  StatTileHeader,
  StatTileValue,
  StatTileBadge,
  StatTileChart,
  statTileVariants,
}
