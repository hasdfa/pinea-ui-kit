import { Panel, PanelDescription, PanelTitle } from "@/components/ui/panel"

export default function PanelVariants() {
  return (
    <div className="relative grid w-full gap-4 overflow-hidden rounded-3xl bg-[radial-gradient(60%_80%_at_80%_20%,var(--primary-deep),transparent),radial-gradient(50%_60%_at_10%_90%,var(--surface-3),transparent)] p-6 sm:grid-cols-3">
      <Panel>
        <PanelTitle>default</PanelTitle>
        <PanelDescription>surface-1</PanelDescription>
      </Panel>
      <Panel variant="raised">
        <PanelTitle>raised</PanelTitle>
        <PanelDescription>surface-2</PanelDescription>
      </Panel>
      <Panel variant="glass">
        <PanelTitle>glass</PanelTitle>
        <PanelDescription>over imagery</PanelDescription>
      </Panel>
    </div>
  )
}
