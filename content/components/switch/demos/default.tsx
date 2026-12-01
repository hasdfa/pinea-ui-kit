import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

const settings = [
  { id: "lights", title: "Garden lights", note: "On at dusk, off at 23:00.", on: true },
  { id: "frost", title: "Frost alerts", note: "Notify below 1 °C.", on: true },
  { id: "irrigation", title: "Irrigation", note: "Paused for 3 days.", on: false },
]

export default function SwitchDefault() {
  return (
    <FieldGroup className="max-w-sm gap-4 rounded-3xl border border-border bg-surface-1 p-5">
      {settings.map((s) => (
        <Field key={s.id} orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor={s.id}>{s.title}</FieldLabel>
            <FieldDescription>{s.note}</FieldDescription>
          </FieldContent>
          <Switch id={s.id} defaultChecked={s.on} />
        </Field>
      ))}
    </FieldGroup>
  )
}
