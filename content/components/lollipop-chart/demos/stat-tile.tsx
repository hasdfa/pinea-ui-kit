import { UsersIcon } from "lucide-react"

import { LollipopChart } from "@/components/ui/lollipop-chart"
import {
  StatTile,
  StatTileBadge,
  StatTileChart,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"

export default function LollipopChartStatTile() {
  return (
    <StatTile className="w-72">
      <StatTileHeader label="Crews in the field" icon={<UsersIcon />} />
      <StatTileValue value="3">
        <StatTileBadge>+1 sent</StatTileBadge>
      </StatTileValue>
      <StatTileChart>
        <LollipopChart
          data={[2, 3, 3, 2, 4, 3, 3]}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          max={4.6}
          maxLine={4}
          highlightIndex={4}
          label="Crews in the field this week"
          className="h-24"
        />
      </StatTileChart>
    </StatTile>
  )
}
