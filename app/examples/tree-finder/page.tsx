import type { Metadata } from "next"

import { TreeFinder, TreeFinderShowcase } from "@/components/examples/tree-finder"
import { treeFinderSteps } from "@/lib/examples/tree-finder-steps"
import { examples } from "@/lib/examples"
import { getPalette } from "@/lib/palettes"

const example = examples.find((e) => e.slug === "tree-finder")
const palette = getPalette(example?.palette ?? "frost")

export const metadata: Metadata = {
  title: "Liquid glass tree finder",
  description: example?.description,
}

export default function TreeFinderPage() {
  return (
    <div
      data-palette="frost"
      className="relative isolate min-h-[calc(100svh-3.5rem)] overflow-hidden bg-background text-foreground"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 75% 20%, color-mix(in oklab, var(--primary-deep) 22%, transparent), transparent 70%), radial-gradient(50% 60% at 0% 100%, var(--surface-1), transparent 70%)",
        }}
      />
      <main className="mx-auto flex max-w-[1440px] flex-col gap-16 px-4 py-10 sm:px-6 lg:py-12">
        <section className="flex min-h-[calc(100svh-3.5rem-6rem)] flex-col justify-center">
          <TreeFinderShowcase
            intro={
              <div className="flex flex-col gap-4">
                <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">
                  {example?.product ?? "Pinea"} · iOS app · {palette?.label ?? "Frost"}
                </p>
                <h1 className="text-4xl font-light tracking-tight text-balance sm:text-5xl">
                  Liquid glass tree finder
                </h1>
                <p className="max-w-md text-pretty text-muted-foreground">
                  Find your Christmas tree from the drone map, see it measured, book the pickup and
                  reserve it. Tap <span className="text-foreground">Find my tree</span> on the phone, or
                  jump to a screen below.
                </p>
              </div>
            }
          />
          <p className="mt-8 max-w-md text-sm text-muted-foreground lg:mt-6">
            <span className="text-foreground">{palette?.label ?? "Frost"} palette.</span>{" "}
            {palette?.description} Every surface is a token, so the same screens re-theme with the
            palette switcher&apos;s other palettes.
          </p>
        </section>

        <section aria-labelledby="screens-heading" className="flex flex-col gap-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="screens-heading" className="text-2xl font-light tracking-tight">
              Screens
            </h2>
            <p className="text-sm text-muted-foreground">The whole flow at a glance</p>
          </div>
          <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
            <ol className="flex w-max gap-6 lg:w-full lg:justify-between">
              {treeFinderSteps.map((s, i) => (
                <li key={s.step} className="flex flex-col gap-3">
                  <div role="img" aria-label={`${s.title} screen`}>
                    <TreeFinder step={s.step} interactive={false} className="[zoom:0.6]" />
                  </div>
                  <div className="flex items-baseline gap-2 px-1">
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium">{s.title}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </div>
  )
}
