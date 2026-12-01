import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function FieldHorizontal() {
  return (
    <FieldGroup className="w-full max-w-sm rounded-3xl border border-border bg-surface-1 p-5">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="h-frost">Frost alerts</FieldLabel>
          <FieldDescription>Notify the crew lead below 1 °C.</FieldDescription>
        </FieldContent>
        <Switch id="h-frost" defaultChecked />
      </Field>
      <FieldSeparator />
      <Field orientation="horizontal">
        <Checkbox id="h-report" defaultChecked />
        <FieldLabel htmlFor="h-report">Email weekly harvest report</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
