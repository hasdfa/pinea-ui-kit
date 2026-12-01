"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const tones = {
  accent: "from-primary-soft to-primary text-primary-foreground",
  neutral: "from-chart-3 to-chart-4 text-background",
  light: "from-foreground to-muted-foreground text-background",
} as const

type MessageTone = keyof typeof tones
const toneOrder: MessageTone[] = ["accent", "neutral", "light"]

const toInitials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

// Stable tone per sender so the same person keeps the same fill.
const toneFor = (seed: string) =>
  toneOrder[[...seed].reduce((n, c) => n + c.charCodeAt(0), 0) % toneOrder.length]

function MessageList({
  title,
  action,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  /** Right side of the header, e.g. a "View all" link. */
  action?: React.ReactNode
}) {
  return (
    <section
      data-slot="message-list"
      className={cn(
        "flex flex-col gap-3 rounded-3xl border border-border bg-surface-2 p-5 text-card-foreground",
        className
      )}
      {...props}
    >
      {title || action ? (
        <header className="flex items-center justify-between gap-4">
          {title ? (
            <h3 className="text-xl leading-tight font-normal tracking-tight">{title}</h3>
          ) : null}
          {action ? (
            <div className="text-sm text-muted-foreground *:hover:text-foreground">{action}</div>
          ) : null}
        </header>
      ) : null}
      <ul className="-mx-2 flex flex-col">{children}</ul>
    </section>
  )
}

type MessageListItemProps = useRender.ComponentProps<"div"> & {
  name: string
  preview: React.ReactNode
  time?: React.ReactNode
  /** Defaults to the first letters of `name`. */
  initials?: string
  src?: string
  tone?: MessageTone
  unread?: boolean
}

function MessageListItem({
  name,
  preview,
  time,
  initials,
  src,
  tone,
  unread = false,
  render,
  className,
  ref,
  ...props
}: MessageListItemProps) {
  const label = initials ?? toInitials(name)
  const element = useRender({
    defaultTagName: "div",
    render,
    ref,
    state: { unread },
    props: mergeProps<"div">(
      {
        className: cn(
          "flex items-center gap-3.5 rounded-2xl p-2 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 [a&]:hover:bg-foreground/5 [button&]:w-full [button&]:hover:bg-foreground/5",
          className
        ),
        children: (
          <>
            <Avatar className="size-11 after:border-transparent">
              {src ? <AvatarImage src={src} alt="" /> : null}
              <AvatarFallback
                className={cn("bg-linear-to-br text-sm font-semibold", tones[tone ?? toneFor(label)])}
              >
                {label}
              </AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex items-baseline justify-between gap-3">
                <span className={cn("truncate text-[0.9375rem]", unread && "font-medium")}>
                  {name}
                  {unread ? <span className="sr-only">, unread</span> : null}
                </span>
                {time ? (
                  <span
                    className={cn(
                      "flex shrink-0 items-center gap-1.5 text-xs tabular-nums",
                      unread ? "text-primary-deep dark:text-primary" : "text-muted-foreground"
                    )}
                  >
                    {unread ? <span aria-hidden className="size-1.5 rounded-full bg-primary" /> : null}
                    {time}
                  </span>
                ) : null}
              </span>
              <span
                className={cn(
                  "truncate text-sm",
                  unread ? "text-foreground/85" : "text-muted-foreground"
                )}
              >
                {preview}
              </span>
            </span>
          </>
        ),
      },
      props
    ),
  })
  return <li className="list-none">{element}</li>
}

export { MessageList, MessageListItem, type MessageListItemProps, type MessageTone }
