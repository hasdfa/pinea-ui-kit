import { cn } from "@/lib/utils"

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  id: string
  index: string
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl space-y-4">
        <p className="flex items-center gap-3 text-xs tracking-[0.24em] text-muted-foreground uppercase">
          <span className="font-mono tracking-normal text-primary-deep dark:text-primary">{index}</span>
          <span aria-hidden className="h-px w-6 bg-border" />
          {eyebrow}
        </p>
        <h2 id={id} className="text-3xl leading-[1.1] font-normal tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
