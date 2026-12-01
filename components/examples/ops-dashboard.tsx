"use client"

import * as React from "react"
import {
  ArrowUpRightIcon,
  AxeIcon,
  BarChart3Icon,
  DropletIcon,
  EyeOffIcon,
  FlagIcon,
  GaugeIcon,
  LayoutGridIcon,
  LeafIcon,
  MapIcon,
  MessageSquareIcon,
  MoreVerticalIcon,
  RotateCcwIcon,
  SlidersHorizontalIcon,
  SproutIcon,
  TreePineIcon,
  TriangleAlertIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react"

import {
  AerialMap,
  MapCanvas,
  MapRoute,
  MapZone,
  type AerialMapVariant,
  type MapPoint,
} from "@/components/ui/aerial-map"
import { AppLogo } from "@/components/ui/app-logo"
import { BarChart, type BarChartDatum } from "@/components/ui/bar-chart"
import { Button } from "@/components/ui/button"
import {
  DetailCard,
  DetailCardFooter,
  DetailCardMedia,
  DetailCardMenu,
  DetailCardMeta,
  DetailCardMetric,
  DetailCardStats,
  DetailCardTitle,
} from "@/components/ui/detail-card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Gauge } from "@/components/ui/gauge"
import { glassToast } from "@/components/ui/glass-toast"
import { LayerToggle, LayerToggleItem } from "@/components/ui/layer-toggle"
import { LollipopChart } from "@/components/ui/lollipop-chart"
import { MapPin, type MapPinState } from "@/components/ui/map-pin"
import { MessageList, MessageListItem, type MessageTone } from "@/components/ui/message-list"
import { NavRail, NavRailItem } from "@/components/ui/nav-rail"
import { NotificationButton } from "@/components/ui/notification-button"
import {
  Panel,
  PanelActions,
  PanelContent,
  PanelDescription,
  PanelHeader,
  PanelTitle,
} from "@/components/ui/panel"
import { RingChart, RingChartLegend } from "@/components/ui/ring-chart"
import { SearchPill } from "@/components/ui/search-pill"
import { SegmentedProgress } from "@/components/ui/segmented-progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkline } from "@/components/ui/sparkline"
import {
  StatTile,
  StatTileBadge,
  StatTileChart,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { UserChip } from "@/components/ui/user-chip"
import { WorkOrderCard } from "@/components/ui/work-order-card"
import { cn } from "@/lib/utils"

// Icons are referenced by name so configs stay plain data that a server page can pass down.
const icons = {
  "tree-pine": TreePineIcon,
  flag: FlagIcon,
  leaf: LeafIcon,
  sprout: SproutIcon,
  users: UsersIcon,
  messages: MessageSquareIcon,
  chart: BarChart3Icon,
  map: MapIcon,
  grid: LayoutGridIcon,
  droplet: DropletIcon,
  alert: TriangleAlertIcon,
  gauge: GaugeIcon,
  axe: AxeIcon,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof icons

function Icon({ name, ...props }: { name: IconName } & React.ComponentProps<LucideIcon>) {
  const Component = icons[name]
  return <Component aria-hidden {...props} />
}

export type ZoneShape = { points: MapPoint[] } | { cx: number; cy: number; rx: number; ry: number }

export type PinDetail = {
  /** Zoomed crop of the same procedural map stands in for a photo. */
  media: { seed: number; zoom?: number }
  badge: { label: string; icon: IconName }
  title: string
  meta: string
  metric: { value: string; trend: string; direction?: "up" | "down" }
  stats: string[]
  action: { label: string; icon: IconName }
  done: {
    /** Pin status once the action ran, e.g. "Cutting". */
    status: string
    /** Footer line, e.g. "Crew 2 · cutting now". */
    label: string
    toast: string
  }
}

export type MapPinConfig = {
  id: string
  name: string
  /** Fallback status when the active layer has no reading. */
  status: string
  /** Percent within the map area. */
  x: number
  y: number
  state?: "muted" | "done"
  /** Status line per layer id, e.g. { height: "7.2 ft" }. */
  readings: Record<string, string>
  zone?: ZoneShape
  detail?: PinDetail
}

type TileBase = { label: string; icon: IconName }
type ValueTile = TileBase & { value: string; unit?: string; badge?: string }

export type OverviewTile =
  | (ValueTile & { kind: "area"; data: number[] })
  | (ValueTile & {
      kind: "lollipop"
      data: number[]
      labels?: string[]
      maxLine: number
      highlightIndex: number
    })
  | (ValueTile & { kind: "line"; data: number[]; activeIndex: number })
  | (TileBase & { kind: "gauge"; value: number; caption: string })

export type BarPeriod = {
  value: string
  label: string
  description: string
  data: BarChartDatum[]
  highlightIndex: number
}

export type DashboardMessage = {
  name: string
  initials?: string
  preview: string
  time: string
  tone?: MessageTone
}

export type OpsDashboardConfig = {
  /** Also applied to <html> while mounted, so portalled popups and toasts match. */
  palette: string
  product: { name: string; icon: IconName; searchPlaceholder: string }
  map: {
    variant: AerialMapVariant
    seed: number
    label: string
    /** Scale bar text, e.g. "200 m". */
    scale?: string
    /** Crew base; a route runs from here to the selected pin. */
    base?: MapPoint
  }
  nav: { label: string; icon: IconName; indicator?: string }[]
  layers: { id: string; label: string }[]
  pins: MapPinConfig[]
  initialPin?: string
  overview: { title: string; tiles: [OverviewTile, OverviewTile, OverviewTile, OverviewTile] }
  mix: {
    title: string
    description: string
    value: string
    caption: string
    data: { name: string; value: number }[]
  }
  bars: { title: string; unit: string; periods: BarPeriod[] }
  workOrder: {
    pinId: string
    eyebrow: string
    title: string
    assignee: { name: string; role: string; initials?: string }
    progressLabel: string
    segments: number
    initial: number
    target: number
  }
  messages: DashboardMessage[]
  user: { name: string; role: string; initials?: string }
  notifications: number
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(reducedMotionQuery)
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false
  )
}

// Popups and toasts portal to <body>, outside the page's [data-palette] scope.
function useDocumentPalette(palette: string) {
  React.useEffect(() => {
    const root = document.documentElement
    const previous = root.dataset.palette
    root.dataset.palette = palette
    return () => {
      let stored: string | null = null
      try {
        stored = localStorage.getItem("pinea-palette")
      } catch {}
      const next = stored ?? previous
      if (next) root.dataset.palette = next
      else delete root.dataset.palette
    }
  }, [palette])
}

function IconAction({
  label,
  children,
  onClick,
}: {
  label: string
  children: React.ReactNode
  onClick?: () => void
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="secondary"
            size="icon"
            aria-label={label}
            onClick={onClick}
            className="border border-border"
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function OverviewTileView({ tile }: { tile: OverviewTile }) {
  const header = <StatTileHeader label={tile.label} icon={<Icon name={tile.icon} />} />
  if (tile.kind === "gauge") {
    return (
      <StatTile className="p-3.5">
        {header}
        <Gauge
          value={tile.value}
          caption={tile.caption}
          aria-label={`${tile.label}, ${tile.caption}`}
          className="mx-auto mt-auto max-w-40 [&_[data-slot=gauge-value]]:text-3xl"
        />
      </StatTile>
    )
  }
  return (
    <StatTile className="gap-2.5 p-3.5">
      {header}
      <StatTileValue value={tile.value} unit={tile.unit} className="flex-wrap gap-y-1.5 [&>p]:text-[1.75rem]">
        {tile.badge ? <StatTileBadge>{tile.badge}</StatTileBadge> : null}
      </StatTileValue>
      {tile.kind === "area" ? (
        <StatTileChart className="-mx-3.5 -mb-3.5 min-h-0">
          <Sparkline data={tile.data} label={tile.label} className="h-14" />
        </StatTileChart>
      ) : tile.kind === "lollipop" ? (
        <StatTileChart className="-mx-3.5 -mb-3.5 min-h-0">
          <LollipopChart
            data={tile.data}
            labels={tile.labels}
            max={tile.maxLine + 0.6}
            maxLine={tile.maxLine}
            highlightIndex={tile.highlightIndex}
            label={tile.label}
            className="h-14"
          />
        </StatTileChart>
      ) : (
        <StatTileChart className="mx-0 mb-0 min-h-0">
          <Sparkline
            data={tile.data}
            variant="line"
            grid
            activeIndex={tile.activeIndex}
            label={tile.label}
            className="h-14"
          />
        </StatTileChart>
      )}
    </StatTile>
  )
}

function MapZoneFor({ zone, active, label }: { zone: ZoneShape; active: boolean; label: string }) {
  return "points" in zone ? (
    <MapZone points={zone.points} active={active} label={label} />
  ) : (
    <MapZone cx={zone.cx} cy={zone.cy} rx={zone.rx} ry={zone.ry} active={active} label={label} />
  )
}

export function OpsDashboard({
  config,
  actions,
}: {
  config: OpsDashboardConfig
  /** Extra controls in the top bar, e.g. links back to the docs. */
  actions?: React.ReactNode
}) {
  const reducedMotion = usePrefersReducedMotion()
  useDocumentPalette(config.palette)

  const [layer, setLayer] = React.useState(config.layers[0]?.id ?? "")
  const [selectedId, setSelectedId] = React.useState<string | null>(config.initialPin ?? null)
  const [doneIds, setDoneIds] = React.useState<Set<string>>(
    () => new Set(config.pins.filter((p) => p.state === "done").map((p) => p.id))
  )
  const [activeNav, setActiveNav] = React.useState(0)
  const [query, setQuery] = React.useState("")
  const [unread, setUnread] = React.useState(config.notifications)
  const [messagesOpen, setMessagesOpen] = React.useState(false)
  const [period, setPeriod] = React.useState(config.bars.periods[0]?.value ?? "")

  const wo = config.workOrder
  const [woValue, setWoValue] = React.useState(wo.initial)
  const [woTarget, setWoTarget] = React.useState(wo.initial)

  // Fill one segment at a time so each one plays its own grow animation.
  React.useEffect(() => {
    if (woValue >= woTarget) return
    const t = window.setTimeout(() => setWoValue((v) => Math.min(v + 1, woTarget)), 420)
    return () => window.clearTimeout(t)
  }, [woValue, woTarget])

  const selected = config.pins.find((p) => p.id === selectedId)
  const selectedDone = selected ? doneIds.has(selected.id) : false
  const activePeriod = config.bars.periods.find((p) => p.value === period) ?? config.bars.periods[0]

  function selectPin(id: string) {
    setSelectedId((current) => (current === id ? null : id))
  }

  function runAction(pin: MapPinConfig) {
    if (!pin.detail) return
    setDoneIds((prev) => new Set(prev).add(pin.id))
    glassToast(pin.detail.done.toast, { icon: <Icon name={pin.detail.action.icon} /> })
    if (pin.id === wo.pinId) {
      setWoTarget(wo.target)
      if (reducedMotion) setWoValue(wo.target)
    }
  }

  function resetPin(pin: MapPinConfig) {
    setDoneIds((prev) => {
      const next = new Set(prev)
      next.delete(pin.id)
      return next
    })
    if (pin.id === wo.pinId) {
      setWoTarget(wo.initial)
      setWoValue(wo.initial)
    }
  }

  function search(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return
    const q = query.trim().toLowerCase()
    if (!q) return
    const match = config.pins.find(
      (p) => p.name.toLowerCase().includes(q) || p.status.toLowerCase().includes(q)
    )
    if (match) {
      setSelectedId(match.id)
      setQuery("")
    } else {
      glassToast(`No match for “${query.trim()}”`, { icon: <Icon name="map" /> })
    }
  }

  const pinState = (pin: MapPinConfig): MapPinState => {
    if (doneIds.has(pin.id)) return "done"
    if (pin.id === selectedId) return "selected"
    return pin.state === "muted" ? "muted" : "default"
  }

  const pinStatus = (pin: MapPinConfig) =>
    doneIds.has(pin.id) && pin.detail ? pin.detail.done.status : (pin.readings[layer] ?? pin.status)

  const recentMessages = config.messages.slice(0, 3)

  return (
    <div
      data-slot="ops-dashboard"
      className="relative isolate flex min-h-full flex-col gap-3 bg-background pb-6 [--col:21rem] lg:block lg:h-full lg:min-h-[44rem] lg:overflow-hidden lg:pb-0 xl:[--col:23rem] 2xl:[--col:25rem]"
    >
      {/* Map: a block on small screens, full-bleed backdrop from lg up. */}
      <MapCanvas
        variant={config.map.variant}
        seed={config.map.seed}
        aria-label={config.map.label}
        role="region"
        className="h-[34rem] max-h-[78svh] min-h-[26rem] rounded-none lg:absolute lg:inset-0 lg:h-auto lg:max-h-none lg:min-h-0"
      >
        <div
          data-slot="map-area"
          className="absolute inset-x-4 top-24 bottom-20 lg:inset-auto lg:top-24 lg:right-[calc(var(--col)+3rem)] lg:bottom-[22rem] lg:left-28"
        >
          {selected?.zone ? (
            <MapZoneFor
              key={selected.id}
              zone={selected.zone}
              active
              label={`${selected.name} boundary`}
            />
          ) : null}
          {selected && config.map.base ? (
            <MapRoute
              from={config.map.base}
              to={[selected.x, selected.y]}
              bend={-0.18}
              active={selectedDone}
              className={cn(!selectedDone && "opacity-60")}
            />
          ) : null}
          {config.pins.map((pin) => {
            const state = pinState(pin)
            return (
              <MapPin
                key={pin.id}
                x={pin.x}
                y={pin.y}
                name={pin.name}
                status={pinStatus(pin)}
                state={state}
                icon={
                  state === "selected" && pin.detail ? (
                    <Icon name={pin.detail.badge.icon} />
                  ) : undefined
                }
                className={cn(state === "done" && pin.id === selectedId && "z-10")}
                aria-label={`${pin.name}, ${pinStatus(pin)}`}
                onClick={() => selectPin(pin.id)}
              />
            )
          })}
        </div>

        <LayerToggle
          aria-label="Map layer"
          value={layer}
          onValueChange={setLayer}
          className="absolute inset-x-4 bottom-4 max-lg:flex-row max-lg:overflow-x-auto max-lg:[scrollbar-width:none] lg:inset-x-auto lg:top-24 lg:right-[calc(var(--col)+2rem)] lg:bottom-auto lg:items-end"
        >
          {config.layers.map((l) => (
            <LayerToggleItem key={l.id} value={l.id} className="shrink-0">
              {l.label}
            </LayerToggleItem>
          ))}
        </LayerToggle>

        {config.map.scale ? (
          <div
            aria-hidden
            className="absolute bottom-[20.5rem] left-28 hidden items-center gap-2 text-xs text-foreground/70 lg:flex"
          >
            <span className="h-1.5 w-20 border-x border-b border-foreground/60" />
            {config.map.scale}
          </div>
        ) : null}
      </MapCanvas>

      {/* Top bar */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-3 lg:left-6 lg:gap-4">
        <AppLogo name={config.product.name} icon={<Icon name={config.product.icon} />} />
        <SearchPill
          placeholder={config.product.searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={search}
          wrapperClassName="hidden w-[22rem] xl:flex 2xl:w-[25rem]"
        />
        {actions}
      </div>

      <div className="absolute top-4 right-4 z-20 flex items-center gap-2.5">
        <NotificationButton
          count={unread}
          onClick={() => {
            if (unread > 0) glassToast(`${unread} alerts marked as read`)
            setUnread(0)
          }}
        />
        <UserChip
          name={config.user.name}
          role={config.user.role}
          initials={config.user.initials}
          className="hidden md:inline-flex"
        />
      </div>

      <NavRail
        aria-label={`${config.product.name} navigation`}
        expandOnHover
        className="absolute top-24 left-4 z-30 hidden lg:block"
      >
        {config.nav.map((item, i) => (
          <NavRailItem
            key={item.label}
            icon={<Icon name={item.icon} />}
            label={item.label}
            indicator={item.indicator}
            active={i === activeNav}
            onClick={() => setActiveNav(i)}
          />
        ))}
      </NavRail>

      {/* Detail card for the selected pin */}
      {selected?.detail ? (
        <DetailCard
          key={selected.id}
          aria-label={`${selected.name} details`}
          className="mx-4 w-auto self-stretch duration-300 ease-out motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 sm:mx-auto sm:w-[22rem] lg:absolute lg:top-24 lg:right-[calc(var(--col)+9rem)] lg:z-20 lg:mx-0 lg:w-[18.5rem] lg:motion-safe:slide-in-from-bottom-0 lg:motion-safe:slide-in-from-right-6 xl:w-[19.5rem]"
        >
          <DetailCardMedia
            className="lg:aspect-[16/6]"
            badge={
              <>
                <Icon name={selected.detail.badge.icon} />
                {selected.detail.badge.label}
              </>
            }
            menu={
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<DetailCardMenu aria-label={`${selected.name} actions`} />}
                />
                <DropdownMenuContent align="end" className="w-auto">
                  {selectedDone ? (
                    <DropdownMenuItem onClick={() => resetPin(selected)}>
                      <RotateCcwIcon />
                      Reset status
                    </DropdownMenuItem>
                  ) : null}
                  <DropdownMenuItem onClick={() => setSelectedId(null)}>
                    <EyeOffIcon />
                    Hide details
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            }
          >
            <AerialMap
              variant={config.map.variant}
              seed={selected.detail.media.seed}
              style={{ scale: selected.detail.media.zoom ?? 1.6 }}
            />
          </DetailCardMedia>
          <DetailCardTitle>{selected.detail.title}</DetailCardTitle>
          <DetailCardMeta>{selected.detail.meta}</DetailCardMeta>
          <DetailCardMetric
            value={selected.detail.metric.value}
            trend={selected.detail.metric.trend}
            direction={selected.detail.metric.direction}
          />
          <DetailCardStats>
            {selected.detail.stats.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </DetailCardStats>
          <DetailCardFooter done={selectedDone ? selected.detail.done.label : undefined}>
            <Button onClick={() => runAction(selected)}>
              <Icon name={selected.detail.action.icon} data-icon="inline-start" />
              {selected.detail.action.label}
            </Button>
          </DetailCardFooter>
        </DetailCard>
      ) : null}

      {/* Right column */}
      <div className="flex flex-col gap-3 px-4 lg:absolute lg:top-[4.5rem] lg:right-4 lg:bottom-4 lg:w-(--col) lg:overflow-y-auto lg:overscroll-contain lg:rounded-3xl lg:px-0 lg:[scrollbar-width:none]">
        <Panel
          variant="raised"
          className="gap-3.5 p-4 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] lg:bg-surface-2/90 lg:backdrop-blur-xl"
        >
          <PanelHeader className="items-center">
            <PanelTitle>{config.overview.title}</PanelTitle>
            <PanelActions>
              <IconAction label={`Open ${config.overview.title.toLowerCase()}`}>
                <ArrowUpRightIcon />
              </IconAction>
            </PanelActions>
          </PanelHeader>
          <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
            {config.overview.tiles.map((tile) => (
              <OverviewTileView key={tile.label} tile={tile} />
            ))}
          </div>
        </Panel>

        <WorkOrderCard
          eyebrow={wo.eyebrow}
          title={wo.title}
          assignee={wo.assignee}
          className="gap-5 p-4 lg:bg-surface-2/90 lg:backdrop-blur-xl [&_h3]:text-lg"
          menu={
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="secondary"
                    size="icon"
                    className="border border-border"
                    aria-label={`${wo.eyebrow} actions`}
                  />
                }
              >
                <MoreVerticalIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-auto">
                <DropdownMenuItem onClick={() => setSelectedId(wo.pinId)}>
                  <MapIcon />
                  Show on map
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    const pin = config.pins.find((p) => p.id === wo.pinId)
                    if (pin) resetPin(pin)
                  }}
                >
                  <RotateCcwIcon />
                  Reset progress
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          }
        >
          <SegmentedProgress
            value={woValue}
            segments={wo.segments}
            label={`${wo.progressLabel} ${woValue}/${wo.segments}`}
          />
        </WorkOrderCard>

        <MessageList
          title="Recent Messages"
          className="gap-2 p-4 lg:bg-surface-2/90 lg:backdrop-blur-xl"
          action={
            <button type="button" onClick={() => setMessagesOpen(true)} className="outline-none focus-visible:underline">
              View all
            </button>
          }
        >
          {recentMessages.map((m) => (
            <MessageListItem
              key={m.name + m.time}
              name={m.name}
              initials={m.initials}
              preview={m.preview}
              time={m.time}
              tone={m.tone}
              className="[&_[data-slot=avatar]]:size-10"
            />
          ))}
        </MessageList>
      </div>

      {/* Bottom analytics */}
      <div className="grid gap-3 px-4 md:grid-cols-2 lg:absolute lg:right-[calc(var(--col)+2rem)] lg:bottom-4 lg:left-4 lg:grid-cols-[minmax(17rem,4fr)_minmax(0,8fr)] lg:px-0">
        <Panel className="shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] lg:bg-surface-1/90 lg:backdrop-blur-xl">
          <PanelHeader>
            <div>
              <PanelTitle>{config.mix.title}</PanelTitle>
              <PanelDescription>{config.mix.description}</PanelDescription>
            </div>
          </PanelHeader>
          <PanelContent className="my-auto flex items-center justify-between gap-4">
            <RingChart
              data={config.mix.data}
              value={config.mix.value}
              label={config.mix.caption}
              className="w-32 xl:w-40"
            />
            <RingChartLegend data={config.mix.data} />
          </PanelContent>
        </Panel>

        <Panel className="shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] lg:bg-surface-1/90 lg:backdrop-blur-xl">
          <PanelHeader>
            <div className="min-w-0">
              <PanelTitle>{config.bars.title}</PanelTitle>
              <PanelDescription className="truncate">{activePeriod?.description}</PanelDescription>
            </div>
            <PanelActions>
              <Select
                items={config.bars.periods.map((p) => ({ value: p.value, label: p.label }))}
                value={period}
                onValueChange={(v) => {
                  if (typeof v === "string") setPeriod(v)
                }}
              >
                <SelectTrigger size="sm" aria-label="Period">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {config.bars.periods.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className="hidden sm:contents">
                <IconAction label="Filters">
                  <SlidersHorizontalIcon />
                </IconAction>
              </span>
              <IconAction label={`Open ${config.bars.title.toLowerCase()}`}>
                <ArrowUpRightIcon />
              </IconAction>
            </PanelActions>
          </PanelHeader>
          {activePeriod ? (
            <PanelContent>
              <BarChart
                key={activePeriod.value}
                data={activePeriod.data}
                highlightIndex={activePeriod.highlightIndex}
                yTicks={[0, 500, 1000, 2000, 3000, 4000, 5000]}
                max={5000}
                interactive
                unit={config.bars.unit}
                label={`${config.bars.title}: ${activePeriod.description}`}
                className="-mt-3 [&_[data-slot=bar-chart-plot]]:h-36 [&_[data-slot=bar-chart-y-axis]]:h-36"
              />
            </PanelContent>
          ) : null}
        </Panel>
      </div>

      <Dialog open={messagesOpen} onOpenChange={setMessagesOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Messages</DialogTitle>
            <DialogDescription>
              {config.messages.length} conversations from crews, leads and sensors.
            </DialogDescription>
          </DialogHeader>
          <ul className="-mx-2 flex flex-col">
            {config.messages.map((m) => (
              <MessageListItem
                key={m.name + m.time}
                name={m.name}
                initials={m.initials}
                preview={m.preview}
                time={m.time}
                tone={m.tone}
              />
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  )
}

