import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Iridescent 1.5px edge: a conic gradient of palette tokens, masked to a ring.
const refractionEdge = [
  "before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:p-[1.5px] before:opacity-60",
  "before:[background:conic-gradient(from_210deg,var(--glass-border),color-mix(in_oklab,var(--primary)_75%,transparent)_12%,var(--glass-border)_26%,color-mix(in_oklab,var(--warning)_50%,transparent)_40%,var(--glass-border)_54%,color-mix(in_oklab,var(--chart-2)_70%,transparent)_68%,var(--glass-border)_80%,color-mix(in_oklab,var(--primary-soft)_70%,transparent)_92%,var(--glass-border))]",
  "before:[mask:linear-gradient(black,black)_content-box_exclude,linear-gradient(black,black)]",
].join(" ")

const glassVariants = cva(
  "relative isolate border border-glass-border text-foreground shadow-[inset_0_1px_0_0_var(--glass-border),0_24px_48px_-24px_rgb(0_0_0/0.5)] backdrop-saturate-150",
  {
    variants: {
      intensity: {
        subtle: "bg-glass/50 backdrop-blur-md",
        regular: "bg-glass backdrop-blur-xl",
        // A tint of the surface under the glass keeps text legible over busy imagery.
        strong:
          "bg-surface-1/45 bg-[image:linear-gradient(var(--glass),var(--glass))] backdrop-blur-2xl",
      },
      refraction: {
        true: refractionEdge,
        false: "",
      },
    },
    defaultVariants: { intensity: "regular", refraction: false },
  }
)

/** Translucent surface for anything floating over a photo or map. */
function Glass({
  className,
  intensity,
  refraction,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof glassVariants>) {
  return (
    <div
      data-slot="glass"
      data-intensity={intensity ?? "regular"}
      className={cn(glassVariants({ intensity, refraction }), "rounded-3xl", className)}
      {...props}
    />
  )
}

const glassIconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full border outline-none transition-[background-color,scale] select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 motion-safe:active:scale-95 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        glass:
          "border-glass-border bg-glass text-foreground shadow-[inset_0_1px_0_0_var(--glass-border)] backdrop-blur-md hover:bg-[image:linear-gradient(var(--glass),var(--glass))]",
        accent: "border-transparent bg-primary text-primary-foreground hover:bg-primary/85",
        ghost: "border-transparent text-foreground hover:bg-glass",
      },
      size: {
        sm: "size-8",
        default: "size-10",
        lg: "size-12 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: { variant: "glass", size: "default" },
  }
)

/** Round icon button for glass cards. Always pass an aria-label. */
function GlassIconButton({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof glassIconButtonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="glass-icon-button"
      className={cn(glassIconButtonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Glass, GlassIconButton, glassVariants, glassIconButtonVariants }
