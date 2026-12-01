"use client"

import { MoreVerticalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Progress } from "@/components/ui/progress"
import { WorkOrderCard } from "@/components/ui/work-order-card"

export default function WorkOrderCardMenu() {
  return (
    <WorkOrderCard
      className="w-full max-w-lg"
      eyebrow="Work order WO-0418"
      title="Hole 07 · Syringing · Crew 2"
      assignee={{ name: "Marco Diaz", role: "Superintendent", initials: "MD" }}
      menu={
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="secondary" size="icon-lg" className="rounded-xl" aria-label="WO-0418 actions">
                <MoreVerticalIcon />
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Reassign crew</DropdownMenuItem>
            <DropdownMenuItem>Mark done</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      }
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Greens watered 5/8</span>
          <span className="tabular-nums">62%</span>
        </div>
        <Progress value={62} aria-label="Greens watered" />
      </div>
    </WorkOrderCard>
  )
}
