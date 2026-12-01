import * as React from "react"

import { cn } from "@/lib/utils"
import { glassVariants } from "@/components/ui/glass"

/** Compact glass tile: icon on top, bold value, muted caption. */
function StatChip({
  className,
  icon,
  value,
  label,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  icon?: React.ReactNode
  value: React.ReactNode
  label: React.ReactNode
}) {
  return (
    <div
      data-slot="stat-chip"
      className={cn(
        glassVariants({ intensity: "subtle" }),
        "flex min-w-0 flex-col items-center gap-1 rounded-3xl px-2 pt-3 pb-3.5 text-center shadow-[inset_0_1px_0_0_var(--glass-border)]",
        className
      )}
      {...props}
    >
      {icon ? (
        <span
          aria-hidden
          className="mb-1.5 flex size-9 items-center justify-center rounded-full bg-glass text-foreground [&_svg]:size-4 [&_svg]:shrink-0"
        >
          {icon}
        </span>
      ) : null}
      <span className="max-w-full truncate text-[15px] leading-tight font-semibold tabular-nums">
        {value}
      </span>
      <span className="max-w-full truncate text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

/** Lays out 2–4 StatChips in equal columns. */
function StatChipGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-chip-group"
      className={cn("grid auto-cols-fr grid-flow-col gap-2", className)}
      {...props}
    />
  )
}

export { StatChip, StatChipGroup }
