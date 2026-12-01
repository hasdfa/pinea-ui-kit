import { ArrowUpRightIcon, SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const ranges = [
  { value: "3", label: "Next 3 mo" },
  { value: "6", label: "Next 6 mo" },
  { value: "12", label: "Next 12 mo" },
]

export default function SelectDefault() {
  return (
    <div className="flex w-full max-w-md items-center justify-between rounded-3xl border border-border bg-surface-2 p-4">
      <span className="text-sm font-medium">Harvest forecast</span>
      <div className="flex items-center gap-2">
        <Select items={ranges} defaultValue="12">
          <SelectTrigger size="sm" aria-label="Range">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ranges.map((r) => (
              <SelectItem key={r.value} value={r.value}>
                {r.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="secondary" size="icon-sm" aria-label="Filters">
          <SlidersHorizontalIcon />
        </Button>
        <Button variant="secondary" size="icon-sm" aria-label="Open report">
          <ArrowUpRightIcon />
        </Button>
      </div>
    </div>
  )
}
