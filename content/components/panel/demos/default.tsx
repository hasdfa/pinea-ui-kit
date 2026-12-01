import { ArrowUpRightIcon, SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Panel,
  PanelActions,
  PanelContent,
  PanelDescription,
  PanelHeader,
  PanelTitle,
} from "@/components/ui/panel"

export default function PanelDefault() {
  return (
    <Panel className="w-full max-w-lg">
      <PanelHeader>
        <div>
          <PanelTitle>Holiday Orders</PanelTitle>
          <PanelDescription>Trees ordered per month, next 12</PanelDescription>
        </div>
        <PanelActions>
          <Button size="icon" variant="secondary" aria-label="Filters">
            <SlidersHorizontalIcon />
          </Button>
          <Button size="icon" variant="secondary" aria-label="Expand">
            <ArrowUpRightIcon />
          </Button>
        </PanelActions>
      </PanelHeader>
      <PanelContent className="grid h-32 place-items-center rounded-2xl border border-dashed border-border text-sm text-muted-foreground">
        Chart goes here
      </PanelContent>
    </Panel>
  )
}
