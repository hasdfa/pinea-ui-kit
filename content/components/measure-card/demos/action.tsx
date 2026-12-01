"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { MeasureCard } from "@/components/ui/measure-card"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function MeasureCardAction() {
  const [locked, setLocked] = React.useState(true)

  return (
    <div className="w-full max-w-sm rounded-3xl p-4" style={aerial}>
      <MeasureCard label="Cut">
        <p className="text-2xl leading-tight font-light tracking-tight">
          Cut <span className="font-semibold">on pickup day</span>
        </p>
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">Fresh cut · netted</p>
          <Button className="h-10 rounded-full px-5 text-[15px] font-semibold" onClick={() => setLocked((l) => !l)}>
            {locked ? (
              <>
                Locked <CheckIcon />
              </>
            ) : (
              "Lock slot"
            )}
          </Button>
        </div>
      </MeasureCard>
    </div>
  )
}
