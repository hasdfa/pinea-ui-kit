import { DropletIcon, LeafIcon, SproutIcon } from "lucide-react"

import { LayerToggle, LayerToggleItem } from "@/components/ui/layer-toggle"

export default function LayerToggleHorizontal() {
  return (
    <LayerToggle aria-label="Map layer" orientation="horizontal" defaultValue="ndvi">
      <LayerToggleItem value="ndvi">
        <LeafIcon aria-hidden />
        NDVI
      </LayerToggleItem>
      <LayerToggleItem value="survival">
        <SproutIcon aria-hidden />
        Survival
      </LayerToggleItem>
      <LayerToggleItem value="soil">
        <DropletIcon aria-hidden />
        Soil
      </LayerToggleItem>
    </LayerToggle>
  )
}
