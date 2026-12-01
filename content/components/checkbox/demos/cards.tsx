import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"

const stands = [
  { id: "07", title: "Stand 07 · Ready", note: "1,860 Nordmann fir", on: true },
  { id: "11", title: "Stand 11 · Ready", note: "940 Nordmann fir", on: false },
  { id: "14", title: "Stand 14 · Replanted", note: "Not harvestable", on: false },
]

export default function CheckboxCards() {
  return (
    <FieldGroup className="max-w-sm gap-2">
      {stands.map((s) => (
        <FieldLabel key={s.id} htmlFor={`stand-${s.id}`}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>{s.title}</FieldTitle>
              <FieldDescription>{s.note}</FieldDescription>
            </FieldContent>
            <Checkbox id={`stand-${s.id}`} defaultChecked={s.on} disabled={s.id === "14"} />
          </Field>
        </FieldLabel>
      ))}
    </FieldGroup>
  )
}
