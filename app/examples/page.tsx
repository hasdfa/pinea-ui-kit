import Link from "next/link"

import { PageHeader } from "@/components/docs/page-header"
import { examples } from "@/lib/examples"
import { getPalette } from "@/lib/palettes"

export const metadata = { title: "Examples" }

export default function ExamplesIndex() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Examples"
        title="Full dashboards built with the kit"
        description="Each example is a single page composed only from Pinea UI components, rendered in its own palette."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {examples.map((ex) => {
          const p = getPalette(ex.palette)
          return (
            <Link
              key={ex.slug}
              href={`/examples/${ex.slug}`}
              data-palette={ex.palette}
              className="group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-background p-6 transition-transform hover:-translate-y-0.5"
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-90 transition-opacity group-hover:opacity-100"
                style={{
                  background: `radial-gradient(70% 90% at 85% 10%, var(--primary-deep), transparent 60%), radial-gradient(60% 80% at 10% 100%, var(--surface-3), transparent 70%)`,
                }}
              />
              <div className="relative space-y-2">
                <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">
                  {ex.product} · {p?.label} · {ex.device}
                </p>
                <h2 className="text-2xl font-medium tracking-tight text-foreground">{ex.title}</h2>
                <p className="max-w-md text-sm text-muted-foreground">{ex.description}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
