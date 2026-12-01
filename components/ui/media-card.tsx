import * as React from "react"

import { cn } from "@/lib/utils"
import { glassVariants } from "@/components/ui/glass"

/** Photo card: full-bleed media, a label row on top, title and subline over a scrim. */
function MediaCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="media-card"
      className={cn(
        "relative isolate flex min-h-44 min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-glass-border p-4 text-foreground shadow-[inset_0_1px_0_0_var(--glass-border)]",
        className
      )}
      {...props}
    />
  )
}

/** Fills the card. Pass any image node: <img>, next/image, a gradient div. */
function MediaCardMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="media-card-media"
      className={cn(
        "absolute inset-0 -z-10 *:size-full *:object-cover",
        // Scrim keeps the bottom text legible over any photo.
        "after:absolute after:inset-0 after:bg-linear-to-t after:from-background/90 after:via-background/35 after:via-45% after:to-transparent",
        className
      )}
      {...props}
    />
  )
}

/** Top row: badges at either end, action buttons, etc. */
function MediaCardOverlay({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="media-card-overlay"
      className={cn("flex items-start justify-between gap-2", className)}
      {...props}
    />
  )
}

function MediaCardBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="media-card-badge"
      className={cn(
        glassVariants({ intensity: "regular" }),
        "inline-flex h-8 max-w-full items-center gap-1.5 rounded-full px-3 text-sm font-medium shadow-none [&_svg]:size-3.5 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function MediaCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="media-card-footer"
      className={cn("mt-auto flex min-w-0 flex-col gap-0.5", className)}
      {...props}
    />
  )
}

function MediaCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="media-card-title"
      className={cn("truncate text-xl leading-tight font-semibold tracking-tight", className)}
      {...props}
    />
  )
}

function MediaCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="media-card-description"
      className={cn("truncate text-sm text-foreground/75", className)}
      {...props}
    />
  )
}

export {
  MediaCard,
  MediaCardMedia,
  MediaCardOverlay,
  MediaCardBadge,
  MediaCardFooter,
  MediaCardTitle,
  MediaCardDescription,
}
