import { ProgressRing } from "@/components/ui/progress-ring"
import { StatTile, StatTileBadge } from "@/components/ui/stat-tile"

export default function ProgressRingStatTile() {
  return (
    <div className="flex w-full max-w-md gap-3">
      <StatTile variant="glass" className="items-center">
        <StatTileBadge>+4% fresher</StatTileBadge>
        <ProgressRing value={94} caption="fresh" aria-label="Freshness at pickup" />
      </StatTile>
      <StatTile variant="glass" className="flex-1 justify-center">
        <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Cut</p>
        <p className="text-2xl font-light tracking-tight">Cut on pickup day</p>
        <p className="text-sm text-muted-foreground">Fresh cut · netted</p>
      </StatTile>
    </div>
  )
}
