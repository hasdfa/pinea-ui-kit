import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet, FieldTitle } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const options = [
  { value: "pickup", title: "Pickup at the farm", note: "Free · from Saturday" },
  { value: "delivery", title: "Delivery", note: "€18 · within 40 km" },
]

export default function FieldChoiceCards() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <FieldSet>
        <FieldLegend variant="label">How should we get the tree to you?</FieldLegend>
        <RadioGroup defaultValue="pickup">
          {options.map((o) => (
            <FieldLabel key={o.value} htmlFor={`opt-${o.value}`}>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>{o.title}</FieldTitle>
                  <FieldDescription>{o.note}</FieldDescription>
                </FieldContent>
                <RadioGroupItem value={o.value} id={`opt-${o.value}`} />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </FieldSet>
    </FieldGroup>
  )
}
