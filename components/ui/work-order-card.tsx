import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const toInitials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

type WorkOrderAssignee = {
  name: string
  role?: React.ReactNode
  initials?: string
  src?: string
}

type WorkOrderCardProps = Omit<React.ComponentProps<"article">, "title"> & {
  /** Small line above the title, e.g. "Work order WO-0712". */
  eyebrow?: React.ReactNode
  title: React.ReactNode
  assignee?: WorkOrderAssignee
  /** Usually an icon button that opens a menu. */
  menu?: React.ReactNode
}

/** Header for a field job; `children` holds the progress (e.g. SegmentedProgress). */
function WorkOrderCard({
  eyebrow,
  title,
  assignee,
  menu,
  className,
  children,
  ...props
}: WorkOrderCardProps) {
  return (
    <article
      data-slot="work-order-card"
      className={cn(
        "flex flex-col gap-6 rounded-3xl border border-border bg-surface-2 p-5 text-card-foreground",
        className
      )}
      {...props}
    >
      <header className="flex flex-wrap items-start gap-x-4 gap-y-3">
        <div className="min-w-0 flex-1 basis-48">
          {eyebrow ? <p className="text-sm text-muted-foreground">{eyebrow}</p> : null}
          <h3 className="mt-1 text-xl leading-tight font-normal tracking-tight">{title}</h3>
        </div>
        <div className="flex items-center gap-3">
          {assignee ? (
            <div className="flex min-w-0 items-center gap-2.5">
              <Avatar className="size-10 after:border-transparent">
                {assignee.src ? <AvatarImage src={assignee.src} alt="" /> : null}
                <AvatarFallback className="bg-linear-to-br from-chart-3 to-chart-4 text-xs font-semibold text-background">
                  {assignee.initials ?? toInitials(assignee.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 leading-tight">
                {assignee.role ? (
                  <p className="text-xs text-muted-foreground">{assignee.role}</p>
                ) : null}
                <p className="truncate text-sm font-medium">{assignee.name}</p>
              </div>
            </div>
          ) : null}
          {menu}
        </div>
      </header>
      {children}
    </article>
  )
}

export { WorkOrderCard, type WorkOrderCardProps, type WorkOrderAssignee }
