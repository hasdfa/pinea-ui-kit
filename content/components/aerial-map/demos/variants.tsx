import { MapCanvas, type AerialMapVariant } from "@/components/ui/aerial-map"

const variants: { variant: AerialMapVariant; label: string }[] = [
  { variant: "snow", label: "snow · tree farm" },
  { variant: "turf", label: "turf · golf course" },
  { variant: "forest", label: "forest · reforestation" },
  { variant: "hearth", label: "hearth · home" },
]

export default function AerialMapVariants() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-2">
      {variants.map(({ variant, label }) => (
        <MapCanvas key={variant} variant={variant} seed={4} className="aspect-[16/10] rounded-2xl">
          <span className="absolute bottom-3 left-3 rounded-full border border-glass-border bg-surface-1/85 px-3 py-1 text-xs font-medium backdrop-blur-xl">
            {label}
          </span>
        </MapCanvas>
      ))}
    </div>
  )
}
