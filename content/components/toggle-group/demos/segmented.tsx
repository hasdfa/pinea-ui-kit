import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupSegmented() {
  return (
    <ToggleGroup spacing={0} defaultValue={["month"]} aria-label="Harvest range">
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
      <ToggleGroupItem value="season">Season</ToggleGroupItem>
    </ToggleGroup>
  )
}
