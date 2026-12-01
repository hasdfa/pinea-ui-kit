import { GaugeIcon } from "lucide-react"

import { Gauge } from "@/components/ui/gauge"
import { StatTile, StatTileHeader } from "@/components/ui/stat-tile"

export default function GaugeStatTile() {
  return (
    <StatTile className="w-72">
      <StatTileHeader label="Grade A rate" icon={<GaugeIcon />} />
      <Gauge
        value={91}
        caption="All stands"
        aria-label="Grade A rate, all stands"
        className="mx-auto mt-2"
      />
    </StatTile>
  )
}
