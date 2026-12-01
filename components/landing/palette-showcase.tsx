"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import {
  CheckIcon,
  FlagIcon,
  GaugeIcon,
  HouseIcon,
  LeafIcon,
  SunIcon,
  TreePineIcon,
  type LucideIcon,
} from "lucide-react"

import { usePalette } from "@/components/docs/palette-switcher"
import { AppLogo } from "@/components/ui/app-logo"
import { Button } from "@/components/ui/button"
import { Gauge } from "@/components/ui/gauge"
import { RingChart, RingChartLegend } from "@/components/ui/ring-chart"
import { SegmentedProgress } from "@/components/ui/segmented-progress"
import { Sparkline } from "@/components/ui/sparkline"
import {
  StatTile,
  StatTileBadge,
  StatTileChart,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"
import { Tabs } from "@/components/ui/tabs"
import { defaultPalette, palettes, type Palette } from "@/lib/palettes"

type Story = {
  brand: string
  icon: LucideIcon
  kpi: { label: string; value: string; unit: string; badge: string; data: number[] }
  gauge: { label: string; value: number; caption: string }
  mix: { title: string; center: string; label: string; data: { name: string; value: number }[] }
  task: { eyebrow: string; title: string; label: string; value: number }
}

const stories: Record<string, Story> = {
  frost: {
    brand: "Pinea",
    icon: TreePineIcon,
    kpi: { label: "Trees shipped", value: "12.8", unit: "k", badge: "On track", data: [2, 3, 3.4, 4.1, 5.2, 6.1, 7, 7.6, 8.8, 9.5, 10.2, 11, 12.1, 12.8] },
    gauge: { label: "Grade A rate", value: 91, caption: "All stands" },
    mix: { title: "Species mix", center: "840", label: "Hectares", data: [{ name: "Nordmann fir", value: 48 }, { name: "Noble fir", value: 32 }, { name: "Blue spruce", value: 20 }] },
    task: { eyebrow: "Work order WO-0712", title: "Stand 07 · Cutting · Crew 2", label: "Rows cut 3/4", value: 3 },
  },
  fairway: {
    brand: "Fairo",
    icon: FlagIcon,
    kpi: { label: "Rounds booked", value: "214", unit: "today", badge: "Rising", data: [120, 132, 128, 150, 162, 158, 171, 180, 176, 190, 198, 205, 214] },
    gauge: { label: "Green moisture", value: 78, caption: "All greens" },
    mix: { title: "Tee times", center: "18", label: "Holes", data: [{ name: "Front nine", value: 46 }, { name: "Back nine", value: 38 }, { name: "Range", value: 16 }] },
    task: { eyebrow: "Task T-0418", title: "Green 12 · Syringing · Crew 1", label: "Greens done 2/4", value: 2 },
  },
  canopy: {
    brand: "Silvae",
    icon: LeafIcon,
    kpi: { label: "CO₂ captured", value: "12.8", unit: "kt", badge: "On track", data: [1.2, 2, 2.9, 3.5, 4.8, 5.6, 6.9, 7.4, 8.6, 9.9, 10.7, 11.8, 12.8] },
    gauge: { label: "Survival rate", value: 91, caption: "All plots" },
    mix: { title: "Forest mix", center: "840", label: "Hectares", data: [{ name: "Native forest", value: 48 }, { name: "Agroforestry", value: 32 }, { name: "Riparian buffer", value: 20 }] },
    task: { eyebrow: "Field order FO-0712", title: "Plot 07 · Drip line · Team 2", label: "Lines running 3/4", value: 3 },
  },
  ember: {
    brand: "Hearth",
    icon: HouseIcon,
    kpi: { label: "Energy today", value: "18.4", unit: "kWh", badge: "Below avg", data: [3, 2.6, 2.2, 2.4, 4.8, 7.2, 8, 9.1, 11.6, 13.9, 15.2, 17.1, 18.4] },
    gauge: { label: "Comfort", value: 86, caption: "Whole home" },
    mix: { title: "Heating by room", center: "21°", label: "Average", data: [{ name: "Living room", value: 46 }, { name: "Kitchen", value: 30 }, { name: "Bedrooms", value: 24 }] },
    task: { eyebrow: "Scene", title: "Evening · Lights dim · 3 rooms", label: "Rooms set 3/4", value: 3 },
  },
  sand: {
    brand: "Hearth",
    icon: SunIcon,
    kpi: { label: "Solar today", value: "9.6", unit: "kWh", badge: "Rising", data: [0, 0.2, 0.8, 1.6, 2.9, 4.1, 5.4, 6.6, 7.5, 8.4, 9, 9.4, 9.6] },
    gauge: { label: "Battery", value: 74, caption: "Charging" },
    mix: { title: "Usage by room", center: "6.2", label: "kWh", data: [{ name: "Kitchen", value: 44 }, { name: "Office", value: 34 }, { name: "Laundry", value: 22 }] },
    task: { eyebrow: "Routine", title: "Morning · Blinds up · 4 rooms", label: "Rooms set 4/4", value: 4 },
  },
}

const swatches = [
  { token: "background", className: "bg-background" },
  { token: "surface-2", className: "bg-surface-2" },
  { token: "track", className: "bg-track" },
  { token: "primary-deep", className: "bg-primary-deep" },
  { token: "primary", className: "bg-primary" },
  { token: "primary-soft", className: "bg-primary-soft" },
] as const

export function PaletteShowcase() {
  const [value, setValue] = React.useState(defaultPalette)

  return (
    <Tabs value={value} onValueChange={(v) => setValue(String(v))} className="gap-4">
      <TabsPrimitive.List
        aria-label="Palettes"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {palettes.map((p) => (
          <TabsPrimitive.Tab
            key={p.name}
            value={p.name}
            data-palette={p.name}
            className="flex w-48 shrink-0 flex-col items-start gap-4 rounded-2xl border border-border bg-background p-3.5 text-left text-foreground outline-none transition-[border-color,box-shadow] hover:border-foreground/20 focus-visible:ring-3 focus-visible:ring-ring/50 data-active:border-primary data-active:shadow-[0_0_0_1px_var(--primary),0_12px_32px_-16px_var(--primary)] lg:w-auto"
          >
            <span aria-hidden className="flex -space-x-1">
              {["bg-surface-3", "bg-primary-deep", "bg-primary", "bg-primary-soft"].map((c) => (
                <span key={c} className={`size-4 rounded-full ring-2 ring-background ${c}`} />
              ))}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium">{p.label}</span>
              <span className="block truncate text-xs text-muted-foreground">{p.product}</span>
            </span>
          </TabsPrimitive.Tab>
        ))}
      </TabsPrimitive.List>

      {palettes.map((p) => (
        <TabsPrimitive.Panel
          key={p.name}
          value={p.name}
          data-palette={p.name}
          className="overflow-hidden rounded-3xl border border-border bg-background text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <PalettePreview palette={p} story={stories[p.name] ?? stories.frost} />
        </TabsPrimitive.Panel>
      ))}
    </Tabs>
  )
}

function PalettePreview({ palette, story }: { palette: Palette; story: Story }) {
  const { palette: sitePalette, setPalette } = usePalette()
  const Icon = story.icon
  const isSite = sitePalette === palette.name

  return (
    <div className="space-y-3 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-1">
        <div className="flex min-w-0 items-center gap-3">
          <AppLogo size="sm" name={story.brand} icon={<Icon />} />
          <span className="truncate text-sm text-muted-foreground">
            {palette.product.split(" · ")[1]} · {palette.mode}
          </span>
        </div>
        <Button
          size="sm"
          variant={isSite ? "ghost" : "secondary"}
          aria-pressed={isSite}
          onClick={() => setPalette(palette.name)}
        >
          {isSite ? <CheckIcon data-icon="inline-start" /> : null}
          {isSite ? "Site palette" : `Use ${palette.label} on this site`}
        </Button>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <StatTile>
          <StatTileHeader label={story.kpi.label} icon={<Icon />} />
          <StatTileValue value={story.kpi.value} unit={story.kpi.unit}>
            <StatTileBadge>{story.kpi.badge}</StatTileBadge>
          </StatTileValue>
          <StatTileChart>
            <Sparkline data={story.kpi.data} label={story.kpi.label} className="h-20" />
          </StatTileChart>
        </StatTile>

        <StatTile>
          <StatTileHeader label={story.gauge.label} icon={<GaugeIcon />} />
          <Gauge
            value={story.gauge.value}
            caption={story.gauge.caption}
            aria-label={`${story.gauge.label}, ${story.gauge.caption}`}
            className="mx-auto max-w-44"
          />
        </StatTile>

        <StatTile>
          <StatTileHeader label={story.mix.title} />
          <div className="flex items-center justify-between gap-4">
            <RingChart data={story.mix.data} value={story.mix.center} label={story.mix.label} className="w-28" />
            <RingChartLegend data={story.mix.data} />
          </div>
        </StatTile>

        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-surface-1 p-4 md:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{story.task.eyebrow}</p>
              <p className="mt-1 text-lg leading-tight tracking-tight">{story.task.title}</p>
            </div>
            {/* Shows the button styles only; not real actions. */}
            <div aria-hidden className="flex gap-2">
              <Button size="sm" variant="outline" tabIndex={-1}>
                Details
              </Button>
              <Button size="sm" tabIndex={-1}>
                Dispatch
              </Button>
            </div>
          </div>
          <SegmentedProgress value={story.task.value} segments={4} label={story.task.label} />
        </div>

        <ul aria-label={`${palette.label} tokens`} className="grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-2xl border border-border bg-surface-1 p-4 sm:grid-cols-3 md:grid-cols-2">
          {swatches.map((s) => (
            <li key={s.token} className="flex min-w-0 items-center gap-2.5">
              <span aria-hidden className={`size-6 shrink-0 rounded-lg ring-1 ring-foreground/10 ${s.className}`} />
              <span className="min-w-0">
                <span className="block truncate text-xs">{s.token}</span>
                <span className="block font-mono text-[11px] text-muted-foreground uppercase">
                  {palette.vars[s.token]}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
