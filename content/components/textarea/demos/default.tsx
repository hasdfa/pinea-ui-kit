import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaDefault() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor="crew-notes">Crew notes</Label>
      <Textarea id="crew-notes" rows={4} placeholder="Gate code, soft ground near the creek, trees tagged red…" />
      <p className="text-sm text-muted-foreground">Visible to everyone on the harvest crew.</p>
    </div>
  )
}
