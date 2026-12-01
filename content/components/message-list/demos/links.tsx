import { MessageList, MessageListItem } from "@/components/ui/message-list"

const messages = [
  { name: "Plot crew A", initials: "PA", preview: "Plot 07 lines 3–6 replanted", time: "now", unread: true },
  { name: "Aino Salo", preview: "NDVI dropped on the south slope", time: "25m", unread: true },
  { name: "Soil probe 12", initials: "S12", preview: "Moisture 9%, below threshold", time: "2h" },
  { name: "Lucas Ortega", preview: "Seedlings for Plot 09 arrive Friday", time: "1d" },
]

export default function MessageListLinks() {
  return (
    <MessageList
      className="w-full max-w-md"
      title="Field notes"
      action={<a href="#notes">View all</a>}
    >
      {messages.map((m) => (
        <MessageListItem key={m.name} {...m} render={<a href={`#${m.name.toLowerCase().replace(/\s+/g, "-")}`} />} />
      ))}
    </MessageList>
  )
}
