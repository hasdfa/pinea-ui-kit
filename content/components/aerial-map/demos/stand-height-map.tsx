"use client"

import * as React from "react"
import { TreePineIcon } from "lucide-react"

import { AerialMap, MapCanvas, MapZone } from "@/components/ui/aerial-map"
import { Button } from "@/components/ui/button"
import {
  DetailCard,
  DetailCardFooter,
  DetailCardMedia,
  DetailCardMenu,
  DetailCardMeta,
  DetailCardMetric,
  DetailCardStats,
  DetailCardTitle,
} from "@/components/ui/detail-card"
import { LayerToggle, LayerToggleItem } from "@/components/ui/layer-toggle"
import { MapPin } from "@/components/ui/map-pin"

const stands = [
  { id: "02", status: "Growing", x: 14, y: 40, muted: true },
  { id: "04", status: "Growing", x: 34, y: 18 },
  { id: "05", status: "Growing", x: 54, y: 34, muted: true },
  { id: "06", status: "Growing", x: 52, y: 80 },
  { id: "07", status: "Ready", x: 33, y: 64 },
]

export default function StandHeightMap() {
  const [selected, setSelected] = React.useState("07")
  const [layer, setLayer] = React.useState("height")

  return (
    <MapCanvas variant="snow" seed={7} className="h-[560px] w-full" aria-label="Stand height map">
      <MapZone
        label="Stand 07 boundary"
        active
        points={[
          [22, 60], [30, 50], [40, 52], [46, 70], [40, 88], [24, 86], [18, 72],
        ]}
      />
      {stands.map((s) => (
        <MapPin
          key={s.id}
          x={s.x}
          y={s.y}
          name={`Stand ${s.id}`}
          status={s.status}
          icon={s.id === selected ? <TreePineIcon /> : undefined}
          state={s.id === selected ? "selected" : s.muted ? "muted" : "default"}
          onClick={() => setSelected(s.id)}
        />
      ))}
      <LayerToggle
        aria-label="Map layer"
        value={layer}
        onValueChange={setLayer}
        className="absolute top-6 left-6 md:top-28 md:right-[19.5rem] md:left-auto md:items-end"
      >
        <LayerToggleItem value="height">Height</LayerToggleItem>
        <LayerToggleItem value="density">Density</LayerToggleItem>
        <LayerToggleItem value="orders">Orders</LayerToggleItem>
        <LayerToggleItem value="frost">Frost</LayerToggleItem>
      </LayerToggle>
      <DetailCard className="absolute top-4 right-4 hidden w-72 md:flex">
        <DetailCardMedia
          badge={<><TreePineIcon aria-hidden />Ready to cut</>}
          menu={<DetailCardMenu aria-label="Stand 07 actions" />}
        >
          <AerialMap variant="snow" seed={21} className="scale-150" />
        </DetailCardMedia>
        <DetailCardTitle>Stand {selected} · Nordmann fir</DetailCardTitle>
        <DetailCardMeta>6 ha · 1,240 trees · Planted 2018</DetailCardMeta>
        <DetailCardMetric value="7.2 ft average" trend="at cut height" />
        <DetailCardStats>
          <span>Grade A 84%</span>
          <span>Frost −6°C</span>
          <span>1,240 to cut</span>
        </DetailCardStats>
        <DetailCardFooter>
          <Button>
            <TreePineIcon data-icon="inline-start" />
            Start harvest
          </Button>
        </DetailCardFooter>
      </DetailCard>
    </MapCanvas>
  )
}
