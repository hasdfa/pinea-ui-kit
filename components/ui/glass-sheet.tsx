"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { cva, type VariantProps } from "class-variance-authority"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { GlassIconButton, glassVariants } from "@/components/ui/glass"

const glassSheetVariants = cva("flex flex-col gap-3 p-3", {
  variants: {
    edge: {
      // Docked to the bottom of the screen: only the top corners round.
      bottom: "rounded-t-[36px] rounded-b-none border-b-0",
      floating: "rounded-[36px]",
    },
  },
  defaultVariants: { edge: "floating" },
})

/**
 * Presentational bottom sheet (not a modal). It is a Collapsible root, so a
 * GlassSheetToggle anywhere inside collapses GlassSheetContent.
 */
function GlassSheet({
  className,
  edge,
  grabber = false,
  intensity = "strong",
  refraction = true,
  children,
  defaultOpen = true,
  ...props
}: CollapsiblePrimitive.Root.Props &
  VariantProps<typeof glassSheetVariants> &
  VariantProps<typeof glassVariants> & { grabber?: boolean }) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="glass-sheet"
      defaultOpen={defaultOpen}
      className={cn(
        glassVariants({ intensity, refraction }),
        glassSheetVariants({ edge }),
        className
      )}
      {...props}
    >
      {grabber ? (
        <div
          data-slot="glass-sheet-grabber"
          aria-hidden
          className="mx-auto -mt-1 -mb-1 h-1.25 w-9 shrink-0 rounded-full bg-foreground/30"
        />
      ) : null}
      {children}
    </CollapsiblePrimitive.Root>
  )
}

function GlassSheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="glass-sheet-header"
      className={cn("flex min-w-0 items-center gap-2", className)}
      {...props}
    />
  )
}

/** Collapsible body. Height animates; motion is skipped under reduced motion. */
function GlassSheetContent({ className, ...props }: CollapsiblePrimitive.Panel.Props) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="glass-sheet-content"
      className={cn(
        "h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

/** Chevron button that collapses/expands the sheet body. */
function GlassSheetToggle({
  className,
  children,
  "aria-label": ariaLabel = "Toggle sheet",
  ...props
}: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="glass-sheet-toggle"
      aria-label={ariaLabel}
      className={cn("group/sheet-toggle", className)}
      render={<GlassIconButton variant="ghost" />}
      {...props}
    >
      {children ?? (
        <ChevronDownIcon className="transition-transform duration-300 rotate-180 group-data-panel-open/sheet-toggle:rotate-0 motion-reduce:transition-none" />
      )}
    </CollapsiblePrimitive.Trigger>
  )
}

export { GlassSheet, GlassSheetHeader, GlassSheetContent, GlassSheetToggle, glassSheetVariants }
