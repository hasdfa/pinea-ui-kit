import Link from "next/link"
import { ArrowUpRightIcon, CalendarIcon, ChartNoAxesColumnIcon, TreePineIcon } from "lucide-react"

import { AerialMap, MapCanvas, MapZone } from "@/components/ui/aerial-map"
import { BarChart } from "@/components/ui/bar-chart"
import { Gauge } from "@/components/ui/gauge"
import { GlassTabs, GlassTabsList, GlassTabsTrigger } from "@/components/ui/glass-tabs"
import { GlassToast } from "@/components/ui/glass-toast"
import { MapPin } from "@/components/ui/map-pin"
import { MessageList, MessageListItem } from "@/components/ui/message-list"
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
import { docs } from "@/lib/generated/docs"
import { categoryOrder } from "@/lib/nav"
import { cn } from "@/lib/utils"

const orders = [
  { label: "Oct", value: 1300 },
  { label: "Nov", value: 3300 },
  { label: "Dec", value: 4200 },
  { label: "Jan", value: 300 },
  { label: "Feb", value: 120 },
  { label: "Mar", value: 120 },
  { label: "Apr", value: 200 },
  { label: "May", value: 300 },
  { label: "Jun", value: 450 },
  { label: "Jul", value: 650 },
  { label: "Aug", value: 820 },
  { label: "Sep", value: 1100 },
]

const species = [
  { name: "Nordmann fir", value: 48 },
  { name: "Noble fir", value: 32 },
  { name: "Blue spruce", value: 20 },
]

function BentoCard({
  slug,
  className,
  previewClassName,
  interactive = false,
  children,
}: {
  slug: string
  className?: string
  previewClassName?: string
  /** Lets the preview take pointer and keyboard input above the card link. */
  interactive?: boolean
  children: React.ReactNode
}) {
  const doc = docs.find((d) => d.slug === slug)
  if (!doc) return null

  return (
    <article
      className={cn(
        "group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-surface-1 transition-colors hover:border-foreground/15",
        className
      )}
    >
      <div
        inert={!interactive}
        className={cn(
          "relative isolate flex min-h-56 flex-1 items-center justify-center overflow-hidden p-5",
          interactive && "z-10",
          previewClassName
        )}
      >
        {children}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3.5">
        <div className="min-w-0">
          <h3 className="text-sm font-medium">
            <Link
              href={`/docs/components/${doc.slug}`}
              className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
            >
              {doc.title}
            </Link>
          </h3>
          <p className="truncate text-xs text-muted-foreground">
            {doc.category} · {doc.kind === "kit" ? "Kit" : "Base"}
          </p>
        </div>
        <ArrowUpRightIcon
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-[color,translate] group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      </div>
    </article>
  )
}

export function ComponentBento() {
  const kit = docs.filter((d) => d.kind === "kit").length
  const base = docs.length - kit
  const categories = categoryOrder
    .map((name) => ({ name, count: docs.filter((d) => d.category === name).length }))
    .filter((c) => c.count > 0)

  return (
    <div className="grid grid-flow-dense gap-3 sm:grid-cols-2 lg:grid-cols-6">
      <BentoCard slug="stat-tile" className="lg:col-span-2">
        <StatTile className="w-full max-w-xs">
          <StatTileHeader label="Trees shipped" icon={<TreePineIcon />} />
          <StatTileValue value="12.8" unit="k">
            <StatTileBadge>On track</StatTileBadge>
          </StatTileValue>
          <StatTileChart>
            <Sparkline
              data={[2.1, 2.6, 3.4, 4.1, 5.2, 6.1, 7.0, 7.6, 8.8, 9.5, 10.2, 11.0, 11.6, 12.1, 12.8]}
              label="Trees shipped, thousands"
              className="h-20"
            />
          </StatTileChart>
        </StatTile>
      </BentoCard>

      <BentoCard slug="bar-chart" className="sm:col-span-2 lg:col-span-4" previewClassName="px-4 pt-8 sm:px-6">
        <BarChart data={orders} max={5000} highlightIndex={2} unit="trees" label="Trees ordered per month" />
      </BentoCard>

      <BentoCard slug="gauge" className="lg:col-span-2">
        <Gauge value={91} caption="All stands" aria-label="Grade A rate" className="max-w-48" />
      </BentoCard>

      <BentoCard slug="ring-chart" className="lg:col-span-2">
        <div className="flex items-center gap-6">
          <RingChart data={species} value="840" label="Hectares" className="w-32" />
          <RingChartLegend data={species} />
        </div>
      </BentoCard>

      <BentoCard slug="map-pin" className="lg:col-span-2" previewClassName="p-0">
        <MapCanvas variant="snow" seed={12} className="absolute inset-0 rounded-none">
          <MapZone cx={62} cy={70} rx={20} ry={16} active />
          <MapPin x={30} y={34} name="Stand 04" status="Growing" />
          <MapPin x={62} y={70} name="Stand 07" status="Ready" state="selected" icon={<TreePineIcon />} />
          <MapPin x={76} y={30} name="Stand 02" state="done" />
        </MapCanvas>
      </BentoCard>

      <BentoCard slug="glass-tabs" interactive className="lg:col-span-2">
        <AerialMap variant="snow" seed={3} className="absolute inset-0 -z-10" />
        <GlassTabs defaultValue="tree" className="w-full max-w-xs">
          <GlassTabsList aria-label="Tree details">
            <GlassTabsTrigger value="tree">
              <TreePineIcon />
              Tree
            </GlassTabsTrigger>
            <GlassTabsTrigger value="pickup">
              <CalendarIcon />
              Pickup
            </GlassTabsTrigger>
            <GlassTabsTrigger value="match">
              <ChartNoAxesColumnIcon />
              Match
            </GlassTabsTrigger>
          </GlassTabsList>
        </GlassTabs>
      </BentoCard>

      <BentoCard slug="glass-toast" className="lg:col-span-2">
        <AerialMap variant="snow" seed={18} className="absolute inset-0 -z-10" />
        <GlassToast>Slot locked · Sat 20 Dec</GlassToast>
      </BentoCard>

      <BentoCard slug="segmented-progress" className="lg:col-span-2">
        <div className="w-full max-w-sm space-y-5">
          <div>
            <p className="text-xs text-muted-foreground">Work order WO-0712</p>
            <p className="mt-1 text-lg leading-tight tracking-tight">Stand 07 · Cutting · Crew 2</p>
          </div>
          <SegmentedProgress value={3} segments={4} label="Rows cut 3/4" />
        </div>
      </BentoCard>

      <BentoCard slug="message-list" className="sm:col-span-2 lg:col-span-3">
        <MessageList title="Recent Messages" className="w-full max-w-md">
          <MessageListItem name="Crew 2" initials="C2" tone="accent" preview="Cutting started on Stand 07" time="now" />
          <MessageListItem name="Anna Berg" tone="neutral" preview="Stand 07 is at height, cut it first" time="1h" />
          <MessageListItem name="Weather station" tone="light" preview="Heavy snow from Thursday" time="3h" />
        </MessageList>
      </BentoCard>

      <article className="relative flex min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-border bg-surface-2 p-6 sm:col-span-2 lg:col-span-3">
        <div>
          <h3 className="text-sm text-muted-foreground">The whole catalog</h3>
          <dl className="mt-4 grid grid-cols-3 gap-4">
            {[
              { label: "Components", value: docs.length },
              { label: "Kit originals", value: kit },
              { label: "Restyled base", value: base },
            ].map((s) => (
              <div key={s.label}>
                <dt className="text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
                <dd className="mt-1 text-4xl leading-none font-light tracking-tight tabular-nums sm:text-5xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ul aria-label="Categories" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <li
              key={c.name}
              className="inline-flex h-8 items-center gap-2 rounded-full border border-border bg-surface-1 px-3 text-sm"
            >
              {c.name}
              <span className="text-muted-foreground tabular-nums">{c.count}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/docs/components"
          className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:underline"
        >
          Browse all components
          <ArrowUpRightIcon aria-hidden className="size-4" />
        </Link>
      </article>
    </div>
  )
}
