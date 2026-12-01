"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Copies text and reports `copied` for `resetAfter` ms. */
export function useCopy(resetAfter = 1600) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), resetAfter)
    return () => clearTimeout(t)
  }, [copied, resetAfter])

  const copy = (value: string) => {
    void navigator.clipboard.writeText(value)
    setCopied(true)
  }

  return { copied, copy }
}

export function CopyButton({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const { copied, copy } = useCopy()

  return (
    <Button
      size="icon-sm"
      variant="ghost"
      aria-label={copied ? "Copied" : "Copy to clipboard"}
      className={cn("text-muted-foreground", className)}
      onClick={() => copy(value)}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
    </Button>
  )
}
