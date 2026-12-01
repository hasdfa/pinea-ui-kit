import { TreePineIcon } from "lucide-react"

import {
  StatTile,
  StatTileBadge,
  StatTileChart,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"

export default function StatTileDefault() {
  return (
    <StatTile className="w-72">
      <StatTileHeader label="Trees shipped" icon={<TreePineIcon />} />
      <StatTileValue value="12.8" unit="k">
        <StatTileBadge>On track</StatTileBadge>
      </StatTileValue>
      <StatTileChart>
        <svg viewBox="0 0 300 80" className="h-20 w-full" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="st-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--chart-1)" stopOpacity="0.45" />
              <stop offset="1" stopColor="var(--chart-1)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 76 C60 70 110 52 170 40 S260 22 300 18 V80 H0Z" fill="url(#st-fill)" />
          <path d="M0 76 C60 70 110 52 170 40 S260 22 300 18" fill="none" stroke="var(--chart-1)" strokeWidth="2" />
        </svg>
      </StatTileChart>
    </StatTile>
  )
}
