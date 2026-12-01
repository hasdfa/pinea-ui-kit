"use client"

import * as React from "react"
import { TriangleAlertIcon } from "lucide-react"

import { MapCanvas, MapZone } from "@/components/ui/aerial-map"
import { MapPin } from "@/components/ui/map-pin"

const plots = [
  { id: "05", status: "Healthy", x: 70, y: 18, zone: [[60, 8], [86, 6], [90, 34], [62, 32]] },
  { id: "07", status: "Stressed", x: 22, y: 52, zone: [[6, 42], [32, 38], [44, 72], [8, 80]] },
  { id: "09", status: "Planted", x: 62, y: 66, zone: [[52, 52], [80, 50], [84, 84], [50, 86]] },
] as const

export default function MapPinSelectable() {
  const [selected, setSelected] = React.useState("07")
  return (
    <MapCanvas variant="forest" seed={5} className="h-96 w-full" aria-label="Plot health map">
      {plots.map((p) => (
        <MapZone key={`z${p.id}`} points={p.zone.map(([x, y]) => [x, y] as [number, number])} active={p.id === selected} />
      ))}
      {plots.map((p) => (
        <MapPin
          key={p.id}
          x={p.x}
          y={p.y}
          name={`Plot ${p.id}`}
          status={p.status}
          state={p.id === selected ? "selected" : "default"}
          icon={p.id === selected && p.status === "Stressed" ? <TriangleAlertIcon /> : undefined}
          onClick={() => setSelected(p.id)}
        />
      ))}
    </MapCanvas>
  )
}
