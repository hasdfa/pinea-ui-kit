import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const stands = {
  "07": "Stand 07 · Ready",
  "08": "Stand 08 · Growing",
  "11": "Stand 11 · Ready",
  "14": "Stand 14 · Replanted",
}

export default function SelectGrouped() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="stand">Stand</Label>
      <Select items={stands} defaultValue="07">
        <SelectTrigger id="stand" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Ready to cut</SelectLabel>
            <SelectItem value="07">Stand 07 · Ready</SelectItem>
            <SelectItem value="11">Stand 11 · Ready</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>In progress</SelectLabel>
            <SelectItem value="08">Stand 08 · Growing</SelectItem>
            <SelectItem value="14">Stand 14 · Replanted</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
