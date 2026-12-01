import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaStates() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="reason">Reason for skipping</Label>
        <Textarea id="reason" aria-invalid rows={3} />
        <p className="text-sm text-destructive">A reason is required to skip a stand.</p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="archived">Archived note</Label>
        <Textarea id="archived" disabled rows={2} defaultValue="Replanted in spring, 1,860 trees." />
      </div>
    </div>
  )
}
