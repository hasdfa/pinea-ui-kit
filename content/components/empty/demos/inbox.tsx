import { InboxIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function EmptyInbox() {
  return (
    <Empty className="w-full max-w-md rounded-3xl border border-border bg-surface-2">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <InboxIcon />
        </EmptyMedia>
        <EmptyTitle>No messages yet</EmptyTitle>
        <EmptyDescription>Crew updates and frost alerts will show up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Message a crew</Button>
      </EmptyContent>
    </Empty>
  )
}
