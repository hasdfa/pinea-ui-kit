import { LollipopChart } from "@/components/ui/lollipop-chart"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export default function LollipopChartDefault() {
  return (
    <div className="w-full max-w-xs rounded-2xl border border-border bg-surface-2 pt-4">
      <LollipopChart
        data={[2, 3, 3, 2, 4, 3, 3]}
        labels={days}
        max={4.6}
        maxLine={4}
        highlightIndex={4}
        label="Crews in the field"
        className="h-28 pb-4"
      />
    </div>
  )
}
