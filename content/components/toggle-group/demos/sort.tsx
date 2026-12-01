import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupSort() {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs text-muted-foreground">Sort trees by</span>
      <ToggleGroup size="sm" defaultValue={["height"]} aria-label="Sort trees by">
        <ToggleGroupItem value="height">Height</ToggleGroupItem>
        <ToggleGroupItem value="shape">Shape</ToggleGroupItem>
        <ToggleGroupItem value="full">Full</ToggleGroupItem>
        <ToggleGroupItem value="fresh">Fresh</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
