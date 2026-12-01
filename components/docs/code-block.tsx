import { highlight } from "@/lib/highlight"
import { cn } from "@/lib/utils"

import { CopyButton } from "./copy-button"

export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  className,
}: {
  code: string
  lang?: string
  title?: string
  className?: string
}) {
  const html = await highlight(code, lang)

  return (
    <div
      className={cn(
        "code-block relative overflow-hidden rounded-2xl border border-border bg-surface-1",
        className
      )}
    >
      {title ? (
        <div className="flex h-10 items-center border-b border-border px-4 font-mono text-xs text-muted-foreground">
          {title}
        </div>
      ) : null}
      <CopyButton value={code} className="absolute top-1.5 right-1.5" />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}
