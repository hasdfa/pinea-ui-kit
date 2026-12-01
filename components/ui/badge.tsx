import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-destructive/25 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/85",
        secondary: "bg-surface-3 text-foreground [a]:hover:bg-track",
        // Accent tint for in-tile status ("On track", "Rising").
        soft: "bg-primary/15 text-primary-deep dark:text-primary [a]:hover:bg-primary/25",
        success: "bg-primary-soft text-primary-foreground [a]:hover:bg-primary-soft/85",
        warning: "bg-warning/15 text-warning [a]:hover:bg-warning/25",
        destructive:
          "bg-destructive/15 text-destructive focus-visible:ring-destructive/30 [a]:hover:bg-destructive/25",
        outline:
          "border-border text-foreground [a]:hover:bg-surface-3",
        ghost: "text-muted-foreground hover:bg-surface-3 hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
