"use client"

import * as React from "react"
import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import { CalendarIcon, ChartNoAxesColumnIcon, CheckIcon, TreePineIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Glass } from "@/components/ui/glass"
import { GlassSheet, GlassSheetContent, GlassSheetToggle } from "@/components/ui/glass-sheet"
import {
  GlassTabs,
  GlassTabsContent,
  GlassTabsList,
  GlassTabsTrigger,
} from "@/components/ui/glass-tabs"
import { cn } from "@/lib/utils"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

const sorts = ["Height", "Shape", "Full", "Fresh"]

export default function GlassSheetDocked() {
  const [reserved, setReserved] = React.useState(false)
  const sortLabelId = React.useId()

  return (
    <div className="flex h-96 w-full max-w-md flex-col justify-end overflow-hidden rounded-t-[44px] px-2 pt-2" style={aerial}>
      <GlassSheet edge="bottom" grabber>
        <GlassTabs defaultValue="match">
          <GlassTabsList aria-label="Tree details" action={<GlassSheetToggle aria-label="Collapse details" />}>
            <GlassTabsTrigger value="tree">
              <TreePineIcon />
              Tree
            </GlassTabsTrigger>
            <GlassTabsTrigger value="pickup">
              <CalendarIcon />
              Pickup
            </GlassTabsTrigger>
            <GlassTabsTrigger value="match">
              <ChartNoAxesColumnIcon />
              Match
            </GlassTabsTrigger>
          </GlassTabsList>
          <GlassSheetContent>
            <GlassTabsContent value="match" className="grid grid-cols-[1fr_auto] gap-2 pb-2">
              <Glass intensity="subtle" className="flex flex-col gap-4 p-4">
                <p id={sortLabelId} className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  Sort by
                </p>
                <ToggleGroup
                  aria-labelledby={sortLabelId}
                  defaultValue={["Shape"]}
                  className="flex flex-wrap gap-1"
                >
                  {sorts.map((s) => (
                    <Toggle
                      key={s}
                      value={s}
                      className="h-9 rounded-full bg-glass/60 px-3 text-sm font-medium text-foreground outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 data-pressed:bg-primary data-pressed:text-primary-foreground"
                    >
                      {s}
                    </Toggle>
                  ))}
                </ToggleGroup>
              </Glass>
              <Glass intensity="subtle" className="flex flex-col justify-between gap-4 p-4">
                <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">Order</p>
                <Button
                  onClick={() => setReserved((r) => !r)}
                  className={cn(
                    "h-11 rounded-full px-5 text-[15px] font-semibold",
                    reserved
                      ? "bg-primary text-primary-foreground hover:bg-primary/85"
                      : "bg-foreground text-background hover:bg-foreground/85"
                  )}
                >
                  {reserved ? (
                    <>
                      Reserved <CheckIcon />
                    </>
                  ) : (
                    "Reserve tree"
                  )}
                </Button>
              </Glass>
            </GlassTabsContent>
            <GlassTabsContent value="tree" className="px-2 pb-2">
              <p className="text-lg font-semibold tracking-tight">Nordmann fir · No. 0712</p>
              <p className="text-sm text-muted-foreground">7.2 ft · Full shape · 8 yrs</p>
            </GlassTabsContent>
            <GlassTabsContent value="pickup" className="px-2 pb-2">
              <p className="text-lg font-semibold tracking-tight">Pickup · Sat 20 Dec</p>
              <p className="text-sm text-muted-foreground">Gate B · 10:00 to 12:00 · netted</p>
            </GlassTabsContent>
          </GlassSheetContent>
        </GlassTabs>
      </GlassSheet>
    </div>
  )
}
