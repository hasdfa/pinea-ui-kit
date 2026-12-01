import * as React from "react"
import { BellIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type NotificationButtonProps = React.ComponentProps<typeof Button> & {
  /** Unread count; read out in the accessible name and shows the dot when > 0. */
  count?: number
  /** Force the dot on or off regardless of `count`. */
  dot?: boolean
  label?: string
}

function NotificationButton({
  count = 0,
  dot,
  label = "Notifications",
  className,
  children,
  ...props
}: NotificationButtonProps) {
  const showDot = dot ?? count > 0
  return (
    <Button
      data-slot="notification-button"
      variant="secondary"
      size="icon-lg"
      aria-label={count > 0 ? `${label}, ${count} unread` : label}
      className={cn(
        "relative size-11 rounded-full border border-glass-border bg-surface-1/80 text-foreground backdrop-blur-xl hover:bg-surface-2 [&_svg:not([class*='size-'])]:size-[1.125rem]",
        className
      )}
      {...props}
    >
      {children ?? <BellIcon aria-hidden />}
      {showDot ? (
        <span
          aria-hidden
          className="absolute top-2.5 right-2.5 size-2 rounded-full bg-primary ring-2 ring-surface-1"
        />
      ) : null}
    </Button>
  )
}

export { NotificationButton, type NotificationButtonProps }
