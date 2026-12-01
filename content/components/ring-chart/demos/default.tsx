import { RingChart, RingChartLegend } from "@/components/ui/ring-chart"

const species = [
  { name: "Nordmann fir", value: 48 },
  { name: "Noble fir", value: 32 },
  { name: "Blue spruce", value: 20 },
]

export default function RingChartDefault() {
  return (
    <div className="flex items-center gap-8">
      <RingChart data={species} value="840" label="Hectares" />
      <RingChartLegend data={species} />
    </div>
  )
}
