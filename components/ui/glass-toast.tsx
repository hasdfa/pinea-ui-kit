import * as React from "react"
import { CheckIcon } from "lucide-react"
import { toast, type ExternalToast } from "sonner"

import { cn } from "@/lib/utils"
import { glassVariants } from "@/components/ui/glass"

/** Pill toast: accent check circle plus one short line. */
function GlassToast({
  className,
  icon,
  children,
  ...props
}: React.ComponentProps<"div"> & { icon?: React.ReactNode }) {
  return (
    <div
      data-slot="glass-toast"
      role="status"
      className={cn(
        glassVariants({ intensity: "strong" }),
        "inline-flex h-14 max-w-full items-center gap-3 rounded-full py-2 pr-6 pl-2 text-[15px] font-medium",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground [&_svg]:size-5"
      >
        {icon ?? <CheckIcon strokeWidth={2.5} />}
      </span>
      <span className="min-w-0 truncate">{children}</span>
    </div>
  )
}

/** Shows a GlassToast through sonner. Needs a mounted <Toaster />. */
function glassToast(
  message: React.ReactNode,
  { icon, className, ...opts }: ExternalToast & { icon?: React.ReactNode } = {}
) {
  return toast.custom(
    // sonner's region is already an aria-live list, so drop the inner status role.
    () => (
      <GlassToast role={undefined} icon={icon} className={className}>
        {message}
      </GlassToast>
    ),
    opts
  )
}

export { GlassToast, glassToast }
