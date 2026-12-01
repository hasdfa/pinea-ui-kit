"use client"

import { useState } from "react"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function CollapsibleControlled() {
  const [open, setOpen] = useState(false)

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-72">
      <div className="flex items-center justify-between rounded-2xl bg-surface-2 py-2 pr-2 pl-4">
        <span className="text-sm">Season notes</span>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Toggle notes" />}>
          <ChevronDownIcon className={open ? "rotate-180" : undefined} />
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <p className="px-4 pt-3 text-sm text-muted-foreground">
          Planting finished two weeks early. Soil moisture stayed above 35%.
        </p>
      </CollapsibleContent>
    </Collapsible>
  )
}
