import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"

import { cn } from "@/lib/utils"
import { glassVariants } from "@/components/ui/glass"

/** Pill call-to-action with a leading ring counter, a title and a subtitle. */
function GlassCta({
  className,
  count,
  progress = 0,
  title,
  subtitle,
  children,
  ...props
}: Omit<ButtonPrimitive.Props, "title"> & {
  /** Short value inside the ring (82, 3/5). */
  count?: React.ReactNode
  /** Ring fill, 0–100. */
  progress?: number
  title: React.ReactNode
  subtitle?: React.ReactNode
}) {
  const pct = Math.min(100, Math.max(0, progress))

  return (
    <ButtonPrimitive
      data-slot="glass-cta"
      className={cn(
        glassVariants({ intensity: "regular", refraction: true }),
        "inline-flex h-16 max-w-full items-center gap-3 rounded-full py-2 pr-7 pl-2 text-left outline-none select-none transition-[scale,background-color] hover:bg-[image:linear-gradient(var(--glass),var(--glass))] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 motion-safe:active:scale-[0.98]",
        className
      )}
      {...props}
    >
      <span className="relative grid size-12 shrink-0 place-items-center">
        <svg viewBox="0 0 48 48" aria-hidden className="absolute inset-0 size-full -rotate-90">
          <circle cx="24" cy="24" r="21" fill="none" stroke="var(--glass-border)" strokeWidth="3" />
          <circle
            cx="24"
            cy="24"
            r="21"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={100 - pct}
            className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-700 motion-safe:ease-out"
          />
        </svg>
        <span className="text-sm font-medium tabular-nums">{count}</span>
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[17px] leading-tight font-semibold">{title}</span>
        {subtitle ? (
          <span className="truncate text-sm text-muted-foreground">{subtitle}</span>
        ) : null}
      </span>
      {children}
    </ButtonPrimitive>
  )
}

export { GlassCta }
