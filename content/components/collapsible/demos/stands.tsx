import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const visible = ["Stand 07 · Ready", "Stand 03 · Growing"]
const more = ["Stand 11 · Growing", "Stand 12 · Harvested", "Stand 14 · Ready", "Stand 15 · Growing"]

export default function CollapsibleStands() {
  return (
    <Collapsible className="w-72 rounded-3xl bg-surface-2 p-4">
      <ul className="grid gap-2 text-sm">
        {visible.map((s) => (
          <li key={s} className="rounded-full bg-surface-3 px-4 py-2">{s}</li>
        ))}
      </ul>
      <CollapsibleContent>
        <ul className="mt-2 grid gap-2 text-sm">
          {more.map((s) => (
            <li key={s} className="rounded-full bg-surface-3 px-4 py-2">{s}</li>
          ))}
        </ul>
      </CollapsibleContent>
      <CollapsibleTrigger render={<Button variant="ghost" size="sm" className="mt-2 w-full" />}>
        Show 4 more stands
      </CollapsibleTrigger>
    </Collapsible>
  )
}
