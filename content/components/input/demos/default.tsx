import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputDefault() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="stand-name">Stand name</Label>
      <Input id="stand-name" placeholder="Stand 07" defaultValue="Stand 07 · Ready" />
      <p className="text-sm text-muted-foreground">Shown to crews on the harvest sheet.</p>
    </div>
  )
}
