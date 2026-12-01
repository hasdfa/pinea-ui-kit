"use client"

import { SparklesIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { glassToast } from "@/components/ui/glass-toast"

export default function GlassToastTrigger() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        className="h-10 rounded-full px-5"
        onClick={() => glassToast("Slot locked · Sat 20 Dec", { position: "top-center" })}
      >
        Lock slot
      </Button>
      <Button
        variant="secondary"
        className="h-10 rounded-full px-5"
        onClick={() =>
          glassToast("Best match · Shape 96%", { icon: <SparklesIcon />, position: "top-center" })
        }
      >
        Find best match
      </Button>
    </div>
  )
}
