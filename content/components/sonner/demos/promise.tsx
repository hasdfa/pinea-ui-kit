"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export default function SonnerPromise() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(new Promise<void>((resolve) => setTimeout(resolve, 1800)), {
          loading: "Syncing work orders…",
          success: "12 work orders synced",
          error: "Sync failed",
        })
      }
    >
      Sync work orders
    </Button>
  )
}
