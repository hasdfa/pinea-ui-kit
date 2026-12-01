import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelDefault() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="course">Course name</Label>
        <Input id="course" defaultValue="Pinea Links, hole 7" />
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="cart" defaultChecked />
        <Label htmlFor="cart">Cart path only</Label>
      </div>
    </div>
  )
}
