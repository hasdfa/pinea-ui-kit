import "./docs.css"

import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { CodeBlock } from "@/components/docs/code-block"
import { InstallCommand } from "@/components/docs/install-command"
import { SiteHeader } from "@/components/docs/site-header"
import { ComponentBento } from "@/components/landing/component-bento"
import { ExamplesGrid } from "@/components/landing/examples-grid"
import { HeroScene } from "@/components/landing/hero-scene"
import { PaletteShowcase } from "@/components/landing/palette-showcase"
import { SectionHeading } from "@/components/landing/section-heading"
import { SiteFooter } from "@/components/landing/site-footer"
import { ThemeInstall } from "@/components/landing/theme-install"
import { Button } from "@/components/ui/button"
import { docs } from "@/lib/generated/docs"
import { palettes } from "@/lib/palettes"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} · Dark dashboard kit for Base UI and shadcn/ui` },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
}

const registryConfig = `{
  "registries": {
    "@pinea": "${siteConfig.url}/r/{name}.json"
  }
}`

const container = "mx-auto w-full max-w-[1280px] px-4 sm:px-6"

export default function HomePage() {
  const kit = docs.filter((d) => d.kind === "kit").length
  const base = docs.length - kit

  return (
    <>
      <SiteHeader />
      <main>
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(50%_60%_at_75%_0%,color-mix(in_oklch,var(--primary)_9%,transparent),transparent)]"
          />
          <div className={`${container} grid gap-12 pt-12 pb-20 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-28`}>
            <div className="min-w-0 space-y-8 lg:col-span-5">
              <Link
                href="/docs/components"
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface-1 py-1 pr-3 pl-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-primary" />
                <span className="truncate">
                  {docs.length} components on Base UI and shadcn/ui
                </span>
                <ArrowRightIcon aria-hidden className="size-3.5 shrink-0" />
              </Link>

              <div className="space-y-5">
                <h1
                  id="hero-title"
                  className="text-[2.75rem] leading-[1.02] font-normal tracking-[-0.035em] text-balance sm:text-6xl"
                >
                  Dashboards that
                  <span className="block text-muted-foreground">read at a glance.</span>
                </h1>
                <p className="max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
                  Stat tiles, capsule charts, aerial maps and glass controls for dense, number-first
                  products. Five palettes, one accent each. Copy the code and own it.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button size="lg" nativeButton={false} render={<Link href="/docs/installation" />}>
                  Get started
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
                <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/docs/components" />}>
                  Browse components
                </Button>
              </div>

              <ThemeInstall />

              <dl className="grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
                {[
                  { label: "Kit originals", value: kit },
                  { label: "Restyled base", value: base },
                  { label: "Palettes", value: palettes.length },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col-reverse gap-2">
                    <dt className="text-xs text-muted-foreground">{s.label}</dt>
                    <dd className="text-3xl leading-none font-light tracking-tight tabular-nums">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <HeroScene />
            </div>
          </div>
        </section>

        <section aria-labelledby="palettes-title" className="border-t border-border py-20 sm:py-28">
          <div className={`${container} space-y-10`}>
            <SectionHeading
              id="palettes-title"
              index="01"
              eyebrow="Palettes"
              title="Five products, five palettes, one accent each."
              description="Every palette comes from a product concept. Pick one to re-theme the preview below; surfaces, charts and glass follow the same tokens."
            />
            <PaletteShowcase />
          </div>
        </section>

        <section aria-labelledby="components-title" className="border-t border-border py-20 sm:py-28">
          <div className={`${container} space-y-10`}>
            <SectionHeading
              id="components-title"
              index="02"
              eyebrow="Components"
              title="Live components, not screenshots."
              description={`Everything on this page is rendered by the kit: ${kit} original components and ${base} shadcn/ui parts restyled to the same tokens.`}
              action={
                <Button variant="outline" nativeButton={false} render={<Link href="/docs/components" />}>
                  All components
                  <ArrowUpRightIcon data-icon="inline-end" />
                </Button>
              }
            />
            <ComponentBento />
          </div>
        </section>

        <section aria-labelledby="examples-title" className="border-t border-border py-20 sm:py-28">
          <div className={`${container} space-y-10`}>
            <SectionHeading
              id="examples-title"
              index="03"
              eyebrow="Examples"
              title="Whole products, built from the kit."
              description="Each example is a single page composed only from Pinea UI components, in its own palette."
              action={
                <Button variant="outline" nativeButton={false} render={<Link href="/examples" />}>
                  All examples
                  <ArrowUpRightIcon data-icon="inline-end" />
                </Button>
              }
            />
            <ExamplesGrid />
          </div>
        </section>

        <section aria-labelledby="install-title" className="border-t border-border py-20 sm:py-28">
          <div className={`${container} space-y-10`}>
            <SectionHeading
              id="install-title"
              index="04"
              eyebrow="Install"
              title="Install with the shadcn CLI."
              description="Register the namespace once, then add a theme and any component by name. Files land in components/ui, ready to edit."
              action={
                <Button variant="outline" nativeButton={false} render={<Link href="/docs/installation" />}>
                  Installation guide
                  <ArrowUpRightIcon data-icon="inline-end" />
                </Button>
              }
            />
            <ol className="grid gap-6 md:grid-cols-2 md:gap-4">
              <li className="min-w-0 space-y-3">
                <h3 className="flex items-baseline gap-3 text-base">
                  <span className="font-mono text-sm text-muted-foreground">1</span>
                  Add the registry to components.json
                </h3>
                <CodeBlock lang="json" title="components.json" code={registryConfig} />
              </li>
              <li className="min-w-0 space-y-3">
                <h3 className="flex items-baseline gap-3 text-base">
                  <span className="font-mono text-sm text-muted-foreground">2</span>
                  Add a theme and components
                </h3>
                <InstallCommand target="@pinea/theme-frost @pinea/stat-tile @pinea/gauge" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Each item pulls in <code className="font-mono text-[13px] text-foreground">pinea-tokens</code>{" "}
                  and its other registry dependencies automatically.
                </p>
              </li>
            </ol>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
