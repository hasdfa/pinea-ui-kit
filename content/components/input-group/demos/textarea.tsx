import { SendIcon } from "lucide-react"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group"

export default function InputGroupTextareaDemo() {
  return (
    <InputGroup className="max-w-md">
      <InputGroupTextarea placeholder="Message the crew about Stand 07…" aria-label="Message" />
      <InputGroupAddon align="block-end">
        <InputGroupText>Crew B · 4 people</InputGroupText>
        <InputGroupButton variant="default" size="sm" className="ml-auto">
          Send
          <SendIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
