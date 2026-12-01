import { Toggle } from "@/components/ui/toggle"

export default function ToggleOutline() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" size="sm" defaultPressed>Ready</Toggle>
      <Toggle variant="outline" size="sm">Growing</Toggle>
      <Toggle variant="outline">Replanted</Toggle>
      <Toggle variant="outline" size="lg">Needs thinning</Toggle>
    </div>
  )
}
