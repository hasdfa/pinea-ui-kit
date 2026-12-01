"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const heroCountVariants = cva(
  "leading-[0.8] font-extralight tracking-[-0.05em] tabular-nums",
  {
    variants: {
      size: {
        default: "text-7xl",
        lg: "text-8xl",
        sm: "text-5xl",
      },
    },
    defaultVariants: { size: "default" },
  }
)

// Fixed locale so the server and client render identical text.
function formatNumber(n: number, decimals: number) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/**
 * Giant thin number with an inline caption and a sub-line. Counts from `from`
 * to `value` on mount; the server and reduced-motion users get the final value.
 */
function HeroCount({
  className,
  value,
  from = 0,
  decimals = 0,
  duration = 900,
  caption,
  description,
  size,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof heroCountVariants> & {
    value: number
    from?: number
    decimals?: number
    /** Count-up duration in ms. */
    duration?: number
    caption?: React.ReactNode
    description?: React.ReactNode
  }) {
  const numberRef = React.useRef<HTMLSpanElement>(null)

  // Writes to the DOM directly so React's rendered text (the final value) never changes.
  React.useEffect(() => {
    const el = numberRef.current
    const final = formatNumber(value, decimals)
    if (!el || from === value) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      el.textContent = formatNumber(from + (value - from) * eased, decimals)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    el.textContent = formatNumber(from, decimals)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      el.textContent = final
    }
  }, [value, from, decimals, duration])

  return (
    <div data-slot="hero-count" className={cn("flex flex-col gap-3", className)} {...props}>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span ref={numberRef} className={heroCountVariants({ size })}>
          {formatNumber(value, decimals)}
        </span>
        {caption ? (
          <span className="text-xl font-light tracking-tight text-muted-foreground">
            {caption}
          </span>
        ) : null}
      </p>
      {description ? (
        <div
          data-slot="hero-count-description"
          className="flex items-center gap-2 text-sm text-foreground/80"
        >
          {description}
        </div>
      ) : null}
    </div>
  )
}

export { HeroCount, heroCountVariants }
