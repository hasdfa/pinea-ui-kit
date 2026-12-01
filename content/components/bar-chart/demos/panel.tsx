import { ArrowUpRightIcon } from "lucide-react"

import { BarChart } from "@/components/ui/bar-chart"
import { Button } from "@/components/ui/button"
import {
  Panel,
  PanelActions,
  PanelContent,
  PanelDescription,
  PanelHeader,
  PanelTitle,
} from "@/components/ui/panel"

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

export default function BarChartPanel() {
  return (
    <Panel className="w-full max-w-2xl">
      <PanelHeader>
        <div>
          <PanelTitle>Holiday Orders</PanelTitle>
          <PanelDescription>Trees ordered per month, next 12</PanelDescription>
        </div>
        <PanelActions>
          <Button size="icon" variant="secondary" aria-label="Open holiday orders">
            <ArrowUpRightIcon />
          </Button>
        </PanelActions>
      </PanelHeader>
      <PanelContent>
        <BarChart
          data={orders}
          max={5000}
          yTicks={[0, 500, 1000, 2000, 3000, 4000, 5000]}
          highlightIndex={2}
          interactive
          unit="trees"
          label="Trees ordered per month, next 12 months"
        />
      </PanelContent>
    </Panel>
  )
}
