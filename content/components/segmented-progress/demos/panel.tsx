import { Panel, PanelContent, PanelHeader } from "@/components/ui/panel"
import { SegmentedProgress } from "@/components/ui/segmented-progress"

export default function SegmentedProgressPanel() {
  return (
    <Panel className="w-full max-w-lg">
      <PanelHeader>
        <div>
          <p className="text-sm text-muted-foreground">Work order WO-0712</p>
          <p className="mt-1 text-2xl font-light tracking-tight">Stand 07 · Cutting · Crew 2</p>
        </div>
      </PanelHeader>
      <PanelContent className="flex flex-col gap-5">
        <SegmentedProgress value={3} segments={4} label="Rows cut 3/4" />
        <SegmentedProgress value={5} segments={8} label="Trees netted 5/8 pallets" />
      </PanelContent>
    </Panel>
  )
}
