import { ClipboardCheckIcon, TruckIcon, UsersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const actions = [
  { label: "Assign crew", icon: UsersIcon },
  { label: "Book pickup", icon: TruckIcon },
  { label: "Log inspection", icon: ClipboardCheckIcon },
]

export default function SheetBottom() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary" />}>Quick actions</SheetTrigger>
      <SheetContent side="bottom" showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Stand 07 · Ready</SheetTitle>
          <SheetDescription>What do you want to do next?</SheetDescription>
        </SheetHeader>
        <div className="flex flex-wrap gap-2 px-6 pb-6">
          {actions.map(({ label, icon: Icon }) => (
            <Button key={label} variant="outline">
              <Icon data-icon="inline-start" />
              {label}
            </Button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
