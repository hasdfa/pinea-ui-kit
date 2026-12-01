import { LeafIcon } from "lucide-react"

import {
  StatTile,
  StatTileBadge,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"

const variants = ["default", "flat", "glass"] as const

export default function StatTileVariants() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {variants.map((v) => (
        <StatTile key={v} variant={v}>
          <StatTileHeader label={v} icon={<LeafIcon />} />
          <StatTileValue value="12.8" unit="kt">
            <StatTileBadge>On track</StatTileBadge>
          </StatTileValue>
        </StatTile>
      ))}
    </div>
  )
}
