import { PhoneIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverContact() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Field lead</PopoverTrigger>
      <PopoverContent className="w-72">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <PopoverTitle>Marta Kovac</PopoverTitle>
            <PopoverDescription>Field lead · North ridge</PopoverDescription>
          </div>
        </div>
        <Button size="sm" className="w-full">
          <PhoneIcon data-icon="inline-start" />
          Call Marta
        </Button>
      </PopoverContent>
    </Popover>
  )
}
