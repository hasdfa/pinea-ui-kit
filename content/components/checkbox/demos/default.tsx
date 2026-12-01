import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldContent } from "@/components/ui/field"

export default function CheckboxDefault() {
  return (
    <FieldGroup className="max-w-sm">
      <Field orientation="horizontal">
        <Checkbox id="tag" defaultChecked />
        <FieldContent>
          <FieldLabel htmlFor="tag">Tag trees at cutting</FieldLabel>
          <FieldDescription>Each tree gets a numbered tag.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="net" />
        <FieldLabel htmlFor="net">Net after cutting</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="locked" disabled />
        <FieldLabel htmlFor="locked">Export to buyer (locked)</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
