import { ArrowUpRightIcon, GaugeIcon, TreePineIcon, UsersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Panel, PanelActions, PanelHeader, PanelTitle } from "@/components/ui/panel"
import {
  StatTile,
  StatTileBadge,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"

export default function StatTileGrid() {
  return (
    <Panel variant="raised" className="w-full max-w-xl">
      <PanelHeader>
        <PanelTitle>Season Overview</PanelTitle>
        <PanelActions>
          <Button size="icon" variant="secondary" aria-label="Open season overview">
            <ArrowUpRightIcon />
          </Button>
        </PanelActions>
      </PanelHeader>
      <div className="grid grid-cols-2 gap-3">
        <StatTile>
          <StatTileHeader label="Trees shipped" icon={<TreePineIcon />} />
          <StatTileValue value="12.8" unit="k">
            <StatTileBadge>On track</StatTileBadge>
          </StatTileValue>
        </StatTile>
        <StatTile>
          <StatTileHeader label="Crews in the field" icon={<UsersIcon />} />
          <StatTileValue value="3">
            <StatTileBadge>+1 sent</StatTileBadge>
          </StatTileValue>
        </StatTile>
        <StatTile>
          <StatTileHeader label="Cut today" icon={<TreePineIcon />} />
          <StatTileValue value="1,860" unit="trees">
            <StatTileBadge>Rising</StatTileBadge>
          </StatTileValue>
        </StatTile>
        <StatTile>
          <StatTileHeader label="Grade A rate" icon={<GaugeIcon />} />
          <StatTileValue value="91" unit="%" />
        </StatTile>
      </div>
    </Panel>
  )
}
