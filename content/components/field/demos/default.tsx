import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const stands = {
  "07": "Stand 07 · Ready",
  "11": "Stand 11 · Ready",
  "08": "Stand 08 · Growing",
}

export default function FieldDefault() {
  return (
    <form className="w-full max-w-md rounded-3xl border border-border bg-surface-1 p-5">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="name" placeholder="Anna Novak" />
        </Field>
        <Field>
          <FieldLabel htmlFor="date">Pickup date</FieldLabel>
          <Input id="date" type="date" />
          <FieldDescription>Pickups run Monday to Saturday.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="stand">Stand</FieldLabel>
          <Select items={stands} defaultValue="07">
            <SelectTrigger id="stand" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(stands).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel htmlFor="notes">Notes</FieldLabel>
          <Textarea id="notes" rows={3} placeholder="Anything the crew should know" />
        </Field>
        <Button type="submit">Schedule pickup</Button>
      </FieldGroup>
    </form>
  )
}
