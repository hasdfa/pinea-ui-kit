import { MapCanvas } from "@/components/ui/aerial-map"
import { LayerToggle, LayerToggleItem } from "@/components/ui/layer-toggle"

export default function LayerToggleVertical() {
  return (
    <MapCanvas variant="snow" seed={12} className="h-80 w-full">
      <LayerToggle aria-label="Map layer" defaultValue="height" className="absolute top-1/2 right-6 -translate-y-1/2 items-end">
        <LayerToggleItem value="height">Height</LayerToggleItem>
        <LayerToggleItem value="density">Density</LayerToggleItem>
        <LayerToggleItem value="orders">Orders</LayerToggleItem>
        <LayerToggleItem value="frost">Frost</LayerToggleItem>
      </LayerToggle>
    </MapCanvas>
  )
}
