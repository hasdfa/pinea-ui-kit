import { Panel } from "@/components/ui/panel"
import { ScoreBars } from "@/components/ui/score-bars"

const fairways = [
  { label: "Turf", value: 91 },
  { label: "Moisture", value: 84 },
  { label: "Firmness", value: 97 },
  { label: "Divots", value: 78 },
]

export default function ScoreBarsPanel() {
  return (
    <div className="w-full max-w-md rounded-[2rem] bg-linear-to-br from-primary-deep/50 via-surface-2 to-background p-4">
      <Panel variant="glass" size="sm">
        <ScoreBars items={fairways} label="Hole 7 condition" summary="Best: firmness" />
      </Panel>
    </div>
  )
}
