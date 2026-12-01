import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function DialogForm() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Assign crew</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign crew</DialogTitle>
          <DialogDescription>Pick who works Stand 07 this week.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="crew-name">Crew</Label>
            <Input id="crew-name" defaultValue="Crew Alder" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="crew-note">Note for the field lead</Label>
            <Textarea id="crew-note" placeholder="Gate code, access road, wet ground..." />
          </div>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Assign</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
