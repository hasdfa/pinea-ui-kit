"use client"

import { useState } from "react"

import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export default function SliderDefault() {
  const [value, setValue] = useState(65)
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <Label htmlFor="density">Planting density</Label>
        <span className="text-2xl font-light tabular-nums">
          {value}
          <span className="ml-1 text-sm text-muted-foreground">%</span>
        </span>
      </div>
      <Slider
        id="density"
        value={[value]}
        onValueChange={(v) => setValue(Array.isArray(v) ? v[0] : v)}
        min={0}
        max={100}
      />
    </div>
  )
}
