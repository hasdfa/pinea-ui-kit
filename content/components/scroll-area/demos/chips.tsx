import { Badge } from "@/components/ui/badge"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

const chips = ["All stands", "Ready", "Growing", "Harvested", "Nordmann fir", "Norway spruce", "Blue spruce", "Scots pine"]

export default function ScrollAreaChips() {
  return (
    <ScrollArea className="w-80">
      <div className="flex w-max gap-2 pb-3">
        {chips.map((c, i) => (
          <Badge key={c} variant={i === 0 ? "default" : "secondary"} className="h-8 px-3 text-sm">
            {c}
          </Badge>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
