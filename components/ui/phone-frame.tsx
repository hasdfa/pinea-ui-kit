import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { BatteryFullIcon, SignalIcon, WifiIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const phoneFrameVariants = cva(
  "relative aspect-[9/19.5] shrink-0 rounded-[56px] bg-surface-1 p-2.5 shadow-[0_0_0_1px_var(--border),inset_0_0_0_1.5px_var(--glass-border),0_40px_80px_-32px_rgb(0_0_0/0.7)]",
  {
    variants: {
      size: {
        sm: "w-[300px]",
        md: "w-[360px]",
        lg: "w-[400px]",
      },
    },
    defaultVariants: { size: "md" },
  }
)

/**
 * Decorative iPhone-like frame. The screen is full-bleed under the status bar,
 * so pad your content ~56px from the top.
 */
function PhoneFrame({
  className,
  size,
  time = "9:41",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof phoneFrameVariants> & { time?: string }) {
  return (
    <div data-slot="phone-frame" className={cn(phoneFrameVariants({ size }), className)} {...props}>
      <div
        data-slot="phone-frame-screen"
        className="relative isolate size-full overflow-hidden rounded-[46px] bg-background text-foreground"
      >
        {children}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-50 flex h-13 items-center justify-between px-8 pt-1 text-[15px] font-semibold"
        >
          <span className="tabular-nums">{time}</span>
          {/* The dynamic island is hardware, so it stays black in every palette. */}
          <span className="absolute top-2.5 left-1/2 h-8 w-[34%] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1.5 [&_svg]:size-4">
            <SignalIcon strokeWidth={2.5} />
            <WifiIcon strokeWidth={2.5} />
            <BatteryFullIcon className="!size-5" />
          </span>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-2 left-1/2 z-50 h-1.25 w-[36%] -translate-x-1/2 rounded-full bg-foreground/80"
        />
      </div>
    </div>
  )
}

export { PhoneFrame, phoneFrameVariants }
