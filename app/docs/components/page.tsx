import Link from "next/link"

import { PageHeader } from "@/components/docs/page-header"
import { docs } from "@/lib/generated/docs"
import { categoryOrder } from "@/lib/nav"

export const metadata = { title: "Components" }

export default function ComponentsIndex() {
  return (
    <div className="space-y-12">
      <PageHeader
        eyebrow="Components"
        title={`${docs.length} components`}
        description="Kit components are original to Pinea UI. Base components are shadcn/ui on Base UI, restyled to the Pinea tokens. Every one installs with the shadcn CLI."
      />
      {categoryOrder.map((cat) => {
        const items = docs.filter((d) => d.category === cat)
        if (!items.length) return null
        return (
          <section key={cat} className="space-y-4">
            <h2 className="text-sm font-medium tracking-[0.14em] text-muted-foreground uppercase">{cat}</h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((d) => (
                <Link
                  key={d.slug}
                  href={`/docs/components/${d.slug}`}
                  className="group rounded-2xl border border-border bg-surface-1 p-4 transition-colors hover:border-primary/40 hover:bg-surface-2"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{d.title}</p>
                    <span className="text-[11px] text-muted-foreground">{d.kind === "kit" ? "kit" : "base"}</span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{d.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
