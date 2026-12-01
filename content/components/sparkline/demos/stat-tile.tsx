import { TreePineIcon } from "lucide-react"

import { Sparkline } from "@/components/ui/sparkline"
import {
  StatTile,
  StatTileBadge,
  StatTileChart,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"

export default function SparklineStatTile() {
  return (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
      <StatTile>
        <StatTileHeader label="Trees shipped" icon={<TreePineIcon />} />
        <StatTileValue value="12.8" unit="k">
          <StatTileBadge>On track</StatTileBadge>
        </StatTileValue>
        <StatTileChart>
          <Sparkline
            data={[2.1, 2.6, 3.4, 4.1, 5.2, 6.1, 7.0, 7.6, 8.8, 9.5, 10.2, 11.0, 11.6, 12.1, 12.8]}
            label="Trees shipped, thousands"
            className="h-24"
          />
        </StatTileChart>
      </StatTile>
      <StatTile>
        <StatTileHeader label="Cut today" icon={<TreePineIcon />} />
        <StatTileValue value="1,860" unit="trees">
          <StatTileBadge>Rising</StatTileBadge>
        </StatTileValue>
        <StatTileChart className="mx-0 mb-0">
          <Sparkline
            data={[110, 128, 160, 172, 168, 170, 214, 232, 286, 258, 244, 238, 230, 246, 262]}
            variant="line"
            grid
            activeIndex={8}
            label="Trees cut per hour"
            className="h-24"
          />
        </StatTileChart>
      </StatTile>
    </div>
  )
}
