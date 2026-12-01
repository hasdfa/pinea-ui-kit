import type { Metadata } from "next"

import { CodeBlock } from "@/components/docs/code-block"
import { InstallCommand } from "@/components/docs/install-command"
import { DocSection, PageHeader } from "@/components/docs/page-header"
import { PaletteSwitcher } from "@/components/docs/palette-switcher"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Panel, PanelDescription, PanelHeader, PanelTitle } from "@/components/ui/panel"
import {
  StatTile,
  StatTileBadge,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"
import { palettes } from "@/lib/palettes"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Theming",
  description: "Five palettes, every token role, and how to make your own.",
}

const roles: { token: string; utility: string; use: string }[] = [
  { token: "background", utility: "bg-background", use: "App canvas behind everything." },
  { token: "surface-1", utility: "bg-surface-1", use: "Deepest cards: bottom analytics panels, code blocks." },
  { token: "surface-2", utility: "bg-surface-2", use: "Raised panels that hold tiles; popovers." },
  { token: "surface-3", utility: "bg-surface-3", use: "Tiles, chips, icon buttons, the top of the stack." },
  { token: "track", utility: "bg-track", use: "Empty part of a bar, ring or slider." },
  { token: "glass", utility: "bg-glass", use: "Translucent fill for panels floating over imagery." },
  { token: "glass-border", utility: "border-glass-border", use: "Lit edge of glass surfaces." },
  { token: "primary", utility: "bg-primary", use: "The one accent: primary actions, highlighted values, focus." },
  { token: "primary-foreground", utility: "text-primary-foreground", use: "Text and icons on an accent fill." },
  { token: "primary-deep", utility: "from-primary-deep", use: "Gradient start for highlighted bars and arcs." },
  { token: "primary-soft", utility: "bg-primary-soft", use: "Avatars, light highlights, code function names." },
  { token: "foreground", utility: "text-foreground", use: "Primary text and big numbers." },
  { token: "muted-foreground", utility: "text-muted-foreground", use: "Labels, units, secondary copy." },
  { token: "border", utility: "border-border", use: "Hairlines between and around surfaces." },
  { token: "chart-1 … chart-5", utility: "fill-chart-1", use: "Series colors. 1 is the accent, 5 matches the track." },
  { token: "warning", utility: "text-warning", use: "Caution status, always paired with text." },
  { token: "destructive", utility: "text-destructive", use: "Errors and destructive actions." },
  { token: "poster / poster-foreground", utility: "bg-poster", use: "Marketing frames only, not product UI." },
]

const customPalette = `export const palettes: Palette[] = [
  // …
  {
    name: "tide",
    label: "Tide",
    product: "Your product",
    description: "Deep teal with a coral accent.",
    mode: "dark",
    vars: {
      ...shared,
      background: "#0b1618",
      "surface-1": "#122124",
      "surface-2": "#1b2f33",
      "surface-3": "#253d42",
      primary: "#ff8a6b",
      "primary-foreground": "#2a0f06",
      // …copy the rest from the palette you started from
    },
  },
]`

function PaletteCard({ p }: { p: (typeof palettes)[number] }) {
  const v = p.vars
  const stack = [
    ["background", v.background],
    ["surface-1", v["surface-1"]],
    ["surface-2", v["surface-2"]],
    ["surface-3", v["surface-3"]],
    ["primary", v.primary],
  ] as const

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-xl font-normal tracking-tight">
          {p.label}
          <span className="ml-2 font-mono text-xs text-muted-foreground">{p.name}</span>
        </h3>
        <p className="text-sm text-muted-foreground">{p.product}</p>
      </div>
      <div data-palette={p.name} className="grid gap-4 rounded-3xl border border-border bg-background p-4 text-foreground md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col justify-between gap-5">
          <p className="text-sm text-muted-foreground">{p.description}</p>
          <ul className="grid grid-cols-5 gap-2">
            {stack.map(([name, hex]) => (
              <li key={name} className="space-y-1.5">
                <span className="block h-12 rounded-xl border border-border" style={{ background: hex }} />
                <span className="block truncate text-[11px] text-muted-foreground">{name}</span>
              </li>
            ))}
          </ul>
        </div>
        <Panel variant="raised" size="sm">
          <PanelHeader>
            <div>
              <PanelTitle className="text-base">Stand 07</PanelTitle>
              <PanelDescription className="text-xs">Cutting · Crew 2</PanelDescription>
            </div>
            <Badge>{p.mode}</Badge>
          </PanelHeader>
          <StatTile>
            <StatTileHeader label="Harvested" />
            <StatTileValue value="12.8" unit="k">
              <StatTileBadge>+8%</StatTileBadge>
            </StatTileValue>
          </StatTile>
          <Button className="self-start rounded-full">Open stand</Button>
        </Panel>
      </div>
      <InstallCommand target={`${siteConfig.url}/r/theme-${p.name}.json`} />
    </div>
  )
}

export default function ThemingPage() {
  return (
    <article className="max-w-4xl space-y-10">
      <PageHeader
        eyebrow="Getting started"
        title="Theming"
        description="A theme is a set of CSS variables. The kit ships five palettes, one per product mood, and every component reads colors only through tokens."
      />

      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-surface-1 p-4">
        <PaletteSwitcher />
        <p className="text-sm text-muted-foreground">
          Switch the whole docs site, or compare the scoped previews below.
        </p>
      </div>

      <DocSection id="palettes" title="Palettes">
        <p className="text-muted-foreground">
          Variables are defined per <code className="font-mono text-[13px] text-foreground">[data-palette]</code>,
          so a wrapper element can carry its own palette. The cards below are live and independent of the
          switcher.
        </p>
        <div className="space-y-12">
          {palettes.map((p) => (
            <PaletteCard key={p.name} p={p} />
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Sand is the only light palette. Avoid hard-coded white text or {" "}
          <code className="font-mono text-[13px] text-foreground">bg-white/…</code> fills so components
          survive it.
        </p>
      </DocSection>

      <DocSection id="tokens" title="Token roles">
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-1 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Token</th>
                <th className="px-4 py-2.5 font-medium">Tailwind</th>
                <th className="px-4 py-2.5 font-medium">Used for</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.token} className="border-t border-border align-top">
                  <td className="px-4 py-3 font-mono text-[13px] whitespace-nowrap text-foreground">{r.token}</td>
                  <td className="px-4 py-3 font-mono text-[13px] whitespace-nowrap text-chart-2">{r.utility}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          The remaining shadcn variables (<code className="font-mono text-[13px] text-foreground">card</code>,{" "}
          <code className="font-mono text-[13px] text-foreground">popover</code>,{" "}
          <code className="font-mono text-[13px] text-foreground">secondary</code>,{" "}
          <code className="font-mono text-[13px] text-foreground">sidebar-*</code>) follow the same surface
          steps.
        </p>
      </DocSection>

      <DocSection id="custom" title="Make your own palette">
        <ol className="list-decimal space-y-2 pl-5 text-muted-foreground marker:text-primary">
          <li>
            Copy the palette closest to your product in{" "}
            <code className="font-mono text-[13px] text-foreground">lib/palettes.ts</code> and give it a new{" "}
            <code className="font-mono text-[13px] text-foreground">name</code>.
          </li>
          <li>
            Change the surfaces, then the accent. Keep <code className="font-mono text-[13px] text-foreground">primary-foreground</code>{" "}
            readable on the accent.
          </li>
          <li>
            Run <code className="font-mono text-[13px] text-foreground">bun run generate</code>. It writes{" "}
            <code className="font-mono text-[13px] text-foreground">app/palettes.css</code> and a{" "}
            <code className="font-mono text-[13px] text-foreground">theme-&lt;name&gt;</code> registry item.
          </li>
          <li>Check every component in the switcher, light and dark.</li>
        </ol>
        <CodeBlock title="lib/palettes.ts" code={customPalette} />
        <p className="text-sm text-muted-foreground">
          In a consuming app, paste the generated block from{" "}
          <code className="font-mono text-[13px] text-foreground">app/palettes.css</code> into your global
          stylesheet and set <code className="font-mono text-[13px] text-foreground">data-palette</code> on{" "}
          <code className="font-mono text-[13px] text-foreground">&lt;html&gt;</code>.
        </p>
      </DocSection>
    </article>
  )
}
