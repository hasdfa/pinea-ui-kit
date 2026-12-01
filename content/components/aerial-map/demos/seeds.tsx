import { MapCanvas, MapRoute, MapZone } from "@/components/ui/aerial-map"

export default function AerialMapSeeds() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {[11, 42, 97].map((seed) => (
        <MapCanvas key={seed} variant="forest" seed={seed} className="aspect-square rounded-2xl">
          <MapZone points={[[18, 20], [52, 14], [60, 46], [30, 58]]} />
          <MapRoute from={[38, 36]} to={[78, 80]} />
          <span className="absolute top-3 left-3 rounded-full border border-glass-border bg-surface-1/85 px-3 py-1 text-xs font-medium tabular-nums backdrop-blur-xl">
            seed {seed}
          </span>
        </MapCanvas>
      ))}
    </div>
  )
}
