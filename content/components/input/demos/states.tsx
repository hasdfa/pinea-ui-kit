import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputStates() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="tree-count">Trees to cut</Label>
        <Input id="tree-count" aria-invalid defaultValue="-20" />
        <p className="text-sm text-destructive">Enter a number above zero.</p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="stand-id">Stand ID</Label>
        <Input id="stand-id" disabled defaultValue="ST-07" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="survey">Survey file</Label>
        <Input id="survey" type="file" />
      </div>
    </div>
  )
}
