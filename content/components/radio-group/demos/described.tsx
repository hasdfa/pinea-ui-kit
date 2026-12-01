import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const rows = [
  { value: "fresh", title: "Fresh cut", note: "Cut on the day of pickup." },
  { value: "netted", title: "Netted", note: "Wrapped for transport." },
  { value: "potted", title: "Potted", note: "Root ball intact, for replanting." },
]

export default function RadioGroupDescribed() {
  return (
    <RadioGroup defaultValue="fresh" className="max-w-sm">
      {rows.map((r) => (
        <Field key={r.value} orientation="horizontal">
          <RadioGroupItem value={r.value} id={`prep-${r.value}`} />
          <FieldContent>
            <FieldLabel htmlFor={`prep-${r.value}`}>{r.title}</FieldLabel>
            <FieldDescription>{r.note}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  )
}
