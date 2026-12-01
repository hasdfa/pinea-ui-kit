import { MessageList, MessageListItem } from "@/components/ui/message-list"

export default function MessageListDefault() {
  return (
    <MessageList
      className="w-full max-w-md"
      title="Recent Messages"
      action={<a href="#messages">View all</a>}
    >
      <MessageListItem name="Crew 2" initials="C2" tone="accent" preview="Cutting started on Stand 07" time="now" />
      <MessageListItem name="Anna Berg" tone="neutral" preview="Stand 07 is at height, cut it first" time="1h" />
      <MessageListItem name="Weather station" tone="light" preview="Heavy snow from Thursday, harvest by noon" time="3h" />
    </MessageList>
  )
}
