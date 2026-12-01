"use client"

import { useState } from "react"

import { Slider } from "@/components/ui/slider"

export default function SliderRange() {
  const [range, setRange] = useState([150, 220])
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium">Tree height</span>
        <span className="text-2xl font-light tabular-nums">
          {range[0]}–{range[1]}
          <span className="ml-1 text-sm text-muted-foreground">cm</span>
        </span>
      </div>
      <Slider
        aria-label="Tree height"
        value={range}
        onValueChange={(v) => setRange(Array.isArray(v) ? v : [v])}
        min={80}
        max={300}
        step={5}
      />
    </div>
  )
}
