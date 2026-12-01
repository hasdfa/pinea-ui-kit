"use client"

import * as React from "react"
import {
  CalendarIcon,
  ChartNoAxesColumnIcon,
  CheckIcon,
  CircleDotIcon,
  RotateCcwIcon,
  RotateCwIcon,
  SnowflakeIcon,
  SparklesIcon,
  SunIcon,
  TargetIcon,
  TreePineIcon,
  UserIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { AerialMap, MapCanvas, MapRoute, type MapPoint } from "@/components/ui/aerial-map"
import { Button } from "@/components/ui/button"
import { Glass, GlassIconButton } from "@/components/ui/glass"
import { GlassCta } from "@/components/ui/glass-cta"
import { GlassSheet, GlassSheetContent, GlassSheetToggle } from "@/components/ui/glass-sheet"
import { GlassTabs, GlassTabsContent, GlassTabsList, GlassTabsTrigger } from "@/components/ui/glass-tabs"
import { GlassToast } from "@/components/ui/glass-toast"
import { HeroCount } from "@/components/ui/hero-count"
import { MapPin } from "@/components/ui/map-pin"
import { MeasureCard } from "@/components/ui/measure-card"
import {
  MediaCard,
  MediaCardBadge,
  MediaCardDescription,
  MediaCardFooter,
  MediaCardMedia,
  MediaCardOverlay,
  MediaCardTitle,
} from "@/components/ui/media-card"
import { PhoneFrame } from "@/components/ui/phone-frame"
import { ProgressRing } from "@/components/ui/progress-ring"
import { ScoreBars } from "@/components/ui/score-bars"
import { StatChip, StatChipGroup } from "@/components/ui/stat-chip"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/* ------------------------------------------------------------------ */
/* Step model                                                          */
/* ------------------------------------------------------------------ */

/** `search` is the landing screen; the other four are the named screens. */
type TreeFinderStep = "search" | "found" | "measured" | "pickup" | "match"
type Tab = "tree" | "pickup" | "match"

const treeFinderSteps = [
  { step: "found", title: "Your tree, found", caption: "From the trail to the right fir" },
  { step: "measured", title: "Every tree, measured", caption: "Height, shape and species" },
  { step: "pickup", title: "Book the pickup", caption: "Cut fresh on the day" },
  { step: "match", title: "Why it matches", caption: "Scored on what matters to you" },
] as const satisfies readonly { step: TreeFinderStep; title: string; caption: string }[]

/** Index into treeFinderSteps; the landing screen belongs to the first step. */
function treeFinderStepIndex(step: TreeFinderStep) {
  return Math.max(0, treeFinderSteps.findIndex((s) => s.step === step))
}

const stepTab: Partial<Record<TreeFinderStep, Tab>> = {
  measured: "tree",
  pickup: "pickup",
  match: "match",
}
const tabStep: Record<Tab, TreeFinderStep> = { tree: "measured", pickup: "pickup", match: "match" }

const scores = [
  { key: "height", label: "Height", chip: "Height", value: 94 },
  { key: "shape", label: "Shape", chip: "Shape", value: 96 },
  { key: "full", label: "Fullness", chip: "Full", value: 88 },
  { key: "fresh", label: "Freshness", chip: "Fresh", value: 92 },
] as const
type SortKey = (typeof scores)[number]["key"]

const MS_TOAST = 2600
const MS_AUTO_ADVANCE = 1500
const ease = "ease-[cubic-bezier(0.32,0.72,0,1)]"

// Map coordinates (% of the tall canvas) for "you" and the matched tree.
const YOU: MapPoint = [27, 26]
const TREE: MapPoint = [60, 35.5]

/* ------------------------------------------------------------------ */
/* Phone                                                               */
/* ------------------------------------------------------------------ */

type TreeFinderProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Controlled step. Omit to let the phone run its own flow. */
  step?: TreeFinderStep
  onStepChange?: (step: TreeFinderStep) => void
  /** false renders a still, inert screen (final values, no timers). */
  interactive?: boolean
}

function TreeFinder({
  step: stepProp,
  onStepChange,
  interactive = true,
  className,
  ...props
}: TreeFinderProps) {
  const [innerStep, setInnerStep] = React.useState<TreeFinderStep>("search")
  const step = stepProp ?? innerStep
  const setStep = React.useCallback(
    (next: TreeFinderStep) => {
      if (stepProp === undefined) setInnerStep(next)
      onStepChange?.(next)
    },
    [stepProp, onStepChange]
  )

  const [lastTab, setLastTab] = React.useState<Tab>("tree")
  const [locked, setLocked] = React.useState(!interactive)
  const [reserved, setReserved] = React.useState(false)
  const [sort, setSort] = React.useState<SortKey>("shape")
  const [toast, setToast] = React.useState<{ id: number; text: string; icon?: React.ReactNode } | null>(null)
  const autoAdvance = React.useRef(false)

  const searching = step === "search"
  const sheetOpen = stepTab[step] !== undefined
  const tab = stepTab[step] ?? lastTab

  const showToast = (text: string, icon?: React.ReactNode) => setToast({ id: Date.now(), text, icon })

  React.useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), MS_TOAST)
    return () => window.clearTimeout(t)
  }, [toast])

  // After "Find my tree", give the countdown and route a beat, then raise the sheet.
  React.useEffect(() => {
    if (step !== "found" || !autoAdvance.current) {
      autoAdvance.current = false
      return
    }
    const t = window.setTimeout(() => {
      autoAdvance.current = false
      setStep("measured")
    }, MS_AUTO_ADVANCE)
    return () => window.clearTimeout(t)
  }, [step, setStep])

  const staticToast = interactive
    ? null
    : step === "pickup"
      ? { id: 0, text: "Slot locked · Sat 20 Dec", icon: undefined }
      : step === "match"
        ? { id: 0, text: "Best match · Shape 96%", icon: undefined }
        : null
  const visibleToast = toast ?? staticToast

  const sortIndex = scores.findIndex((s) => s.key === sort)

  return (
    <PhoneFrame
      data-tone={sheetOpen ? "dark" : "snow"}
      inert={!interactive}
      className={cn(
        // PhoneFrame has no status-bar tone prop; flip its text when it sits on snow.
        "[&>[data-slot=phone-frame-screen]>:nth-last-child(2)]:transition-colors [&>[data-slot=phone-frame-screen]>:nth-last-child(2)]:duration-500",
        "data-[tone=snow]:[&>[data-slot=phone-frame-screen]>:nth-last-child(2)]:text-background",
        className
      )}
      {...props}
    >
      {/* Terrain: a tall map that pans up as the sheet rises. */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 -z-10 h-[1100px] transition-transform duration-700 motion-reduce:transition-none",
          ease,
          sheetOpen && "-translate-y-[250px]"
        )}
      >
        <MapCanvas variant="snow" seed={7} className="size-full rounded-none">
          <Snowfield />
          <MapRoute
            key={searching ? "search" : "found"}
            from={YOU}
            to={TREE}
            bend={-0.32}
            dashed={searching}
            active={!searching}
            className={cn(
              searching
                ? "opacity-70"
                : "[&_path]:[stroke-dasharray:100] motion-safe:[&_path]:animate-[tf-draw_1100ms_cubic-bezier(0.32,0.72,0,1)_200ms_backwards]"
            )}
          />
          <span
            aria-hidden
            className="absolute size-3.5 -translate-1/2 rounded-full border-[3px] border-foreground bg-background shadow-[0_0_0_1px_var(--background)]"
            style={{ left: `${YOU[0]}%`, top: `${YOU[1]}%` }}
          />
          <MapPin
            x={TREE[0]}
            y={TREE[1]}
            name="Stand 07"
            state={sheetOpen ? "default" : "done"}
            icon={
              <span className="-ml-1.5 flex size-5.5 items-center justify-center rounded-full bg-primary [&_svg]:size-3 [&_svg]:text-primary-foreground!">
                <TreePineIcon />
              </span>
            }
            className="[&>span:first-child]:pl-1.5 [&>span:first-child]:transition-colors [&>span:first-child]:duration-500"
          />
          <Glass
            intensity="strong"
            className={cn(
              "absolute -translate-y-1/2 rounded-full px-2.5 py-1 text-sm font-semibold tabular-nums transition-[opacity,scale] duration-500 motion-reduce:transition-none",
              searching ? "scale-90 opacity-0" : "scale-100 opacity-100 delay-700"
            )}
            style={{ left: `calc(${TREE[0]}% + 14px)`, top: `calc(${TREE[1]}% + 10px)` }}
          >
            7.2 <span className="text-xs font-normal text-muted-foreground">ft</span>
          </Glass>
        </MapCanvas>
      </div>
      <style href="tree-finder" precedence="pinea">
        {"@keyframes tf-draw{from{stroke-dashoffset:100}}"}
      </style>

      {/* Header and hero sit on the snowfield, so they use inverted text. */}
      <div
        className={cn(
          "px-5 pt-14 text-background transition-[opacity,translate] duration-500 motion-reduce:transition-none",
          ease,
          sheetOpen && "pointer-events-none -translate-y-6 opacity-0"
        )}
        inert={sheetOpen}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-bold tracking-[0.3em]">PINEA</p>
            <p className="truncate text-xs text-background/75">Stand 07 · Nordmann fir · Pinea Farm</p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <GlassIconButton size="sm" aria-label="Display" className="text-background">
              <SunIcon />
            </GlassIconButton>
            <GlassIconButton size="sm" aria-label="Account" className="text-background">
              <UserIcon />
            </GlassIconButton>
          </div>
        </div>
        <div className="mt-8 [&_[data-slot=hero-count-description]]:text-background/80 [&_p>span+span]:text-background/70"
        >
          {searching ? (
            <HeroCount
              key="search"
              value={82}
              from={interactive ? 0 : 82}
              caption="trees in range"
              description="7 ft and up · Grade A"
            />
          ) : (
            <HeroCount
              key="found"
              value={1}
              from={interactive ? 82 : 1}
              duration={1100}
              caption="tree · your match"
              description={
                <>
                  <span aria-hidden className="size-2 rounded-full bg-primary-deep" />
                  Tagged · No. 0712 · 7.2 ft
                </>
              }
              className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
            />
          )}
        </div>
      </div>

      {/* Landing call to action. */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-9 flex justify-center px-6 transition-[opacity,translate] duration-500 motion-reduce:transition-none",
          ease,
          !searching && "pointer-events-none translate-y-6 opacity-0"
        )}
        inert={!searching}
      >
        <GlassCta
          count={82}
          progress={72}
          title="Find my tree"
          subtitle="In range · Stand 07"
          onClick={() => {
            autoAdvance.current = true
            setStep("found")
          }}
        />
      </div>

      {/* Toast and bottom sheet. */}
      <div
        className={cn(
          "absolute inset-x-2 bottom-5 flex flex-col items-center gap-3 transition-[opacity,translate] duration-600 motion-reduce:transition-none",
          ease,
          searching && "pointer-events-none translate-y-[calc(100%+2rem)] opacity-0"
        )}
        inert={searching}
      >
        <div aria-live="polite" className="flex min-h-12 items-end justify-center">
          {visibleToast ? (
            <GlassToast
              key={visibleToast.id}
              icon={visibleToast.icon}
              role={undefined}
              className="h-12 text-sm motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:slide-in-from-bottom-3 motion-safe:duration-300 [&>span:first-child]:size-8"
            >
              {visibleToast.text}
            </GlassToast>
          ) : null}
        </div>
        <GlassSheet
          open={sheetOpen}
          onOpenChange={(open) => {
            if (open) {
              setStep(tabStep[tab])
            } else {
              setLastTab(tab)
              setStep("found")
            }
          }}
          className="w-full gap-2 p-2.5"
        >
          <GlassTabs
            value={tab}
            onValueChange={(value: Tab) => {
              setLastTab(value)
              if (value === "match" && step !== "match") {
                showToast("Best match · Shape 96%", <SparklesIcon />)
              }
              setStep(tabStep[value])
            }}
            className="gap-2"
          >
            <GlassTabsList
              aria-label="Tree details"
              action={<GlassSheetToggle aria-label={sheetOpen ? "Collapse details" : "Expand details"} />}
            >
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
            <GlassSheetContent>
              <GlassTabsContent value="tree" className="flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <NearbyCard onLocate={() => showToast("No. 0712 · 40 m ahead", <TargetIcon />)} />
                  <HeightCard animate={interactive} />
                </div>
                <StatChipGroup>
                  <StatChip icon={<TreePineIcon />} value="Nordmann" label="Species" className={chip} />
                  <StatChip icon={<CircleDotIcon />} value="Full" label="Shape" className={chip} />
                  <StatChip icon={<RotateCwIcon />} value="8 yrs" label="Age" className={chip} />
                  <StatChip icon={<SnowflakeIcon />} value="−6°C" label="Frost" className={chip} />
                </StatChipGroup>
              </GlassTabsContent>

              <GlassTabsContent value="pickup" className="flex flex-col gap-2">
                <MediaCard className="min-h-40 p-3">
                  <MediaCardMedia>
                    <div role="img" aria-label="Snow-covered rows of fir trees by Gate B">
                      <AerialMap variant="snow" seed={21} className="scale-150" />
                    </div>
                  </MediaCardMedia>
                  <MediaCardOverlay>
                    <MediaCardBadge className="h-7 text-xs">
                      <TreePineIcon aria-hidden />
                      No. 0712
                    </MediaCardBadge>
                    <MediaCardBadge className="h-7 text-xs">
                      <span
                        aria-hidden
                        className={cn("size-1.5 rounded-full", locked ? "bg-primary" : "bg-foreground/50")}
                      />
                      {locked ? "Slot locked" : "Slot held · 10 min"}
                    </MediaCardBadge>
                  </MediaCardOverlay>
                  <MediaCardFooter>
                    <MediaCardTitle className="text-lg">Pickup · Sat 20 Dec</MediaCardTitle>
                    <MediaCardDescription className="text-xs">Gate B · 10:00 to 12:00 · netted</MediaCardDescription>
                  </MediaCardFooter>
                </MediaCard>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                  <Glass intensity="subtle" className="relative grid place-items-center px-3 pt-6 pb-3">
                    <span className="absolute -top-2 left-2 rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                      +4% fresher
                    </span>
                    <ProgressRing
                      value={94}
                      caption="fresh"
                      className="size-24 [&_[data-slot=progress-ring-value]]:text-2xl"
                    />
                  </Glass>
                  <MeasureCard label="Cut" className="gap-2 p-3.5">
                    <p className="text-xl leading-tight font-light tracking-tight">
                      Cut <span className="font-semibold">on pickup day</span>
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <p className="min-w-0 truncate text-xs text-muted-foreground">Fresh cut · netted</p>
                      <Button
                        variant={locked ? "default" : "inverse"}
                        aria-pressed={locked}
                        className="h-9 rounded-full px-4 font-semibold"
                        onClick={() => {
                          if (!locked) showToast("Slot locked · Sat 20 Dec")
                          setLocked(!locked)
                        }}
                      >
                        {locked ? (
                          <>
                            Locked <CheckIcon data-icon="inline-end" />
                          </>
                        ) : (
                          "Lock slot"
                        )}
                      </Button>
                    </div>
                  </MeasureCard>
                </div>
              </GlassTabsContent>

              <GlassTabsContent value="match" className="flex flex-col gap-2">
                <Glass intensity="subtle" className="flex flex-col gap-4 p-4">
                  <ScoreBars
                    items={scores.map(({ label, value }) => ({ label, value }))}
                    highlightIndex={sortIndex}
                    label="Why this tree"
                    summary={sort === "shape" ? "Best: shape" : `Sorted by ${scores[sortIndex].chip.toLowerCase()}`}
                  />
                  <div className="flex flex-col gap-2 border-t border-glass-border pt-3">
                    <span className={eyebrow}>Sort by</span>
                    <ToggleGroup
                      size="sm"
                      spacing={1}
                      value={[sort]}
                      onValueChange={(value: string[]) => {
                        const next = scores.find((s) => s.key === value[0])
                        if (next) setSort(next.key)
                      }}
                      aria-label="Sort trees by"
                    >
                      {scores.map((s) => (
                        <ToggleGroupItem key={s.key} value={s.key} className="not-data-pressed:bg-glass">
                          {s.chip}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>
                </Glass>
                <Glass intensity="subtle" className="flex items-center justify-between gap-3 py-3 pr-3 pl-4">
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className={eyebrow}>Order</span>
                    <span className="truncate text-sm text-foreground/80">No. 0712 · Sat 20 Dec</span>
                  </div>
                  <Button
                    size="lg"
                    variant={reserved ? "default" : "inverse"}
                    aria-pressed={reserved}
                    className="font-semibold"
                    onClick={() => {
                      if (!reserved) showToast("Tree reserved · No. 0712")
                      setReserved(!reserved)
                    }}
                  >
                    {reserved ? (
                      <>
                        Reserved <CheckIcon data-icon="inline-end" />
                      </>
                    ) : (
                      "Reserve tree"
                    )}
                  </Button>
                </Glass>
              </GlassTabsContent>
            </GlassSheetContent>
          </GlassTabs>
        </GlassSheet>
      </div>
    </PhoneFrame>
  )
}

const chip = "[&>span:nth-child(2)]:text-xs"
const eyebrow = "text-xs tracking-[0.16em] text-muted-foreground uppercase"

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

/** Snowy clearing over the top of the map, in tokens so it inverts on light palettes. */
function Snowfield() {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{
        background: [
          "linear-gradient(158deg, transparent 22%, color-mix(in oklab, var(--foreground) 30%, transparent) 27%, transparent 33%)",
          "linear-gradient(180deg, color-mix(in oklab, var(--foreground) 80%, var(--background)) 0%, color-mix(in oklab, var(--foreground) 68%, var(--background)) 16%, color-mix(in oklab, var(--foreground) 30%, transparent) 30%, transparent 42%)",
        ].join(","),
      }}
    />
  )
}

function NearbyCard({ onLocate }: { onLocate: () => void }) {
  return (
    <MediaCard className="min-h-36 p-3">
      <MediaCardMedia>
        <div className="relative">
          <AerialMap variant="snow" seed={12} className="scale-[1.8]" />
          {/* Ring of tagged neighbours around the match. */}
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
            <ellipse
              cx="56"
              cy="50"
              rx="20"
              ry="13"
              fill="color-mix(in oklab, var(--primary) 12%, transparent)"
              stroke="var(--primary)"
              strokeOpacity="0.6"
              strokeDasharray="2 2"
              vectorEffect="non-scaling-stroke"
            />
            {Array.from({ length: 9 }, (_, i) => {
              const a = (i / 9) * Math.PI * 2 + 0.4
              return (
                <circle
                  key={i}
                  cx={(56 + Math.cos(a) * 20).toFixed(2)}
                  cy={(50 + Math.sin(a) * 13).toFixed(2)}
                  r="2.2"
                  fill="var(--foreground)"
                  stroke="var(--background)"
                  strokeOpacity="0.5"
                />
              )
            })}
            <circle cx="56" cy="50" r="3.6" fill="var(--primary)" stroke="var(--foreground)" strokeWidth="1" />
          </svg>
        </div>
      </MediaCardMedia>
      <MediaCardOverlay className="justify-end">
        <GlassIconButton variant="accent" size="sm" aria-label="Locate No. 0712" onClick={onLocate}>
          <TargetIcon />
        </GlassIconButton>
      </MediaCardOverlay>
      <MediaCardFooter>
        <MediaCardTitle className="text-base">Nearby</MediaCardTitle>
        <MediaCardDescription className="text-xs">No. 0712 · best match</MediaCardDescription>
      </MediaCardFooter>
    </MediaCard>
  )
}

const FROM_FT = 1.3
const TO_FT = 7.2

/** Height that "measures" from 1.3 to 7.2 ft each time the Tree tab opens. */
function HeightCard({ animate }: { animate: boolean }) {
  const [t, setT] = React.useState(animate ? 0 : 1)

  React.useEffect(() => {
    if (!animate) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    let start = 0
    const tick = (now: number) => {
      if (reduce) {
        setT(1)
        return
      }
      start ||= now + 250 // let the sheet settle first
      const p = Math.min(1, Math.max(0, (now - start) / 1600))
      setT(p)
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [animate])

  const eased = 1 - Math.pow(1 - t, 3)
  const done = t >= 1
  return (
    <MeasureCard
      label="Height"
      value={(FROM_FT + (TO_FT - FROM_FT) * eased).toFixed(1)}
      unit="ft"
      progress={18 + 72 * eased}
      caption={
        <span className="flex items-center gap-1.5">
          {done ? null : <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />}
          {done ? "Fits ceilings up to 8 ft" : "Measuring from the drone"}
        </span>
      }
      aria-busy={!done}
      className="gap-2 p-3 [&_[data-slot=measure-card-value]]:text-4xl [&>p:last-child]:text-xs"
      action={
        <GlassIconButton size="sm" className="size-7" aria-label="Frost forecast">
          <SnowflakeIcon />
        </GlassIconButton>
      }
    />
  )
}

/* ------------------------------------------------------------------ */
/* Showcase: step list + live phone + restart                          */
/* ------------------------------------------------------------------ */

/** Left-hand step list wired to the live phone. The list and phone share one step. */
function TreeFinderShowcase({ intro }: { intro: React.ReactNode }) {
  const [step, setStep] = React.useState<TreeFinderStep>("search")
  const [run, setRun] = React.useState(0)
  const current = treeFinderStepIndex(step)

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16">
      <div className="flex flex-col gap-8">
        {intro}
        <ol className="flex flex-col gap-1" aria-label="Flow steps">
          {treeFinderSteps.map((s, i) => {
            const active = i === current
            return (
              <li key={s.step}>
                <button
                  type="button"
                  aria-current={active ? "step" : undefined}
                  onClick={() => setStep(s.step)}
                  className={cn(
                    "group flex w-full items-center gap-4 rounded-2xl px-3 py-2.5 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                    active ? "bg-surface-2" : "hover:bg-surface-1"
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-full text-sm font-medium tabular-nums transition-colors",
                      active ? "bg-primary text-primary-foreground" : "bg-surface-3 text-muted-foreground"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className={cn("font-medium", active ? "text-foreground" : "text-foreground/80")}>
                      {s.title}
                    </span>
                    <span className="truncate text-sm text-muted-foreground">{s.caption}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          {/* Soft glow behind the device, like the poster. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-24 -z-10 rounded-full opacity-60 blur-3xl"
            style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--primary-deep) 35%, transparent), transparent)" }}
          />
          <TreeFinder
            key={run}
            step={step}
            onStepChange={setStep}
            className="max-sm:[zoom:0.88] lg:[@media(max-height:900px)]:[zoom:0.84] lg:[@media(max-height:760px)]:[zoom:0.72]"
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setRun((r) => r + 1)
            setStep("search")
          }}
        >
          <RotateCcwIcon data-icon="inline-start" />
          Restart
        </Button>
      </div>
    </div>
  )
}

export { TreeFinder, TreeFinderShowcase, treeFinderSteps, treeFinderStepIndex, type TreeFinderStep, type TreeFinderProps }
