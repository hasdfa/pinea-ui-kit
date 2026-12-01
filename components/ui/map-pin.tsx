"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva } from "class-variance-authority"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type MapPinState = "default" | "selected" | "done" | "muted"

const pillVariants = cva(
  "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium whitespace-nowrap shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      state: {
        default: "border-glass-border bg-surface-1/85 text-foreground backdrop-blur-xl",
        muted: "border-glass-border bg-surface-1/70 text-foreground backdrop-blur-xl",
        selected: "border-transparent bg-primary text-primary-foreground shadow-[0_0_24px_-6px_var(--primary)]",
        done: "border-transparent bg-foreground text-background [&_svg]:text-primary-deep",
      },
    },
    defaultVariants: { state: "default" },
  }
)

const dotVariants = cva("relative size-3 rounded-full ring-2", {
  variants: {
    state: {
      default: "bg-foreground ring-background/40",
      muted: "bg-foreground ring-background/40",
      selected: "bg-primary ring-background",
      done: "bg-foreground ring-background",
    },
  },
  defaultVariants: { state: "default" },
})

function defaultIcon(state: MapPinState) {
  if (state === "done") return <CheckIcon />
  if (state === "selected") return null
  return <span aria-hidden className="size-1.5 rounded-full bg-primary" />
}

type MapPinProps =useRender.ComponentProps<"button"> & {
  name: React.ReactNode
  status?: React.ReactNode
  state?: MapPinState
  /** Leading icon; done pins default to a check. */
  icon?: React.ReactNode
  /** Percent from the left of the MapCanvas. Omit both to render inline. */
  x?: number
  /** Percent from the top of the MapCanvas; the dot sits on this point. */
  y?: number
}

function MapPin({
  name,
  status,
  state = "default",
  icon,
  x,
  y,
  render,
  className,
  style,
  ref,
  ...props
}: MapPinProps) {
  const positioned = x !== undefined && y !== undefined
  const interactive = render !== undefined || props.onClick !== undefined
  const leading = icon ?? defaultIcon(state)

  const pill = useRender({
    defaultTagName: interactive ? "button" : "span",
    render,
    ref,
    props: mergeProps<"button">(
      {
        className: pillVariants({ state }),
        type: interactive && !render ? "button" : undefined,
        "aria-pressed": interactive && !render ? state === "selected" : undefined,
        children: (
          <>
            {leading}
            <span>{name}</span>
            {status ? (
              <span
                className={cn(
                  "font-normal",
                  state === "selected" || state === "done" ? "opacity-70" : "text-muted-foreground"
                )}
              >
                <span aria-hidden>· </span>
                {status}
              </span>
            ) : null}
          </>
        ),
      },
      props
    ),
  })

  return (
    <div
      data-slot="map-pin"
      data-state={state}
      style={positioned ? { left: `${x}%`, top: `${y}%`, ...style } : style}
      className={cn(
        "flex w-max flex-col items-center",
        positioned && "absolute -translate-x-1/2 -translate-y-[calc(100%-0.375rem)]",
        state === "selected" && "z-10",
        state === "muted" && "opacity-45",
        className
      )}
    >
      {pill}
      <span
        aria-hidden
        className={cn("h-5 w-px", state === "selected" ? "bg-primary" : "bg-foreground/60")}
      />
      <span aria-hidden className={dotVariants({ state })}>
        {state === "selected" ? (
          <span className="absolute -inset-3.5 rounded-full border border-primary/50 bg-primary/10" />
        ) : null}
      </span>
    </div>
  )
}

export { MapPin, type MapPinProps, type MapPinState }
