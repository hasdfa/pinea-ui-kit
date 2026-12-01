import { readFileSync } from "node:fs"
import { join } from "node:path"

import { demos } from "@/lib/generated/docs"
import { highlight } from "@/lib/highlight"

import { PreviewTabs } from "./preview-tabs"

export async function ComponentPreview({
  slug,
  name,
  title,
  description,
}: {
  slug: string
  name: string
  title: string
  description?: string
}) {
  const Demo = demos[`${slug}/${name}`]
  const source = readFileSync(
    join(process.cwd(), "content/components", slug, "demos", `${name}.tsx`),
    "utf8"
  )
  const html = await highlight(source)

  return (
    <section className="scroll-mt-24 space-y-3" id={name}>
      <div className="space-y-1">
        <h3 className="text-lg font-medium tracking-tight">{title}</h3>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <PreviewTabs code={source} codeHtml={html}>
        <Demo />
      </PreviewTabs>
    </section>
  )
}
