"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const toInitials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

type UserChipProps = useRender.ComponentProps<"div"> & {
  name: string
  role?: React.ReactNode
  /** Defaults to the first letters of `name`. */
  initials?: string
  src?: string
}

/** Avatar + name + role pill. Pass `render={<button />}` to make it a menu trigger. */
function UserChip({ name, role, initials, src, render, className, ref, ...props }: UserChipProps) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: mergeProps<"div">(
      {
        className: cn(
          "inline-flex h-11 max-w-full items-center gap-2.5 rounded-full border border-glass-border bg-surface-1/80 py-1.5 pr-4 pl-1.5 text-left backdrop-blur-xl outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 [a&]:hover:bg-surface-2 [button&]:hover:bg-surface-2",
          className
        ),
        children: (
          <>
            <Avatar className="size-8 after:border-transparent">
              {src ? <AvatarImage src={src} alt="" /> : null}
              <AvatarFallback className="bg-linear-to-br from-primary-soft to-primary text-xs font-semibold text-primary-foreground">
                {initials ?? toInitials(name)}
              </AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-medium text-foreground">{name}</span>
              {role ? <span className="truncate text-xs text-muted-foreground">{role}</span> : null}
            </span>
          </>
        ),
      },
      props
    ),
  })
}

export { UserChip, type UserChipProps }
