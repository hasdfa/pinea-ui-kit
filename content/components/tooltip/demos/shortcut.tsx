import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function TooltipShortcut() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>Start harvest</TooltipTrigger>
        <TooltipContent side="bottom" className="flex items-center gap-2">
          Start on Stand 07 <Kbd>H</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
