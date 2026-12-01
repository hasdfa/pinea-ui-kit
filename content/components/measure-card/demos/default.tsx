import { SnowflakeIcon } from "lucide-react"

import { GlassIconButton } from "@/components/ui/glass"
import { MeasureCard } from "@/components/ui/measure-card"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function MeasureCardDefault() {
  return (
    <div className="w-full max-w-xs rounded-3xl p-4" style={aerial}>
      <MeasureCard
        label="Height"
        value="7.2"
        unit="ft"
        progress={90}
        caption="Fits ceilings up to 8 ft"
        action={
          <GlassIconButton size="sm" aria-label="Frost forecast">
            <SnowflakeIcon />
          </GlassIconButton>
        }
      />
    </div>
  )
}
