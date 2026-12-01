"use client"

import * as React from "react"
import { TriangleAlertIcon } from "lucide-react"

import { AerialMap, MapCanvas, MapRoute, MapZone } from "@/components/ui/aerial-map"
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

export default function FairwayScene() {
  const [layer, setLayer] = React.useState("moisture")

  return (
    <MapCanvas variant="turf" seed={3} className="h-[520px] w-full" aria-label="Course moisture map">
      <MapZone label="Hole 07 green, dry" active cx={30} cy={52} rx={22} ry={24} />
      <MapRoute from={[62, 26]} to={[34, 50]} bend={-0.2} active />
      <MapPin x={10} y={22} name="Hole 06" status="Fairway" state="muted" />
      <MapPin x={62} y={26} name="Hole 08" status="Tee" />
      <MapPin x={30} y={50} name="Hole 07" status="Dry" state="selected" icon={<TriangleAlertIcon />} />
      <MapPin x={48} y={86} name="Bunker 3" status="Raked" state="done" />
      <LayerToggle
        aria-label="Map layer"
        orientation="horizontal"
        value={layer}
        onValueChange={setLayer}
        className="absolute bottom-5 left-5"
      >
        <LayerToggleItem value="moisture">Moisture</LayerToggleItem>
        <LayerToggleItem value="stimp">Stimp</LayerToggleItem>
        <LayerToggleItem value="pins">Pins</LayerToggleItem>
      </LayerToggle>
      <DetailCard className="absolute top-4 right-4 hidden w-72 md:flex">
        <DetailCardMedia
          badge={<><TriangleAlertIcon aria-hidden />Dry spot</>}
          menu={<DetailCardMenu aria-label="Hole 07 actions" />}
        >
          <AerialMap variant="turf" seed={12} className="scale-[2.2]" />
        </DetailCardMedia>
        <DetailCardTitle>Hole 07 · Green</DetailCardTitle>
        <DetailCardMeta>Par 4 · 412 yd · Bentgrass</DetailCardMeta>
        <DetailCardMetric value="14% moisture" trend="6% since 9am" direction="down" />
        <DetailCardStats>
          <span>Stimp 11.2</span>
          <span>Firmness 0.71</span>
          <span>Pin C</span>
        </DetailCardStats>
        <DetailCardFooter done="Crew 2 · syringing now" />
      </DetailCard>
    </MapCanvas>
  )
}
