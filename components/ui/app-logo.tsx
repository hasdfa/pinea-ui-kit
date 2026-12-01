import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const appLogoVariants = cva(
  "inline-flex items-center font-semibold tracking-tight text-foreground",
  {
    variants: {
      size: {
        sm: "gap-2 text-lg [--mark:--spacing(7)] [&_[data-slot=app-logo-mark]]:rounded-[0.6rem] [&_[data-slot=app-logo-mark]_svg]:size-4",
        default:
          "gap-2.5 text-2xl [--mark:--spacing(9)] [&_[data-slot=app-logo-mark]]:rounded-xl [&_[data-slot=app-logo-mark]_svg]:size-5",
        lg: "gap-3 text-4xl [--mark:--spacing(12)] [&_[data-slot=app-logo-mark]]:rounded-2xl [&_[data-slot=app-logo-mark]_svg]:size-7",
      },
    },
    defaultVariants: { size: "default" },
  }
)

type AppLogoProps = React.ComponentProps<"span"> &
  VariantProps<typeof appLogoVariants> & {
    /** Wordmark, e.g. "Pinea". The accent period is added for you. */
    name: string
    /** Any icon; it sits on the accent mark. */
    icon: React.ReactNode
    /** Show only the mark; `name` becomes its accessible label. */
    markOnly?: boolean
  }

function AppLogo({ name, icon, size, markOnly = false, className, ...props }: AppLogoProps) {
  return (
    <span
      data-slot="app-logo"
      role={markOnly ? "img" : undefined}
      aria-label={markOnly ? name : undefined}
      className={cn(appLogoVariants({ size }), className)}
      {...props}
    >
      <span
        data-slot="app-logo-mark"
        aria-hidden
        className="grid size-(--mark) shrink-0 place-items-center bg-primary text-primary-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--primary-soft)_70%,transparent),0_0_24px_-8px_var(--primary)]"
      >
        {icon}
      </span>
      {markOnly ? null : (
        <span className="leading-none">
          {name}
          <span aria-hidden className="text-primary">
            .
          </span>
        </span>
      )}
    </span>
  )
}

export { AppLogo, appLogoVariants, type AppLogoProps }
