import { BarChart } from "@/components/ui/bar-chart"

const orders = [
  { label: "Oct", value: 1300 },
  { label: "Nov", value: 3300 },
  { label: "Dec", value: 4200 },
  { label: "Jan", value: 300 },
  { label: "Feb", value: 120 },
  { label: "Mar", value: 120 },
  { label: "Apr", value: 200 },
  { label: "May", value: 300 },
  { label: "Jun", value: 450 },
  { label: "Jul", value: 650 },
  { label: "Aug", value: 820 },
  { label: "Sep", value: 1100 },
]

export default function BarChartDefault() {
  return (
    <BarChart
      data={orders}
      max={5000}
      highlightIndex={2}
      unit="trees"
      label="Trees ordered per month"
      className="max-w-2xl"
    />
  )
}
