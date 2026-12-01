"use client"

import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

type LayerToggleProps = Omit<
  ToggleGroupPrimitive.Props,
  "value" | "defaultValue" | "onValueChange" | "multiple" | "className"
> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}

/** Single-select pill stack for map layers. One layer is always on. */
function LayerToggle({
  value,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  className,
  ...props
}: LayerToggleProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner

  // The stock ToggleGroup wrapper drops `orientation`, which arrow-key navigation needs.
  return (
    <ToggleGroupPrimitive
      data-slot="layer-toggle"
      orientation={orientation}
      value={current === undefined ? [] : [current]}
      onValueChange={(next) => {
        const v = next[0]
        if (v === undefined) return
        if (value === undefined) setInner(v)
        onValueChange?.(v)
      }}
      className={cn(
        "flex w-fit gap-2",
        orientation === "vertical" ? "flex-col items-start" : "flex-row flex-wrap items-center",
        className
      )}
      {...props}
    />
  )
}

function LayerToggleItem({ className, ...props }: React.ComponentProps<typeof ToggleGroupItem>) {
  return (
    <ToggleGroupItem
      data-slot="layer-toggle-item"
      className={cn(
        "h-9 rounded-full border border-glass-border bg-surface-1/85 px-4 text-sm font-medium text-foreground shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl hover:bg-surface-3 hover:text-foreground aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:shadow-[0_0_24px_-6px_var(--primary)] aria-pressed:hover:bg-primary",
        className
      )}
      {...props}
    />
  )
}

export { LayerToggle, LayerToggleItem, type LayerToggleProps }
