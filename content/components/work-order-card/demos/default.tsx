import { MoreVerticalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SegmentedProgress } from "@/components/ui/segmented-progress"
import { WorkOrderCard } from "@/components/ui/work-order-card"

export default function WorkOrderCardDefault() {
  return (
    <WorkOrderCard
      className="w-full max-w-lg"
      eyebrow="Work order WO-0712"
      title="Stand 07 · Cutting · Crew 2"
      assignee={{ name: "Anna Berg", role: "Field lead" }}
      menu={
        <Button variant="secondary" size="icon-lg" className="rounded-xl" aria-label="WO-0712 actions">
          <MoreVerticalIcon />
        </Button>
      }
    >
      <SegmentedProgress label="Rows cut 3/4" value={3} segments={4} />
    </WorkOrderCard>
  )
}
