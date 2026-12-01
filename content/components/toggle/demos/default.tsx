import { BellIcon, CloudSnowIcon, TreePineIcon } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

export default function ToggleDefault() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle defaultPressed>
        <TreePineIcon data-icon="inline-start" />
        Nordmann fir
      </Toggle>
      <Toggle>
        <CloudSnowIcon data-icon="inline-start" />
        Frost risk
      </Toggle>
      <Toggle aria-label="Notify crew">
        <BellIcon />
      </Toggle>
    </div>
  )
}
