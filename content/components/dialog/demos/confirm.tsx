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

export default function DialogConfirm() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Start harvest</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Start harvest on Stand 07?</DialogTitle>
          <DialogDescription>
            Crew Alder will be dispatched at first light. You can still pause the order from the
            schedule.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-surface-3 p-4">
            <p className="text-xs text-muted-foreground">Trees marked</p>
            <p className="mt-1 text-3xl font-light tabular-nums">
              1,240 <span className="text-sm text-muted-foreground">trees</span>
            </p>
          </div>
          <div className="rounded-2xl bg-surface-3 p-4">
            <p className="text-xs text-muted-foreground">Grade A</p>
            <p className="mt-1 text-3xl font-light tabular-nums">
              84 <span className="text-sm text-muted-foreground">%</span>
            </p>
          </div>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Start harvest</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
