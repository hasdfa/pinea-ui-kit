import * as React from "react"
import { SearchIcon } from "lucide-react"

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"

type SearchPillProps = React.ComponentProps<"input"> & {
  /** Shortcut hint on the right, e.g. "⌘K". */
  kbd?: React.ReactNode
  icon?: React.ReactNode
  /** Classes for the pill wrapper; `className` styles the input. */
  wrapperClassName?: string
}

function SearchPill({
  kbd,
  icon,
  wrapperClassName,
  className,
  placeholder = "Search…",
  "aria-label": ariaLabel,
  ...props
}: SearchPillProps) {
  return (
    <InputGroup
      data-slot="search-pill"
      className={cn(
        "h-11 rounded-full border-glass-border bg-surface-1/80 backdrop-blur-xl dark:bg-surface-1/80 has-[[data-slot=input-group-control]:focus-visible]:border-primary/50 has-[[data-slot=input-group-control]:focus-visible]:ring-primary/20",
        wrapperClassName
      )}
    >
      <InputGroupAddon className="pl-4 text-muted-foreground [&>svg:not([class*='size-'])]:size-[1.125rem]">
        {icon ?? <SearchIcon aria-hidden />}
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        className={cn(
          "h-full pl-2 text-[0.9375rem] placeholder:text-muted-foreground md:text-[0.9375rem] [&::-webkit-search-cancel-button]:appearance-none",
          className
        )}
        {...props}
      />
      {kbd ? (
        <InputGroupAddon align="inline-end" className="pr-3 [&>kbd]:rounded-full">
          <Kbd className="h-6 bg-surface-3 px-2">{kbd}</Kbd>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  )
}

export { SearchPill, type SearchPillProps }
