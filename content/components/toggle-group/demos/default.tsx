import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupDefault() {
  return (
    <ToggleGroup multiple defaultValue={["height", "frost"]} aria-label="Map layers">
      <ToggleGroupItem value="height">Height</ToggleGroupItem>
      <ToggleGroupItem value="density">Density</ToggleGroupItem>
      <ToggleGroupItem value="orders">Orders</ToggleGroupItem>
      <ToggleGroupItem value="frost">Frost</ToggleGroupItem>
    </ToggleGroup>
  )
}
