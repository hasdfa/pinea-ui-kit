import { ArrowUpRightIcon, PlayIcon, SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonDefault() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <PlayIcon data-icon="inline-start" />
        Start harvest
      </Button>
      <Button variant="secondary">Assign crew</Button>
      <Button variant="inverse">Reserve tree</Button>
      <Button variant="secondary" size="icon" aria-label="Filters">
        <SlidersHorizontalIcon />
      </Button>
      <Button variant="secondary" size="icon" aria-label="Open stand">
        <ArrowUpRightIcon />
      </Button>
    </div>
  )
}
