import { Separator } from "@/components/ui/separator"

export default function SeparatorMetaRow() {
  return (
    <div className="flex h-5 items-center gap-3 text-sm text-muted-foreground">
      <span>6 ha</span>
      <Separator orientation="vertical" />
      <span>1,240 trees</span>
      <Separator orientation="vertical" />
      <span>Planted 2018</span>
    </div>
  )
}
