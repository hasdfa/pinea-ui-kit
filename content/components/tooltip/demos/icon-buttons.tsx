import { MapIcon, SettingsIcon, UsersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const items = [
  { label: "Open map", icon: MapIcon },
  { label: "Crews", icon: UsersIcon },
  { label: "Settings", icon: SettingsIcon },
]

export default function TooltipIconButtons() {
  return (
    <TooltipProvider>
      <div className="flex gap-2">
        {items.map(({ label, icon: Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label={label} />}>
              <Icon />
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
