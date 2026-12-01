import { Panel, PanelContent, PanelDescription, PanelHeader, PanelTitle } from "@/components/ui/panel"
import { RingChart, RingChartLegend } from "@/components/ui/ring-chart"

const seedlings = [
  { name: "Scots pine", value: 54 },
  { name: "Silver birch", value: 28 },
  { name: "Sessile oak", value: 18 },
]

export default function RingChartPanel() {
  return (
    <Panel className="w-full max-w-sm">
      <PanelHeader>
        <div>
          <PanelTitle>Species Mix</PanelTitle>
          <PanelDescription>Seedlings planted this season</PanelDescription>
        </div>
      </PanelHeader>
      <PanelContent className="flex items-center justify-between gap-6">
        <RingChart data={seedlings} value="62k" label="Seedlings" />
        <RingChartLegend data={seedlings} />
      </PanelContent>
    </Panel>
  )
}
