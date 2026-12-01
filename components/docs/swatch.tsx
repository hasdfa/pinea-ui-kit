"use client"

import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { useCopy } from "./copy-button"

/** Color chip that copies its value on click. */
export function Swatch({ token, value, className }: { token: string; value: string; className?: string }) {
  const { copied, copy } = useCopy(1400)

  return (
    <button
      type="button"
      aria-label={`Copy ${token} ${value}`}
      onClick={() => copy(value)}
      className={cn(
        "group flex flex-col gap-2 rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <span
        className="relative flex h-14 w-full items-center justify-center rounded-xl border border-border"
        style={{ background: value }}
      >
        {copied ? (
          <span className="flex size-6 items-center justify-center rounded-full bg-background/80 text-foreground">
            <CheckIcon className="size-3.5" />
          </span>
        ) : null}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-xs text-foreground">{token}</span>
        <span className="block font-mono text-[11px] text-muted-foreground tabular-nums">
          {copied ? "Copied" : value}
        </span>
      </span>
    </button>
  )
}
