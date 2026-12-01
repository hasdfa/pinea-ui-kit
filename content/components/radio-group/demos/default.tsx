import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const slots = [
  { id: "am", label: "Morning, 8:00–11:00" },
  { id: "pm", label: "Afternoon, 13:00–16:00" },
  { id: "eve", label: "Evening, 17:00–19:00" },
]

export default function RadioGroupDefault() {
  return (
    <RadioGroup defaultValue="am" className="max-w-xs">
      {slots.map((s) => (
        <div key={s.id} className="flex items-center gap-3">
          <RadioGroupItem value={s.id} id={`slot-${s.id}`} />
          <Label htmlFor={`slot-${s.id}`}>{s.label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}
