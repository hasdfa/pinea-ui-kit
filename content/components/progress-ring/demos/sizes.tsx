import { ProgressRing } from "@/components/ui/progress-ring"

export default function ProgressRingSizes() {
  return (
    <div className="flex items-center gap-6">
      <ProgressRing size="sm" value={62} aria-label="Plot 3 planted" />
      <ProgressRing size="md" value={78} caption="planted" aria-label="Plot 2 planted" />
      <ProgressRing size="lg" value={91} caption="planted" aria-label="Plot 1 planted" />
    </div>
  )
}
