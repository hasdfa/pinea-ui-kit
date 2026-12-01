import { BarChart } from "@/components/ui/bar-chart"

const rounds = [
  { label: "Mon", value: 142 },
  { label: "Tue", value: 168 },
  { label: "Wed", value: 155 },
  { label: "Thu", value: 190 },
  { label: "Fri", value: 236 },
  { label: "Sat", value: 288 },
  { label: "Sun", value: 264 },
]

export default function BarChartInteractive() {
  return (
    <BarChart
      data={rounds}
      max={300}
      yTicks={[0, 100, 200, 300]}
      highlightIndex={5}
      interactive
      unit="rounds"
      label="Rounds played per day"
      className="max-w-md"
    />
  )
}
