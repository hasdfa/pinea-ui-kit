import { SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

const options = ["Ready", "Growing", "Harvested"]

export default function PopoverFilter() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" size="icon" aria-label="Filter stands" />}>
        <SlidersHorizontalIcon />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64">
        <PopoverHeader>
          <PopoverTitle>Filter stands</PopoverTitle>
          <PopoverDescription>Show stands by status.</PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-3">
          {options.map((o) => (
            <Label key={o} className="gap-3 font-normal">
              <Checkbox defaultChecked={o === "Ready"} />
              {o}
            </Label>
          ))}
        </div>
        <Button size="sm" className="w-full">Apply</Button>
      </PopoverContent>
    </Popover>
  )
}
