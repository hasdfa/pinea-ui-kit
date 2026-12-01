import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowDownIcon, ArrowUpIcon, CheckIcon, MoreVerticalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const detailCardVariants = cva(
  "group/detail-card flex w-full flex-col rounded-[1.75rem] border p-2.5 pb-4 text-card-foreground",
  {
    variants: {
      variant: {
        default: "border-border bg-surface-2 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)]",
        glass:
          "border-glass-border bg-glass shadow-[inset_0_1px_0_var(--glass-border),0_24px_48px_-24px_rgb(0_0_0/0.6)] backdrop-blur-2xl",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function DetailCard({
  className,
  variant,
  ...props
}: React.ComponentProps<"article"> & VariantProps<typeof detailCardVariants>) {
  return (
    <article
      data-slot="detail-card"
      className={cn(detailCardVariants({ variant }), className)}
      {...props}
    />
  )
}

/** Photo slot. `children` is an <img> or any node; badge and menu float on top. */
function DetailCardMedia({
  className,
  badge,
  menu,
  children,
  ...props
}: React.ComponentProps<"div"> & { badge?: React.ReactNode; menu?: React.ReactNode }) {
  return (
    <div
      data-slot="detail-card-media"
      className={cn(
        "relative mb-4 aspect-[16/9] overflow-hidden rounded-[1.25rem] bg-surface-3 [&>img]:size-full [&>img]:object-cover",
        className
      )}
      {...props}
    >
      {children}
      {badge ? (
        <span className="absolute top-2.5 left-2.5 inline-flex h-7 items-center gap-1.5 rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground [&_svg]:size-3.5 [&_svg]:shrink-0">
          {badge}
        </span>
      ) : null}
      {menu ? <div className="absolute top-2.5 right-2.5">{menu}</div> : null}
    </div>
  )
}

/** Round translucent ⋮ button for the media corner. */
function DetailCardMenu({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="detail-card-menu"
      variant="ghost"
      size="icon-sm"
      aria-label="More actions"
      className={cn(
        "rounded-full bg-background/60 text-foreground backdrop-blur-md hover:bg-background/80 dark:hover:bg-background/80",
        className
      )}
      {...props}
    >
      {children ?? <MoreVerticalIcon />}
    </Button>
  )
}

function DetailCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="detail-card-title"
      className={cn("px-2 text-xl leading-tight font-normal tracking-tight", className)}
      {...props}
    />
  )
}

function DetailCardMeta({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="detail-card-meta"
      className={cn("mt-1 px-2 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

/** Hero number with an optional trend line ("↑ at cut height"). */
function DetailCardMetric({
  className,
  value,
  trend,
  direction = "up",
  ...props
}: React.ComponentProps<"div"> & {
  value: React.ReactNode
  trend?: React.ReactNode
  direction?: "up" | "down"
}) {
  const Arrow = direction === "up" ? ArrowUpIcon : ArrowDownIcon
  return (
    <div
      data-slot="detail-card-metric"
      className={cn("mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 px-2", className)}
      {...props}
    >
      <p className="text-3xl leading-none font-light tracking-tight tabular-nums">{value}</p>
      {trend ? (
        <p className="inline-flex items-center gap-1 text-sm text-primary-deep dark:text-primary [&_svg]:size-3.5">
          <Arrow aria-hidden />
          <span className="sr-only">{direction === "up" ? "Up" : "Down"}</span>
          {trend}
        </p>
      ) : null}
    </div>
  )
}

/** Row of short inline stats: Grade A 84% · Frost −6°C · 1,240 to cut. */
function DetailCardStats({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="detail-card-stats"
      className={cn(
        "mt-2.5 flex flex-wrap gap-x-4 gap-y-1 px-2 text-sm text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

/** Primary action, or a done-state line when `done` is set. */
function DetailCardFooter({
  className,
  done,
  children,
  ...props
}: React.ComponentProps<"div"> & { done?: React.ReactNode }) {
  return (
    <div
      data-slot="detail-card-footer"
      className={cn(
        "mt-4 px-1 *:data-[slot=button]:h-11 *:data-[slot=button]:w-full *:data-[slot=button]:rounded-full *:data-[slot=button]:text-[0.9375rem]",
        className
      )}
      {...props}
    >
      {done ? (
        <p
          role="status"
          className="flex h-11 items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 text-sm font-medium text-primary-deep dark:text-primary [&_svg]:size-4"
        >
          <CheckIcon aria-hidden />
          {done}
        </p>
      ) : (
        children
      )}
    </div>
  )
}

export {
  DetailCard,
  DetailCardMedia,
  DetailCardMenu,
  DetailCardTitle,
  DetailCardMeta,
  DetailCardMetric,
  DetailCardStats,
  DetailCardFooter,
  detailCardVariants,
}
