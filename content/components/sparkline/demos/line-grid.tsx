import { Sparkline } from "@/components/ui/sparkline"

// Trees cut per hour across the shift; the peak is the active point.
const cutPerHour = [120, 132, 168, 175, 172, 166, 210, 228, 290, 262, 246, 240, 232, 248, 264]

export default function SparklineLineGrid() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-surface-2 p-4">
      <Sparkline
        data={cutPerHour}
        variant="line"
        grid
        activeIndex={8}
        label="Trees cut per hour"
        className="h-28"
      />
    </div>
  )
}
