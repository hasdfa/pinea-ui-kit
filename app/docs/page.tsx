import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { DocSection, PageHeader } from "@/components/docs/page-header"
import { Panel, PanelDescription, PanelHeader, PanelTitle } from "@/components/ui/panel"
import {
  StatTile,
  StatTileBadge,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Introduction",
  description: "A dark, data-dense dashboard kit on Base UI and shadcn/ui.",
}

const principles = [
  {
    title: "Graphite over imagery",
    body: "Surfaces stack in quiet steps of one hue, and glass floats over an aerial photo or map. The content is the color.",
  },
  {
    title: "One accent",
    body: "Each palette has a single accent. Everything else is a tint of the surface, so the accent always means something.",
  },
  {
    title: "Light numbers, dim units",
    body: "Metrics are set in a light weight with tabular figures. The unit sits beside them, smaller and muted.",
  },
  {
    title: "Pills and capsules",
    body: "Buttons, badges, chips, search and bars are fully round. Panels hold square icon buttons for actions.",
  },
  {
    title: "Status in text",
    body: "State is written out and backed by an icon or fill. Color is never the only signal.",
  },
  {
    title: "Motion that explains",
    body: "Values count up, rings fill and bars rise on mount, in 600 to 900 ms, and stop for reduced motion.",
  },
]

const family = [
  { name: "Pinea · Tree Farm OS", palette: "frost", note: "Stands, crews and harvest planning for forestry." },
  { name: "Pinea · tree finder", palette: "frost", note: "The iOS companion with glass panels over a map." },
  { name: "Fairo · Golf course OS", palette: "fairway", note: "Turf, irrigation and course operations." },
  { name: "Silvae · Reforestation OS", palette: "canopy", note: "Planting programs and survival tracking." },
]

const links = [
  { href: "/docs/installation", title: "Installation", body: "Add the theme, tokens and your first component." },
  { href: "/docs/theming", title: "Theming", body: "Five palettes, every token role, and how to make your own." },
  { href: "/docs/components", title: "Components", body: "Kit components and restyled base components." },
  { href: "/examples", title: "Examples", body: "Full dashboards built from the kit." },
]

export default function IntroductionPage() {
  return (
    <article className="max-w-4xl space-y-12">
      <PageHeader
        eyebrow="Getting started"
        title="Introduction"
        description="Pinea UI is a dark dashboard kit for dense, number-first products. It is a set of original components plus restyled shadcn/ui components on Base UI, delivered through the shadcn registry."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Panel variant="raised">
          <PanelHeader>
            <div>
              <PanelTitle>Stand 07</PanelTitle>
              <PanelDescription>Cutting · Crew 2</PanelDescription>
            </div>
          </PanelHeader>
          <div className="grid grid-cols-2 gap-3">
            <StatTile>
              <StatTileHeader label="Harvested" />
              <StatTileValue value="12.8" unit="k" />
            </StatTile>
            <StatTile>
              <StatTileHeader label="Remaining" />
              <StatTileValue value="1,860" unit="trees">
                <StatTileBadge>On plan</StatTileBadge>
              </StatTileValue>
            </StatTile>
          </div>
        </Panel>
        <div className="flex flex-col justify-center gap-3 text-muted-foreground">
          <p>
            <span className="text-foreground">Kit components</span> are original to Pinea: stat tiles,
            panels, gauges, capsule charts and glass controls.
          </p>
          <p>
            <span className="text-foreground">Base components</span> are stock shadcn/ui parts on Base UI,
            restyled to the same tokens so they sit next to the kit without seams.
          </p>
          <p>Components are copied into your project. You own the code.</p>
        </div>
      </div>

      <DocSection id="principles" title="Visual principles">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="space-y-1.5">
              <h3 className="text-base font-medium">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="inspiration" title="Where it comes from">
        <p className="text-muted-foreground">
          The look is drawn from a family of product concepts by the studio Felvra. Each one pairs dark
          surfaces with a single accent, and each became a palette here.
        </p>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
          {family.map((f) => (
            <li key={f.name} data-palette={f.palette} className="flex items-center gap-4 bg-background px-4 py-3.5">
              <span className="size-3 shrink-0 rounded-full bg-primary" aria-hidden />
              <div className="min-w-0">
                <p className="text-sm text-foreground">{f.name}</p>
                <p className="text-sm text-muted-foreground">{f.note}</p>
              </div>
              <span className="ml-auto font-mono text-xs text-muted-foreground">{f.palette}</span>
            </li>
          ))}
        </ul>
        <p className="rounded-2xl border border-border bg-surface-1 px-4 py-3 text-sm text-muted-foreground">
          Pinea UI is an independent implementation. It is not affiliated with Felvra and contains none of
          their assets, imagery, logos or code. Only the general visual direction is shared.
        </p>
      </DocSection>

      <DocSection id="next" title="Next steps">
        <div className="grid gap-3 sm:grid-cols-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex items-start justify-between gap-4 rounded-2xl border border-border bg-surface-1 p-4 transition-colors hover:bg-surface-2"
            >
              <span>
                <span className="block text-base">{l.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{l.body}</span>
              </span>
              <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </Link>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Source and issues on{" "}
          <a className="text-primary underline-offset-4 hover:underline" href={siteConfig.repo}>
            GitHub
          </a>
          .
        </p>
      </DocSection>
    </article>
  )
}
