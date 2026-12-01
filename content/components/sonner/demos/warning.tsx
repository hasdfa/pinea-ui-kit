"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export default function SonnerWarning() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast.warning("Frost warning", {
          description: "Stand 11 drops to −6°C tonight. Move shearing to morning.",
        })
      }
    >
      Show frost warning
    </Button>
  )
}
