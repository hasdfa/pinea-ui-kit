import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const messages = [
  { from: "Marta Kovac", text: "Stand 07 grade check done, 84% Grade A." },
  { from: "Crew Alder", text: "On site, starting the north rows." },
  { from: "Dispatch", text: "Truck 3 booked for Thursday 06:30." },
  { from: "Crew Birch", text: "Stand 03 access road is muddy." },
  { from: "Marta Kovac", text: "Please confirm the cut window." },
  { from: "Dispatch", text: "Pickup for 1,240 trees confirmed." },
  { from: "Crew Cedar", text: "Shift ended, equipment returned." },
]

export default function ScrollAreaMessages() {
  return (
    <div className="w-80 rounded-3xl bg-surface-2 p-4">
      <h4 className="mb-3 text-sm">Recent messages</h4>
      <ScrollArea className="h-56">
        <div className="pr-3">
          {messages.map((m, i) => (
            <div key={i}>
              <div className="py-2.5">
                <p className="text-sm">{m.from}</p>
                <p className="text-sm text-muted-foreground">{m.text}</p>
              </div>
              {i < messages.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
