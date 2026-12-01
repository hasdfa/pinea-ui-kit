import { Separator } from "@/components/ui/separator"

export default function SeparatorSections() {
  return (
    <div className="w-72">
      <div>
        <h4 className="text-base">Stand 07</h4>
        <p className="text-sm text-muted-foreground">Nordmann fir, north ridge</p>
      </div>
      <Separator className="my-4" />
      <p className="text-sm text-muted-foreground">Harvest window opens 14 Nov.</p>
      <Separator className="my-4" />
      <p className="text-sm text-muted-foreground">Crew Alder is assigned.</p>
    </div>
  )
}
