import { CalendarIcon, MapPinIcon, TreePineIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function SheetDetails() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open Stand 07</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <Badge variant="success" className="w-fit">Ready</Badge>
          <SheetTitle>Stand 07 · Nordmann fir</SheetTitle>
          <SheetDescription>North ridge, planted 2018. Grade check passed on Monday.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-6">
          <div className="rounded-2xl bg-surface-3 p-4">
            <p className="text-xs text-muted-foreground">Trees ready</p>
            <p className="mt-1 text-4xl font-light tabular-nums">
              1,240 <span className="text-base text-muted-foreground">trees</span>
            </p>
          </div>
          <ul className="grid gap-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><MapPinIcon className="size-4" /> North ridge, 6 ha</li>
            <li className="flex items-center gap-2"><TreePineIcon className="size-4" /> Grade A 84%</li>
            <li className="flex items-center gap-2"><CalendarIcon className="size-4" /> Cut window: 14-21 Nov</li>
          </ul>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="secondary" />}>Close</SheetClose>
          <Button>Start harvest</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
