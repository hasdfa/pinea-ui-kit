"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export default function SonnerDefault() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("Crew 2 dispatched", {
          description: "Stand 07 · WO-0712 starts at 07:30.",
          action: { label: "Undo", onClick: () => toast.info("Dispatch cancelled") },
        })
      }
    >
      Dispatch crew
    </Button>
  )
}
