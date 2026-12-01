import { cn } from "@/lib/utils"

export function PineaMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-[9px] bg-primary text-primary-foreground",
        className
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-4" aria-hidden>
        <path d="M12 3l-5 7h3l-4 6h12l-4-6h3z" />
        <path d="M12 16v5" />
      </svg>
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <PineaMark />
      <span className="text-[15px] font-semibold tracking-tight">
        Pinea<span className="text-primary">.</span>
        <span className="ml-1.5 font-normal text-muted-foreground">UI</span>
      </span>
    </span>
  )
}
