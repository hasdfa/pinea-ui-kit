"use client"

import { CalendarIcon, ChartNoAxesColumnIcon, CheckIcon, SunIcon, TreePineIcon, UserIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Glass, GlassIconButton } from "@/components/ui/glass"
import { GlassSheet, GlassSheetContent, GlassSheetToggle } from "@/components/ui/glass-sheet"
import { GlassTabs, GlassTabsContent, GlassTabsList, GlassTabsTrigger } from "@/components/ui/glass-tabs"
import { GlassToast, glassToast } from "@/components/ui/glass-toast"
import { HeroCount } from "@/components/ui/hero-count"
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

// Aerial placeholder: snowy clearing fading into frosted treetops. Tokens only,
// positions are seeded so server and client render the same SVG.
function seeded(seed: number) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}
const rnd = seeded(7)
const treetops = Array.from({ length: 70 }, () => {
  const x = rnd() * 390
  const y = 250 + Math.pow(rnd(), 0.7) * 620
  const r = 12 + rnd() * 16
  const spokes = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2 + rnd()
    const len = r * (0.55 + rnd() * 0.45)
    return `M${x.toFixed(1)} ${y.toFixed(1)}L${(x + Math.cos(a) * len).toFixed(1)} ${(y + Math.sin(a) * len).toFixed(1)}`
  })
  return spokes.join("")
})

function AerialBackdrop() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10"
      style={{
        background:
          "linear-gradient(180deg, color-mix(in oklab, var(--foreground) 58%, var(--background)) 0%, color-mix(in oklab, var(--foreground) 30%, var(--background)) 22%, var(--background) 48%)",
      }}
    >
      <svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" className="size-full">
        <path d="M120 236 C 210 228, 250 270, 262 318" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeOpacity="0.8" />
        <circle cx="120" cy="236" r="4" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1.5" />
        {treetops.map((d, i) => (
          <path key={i} d={d} stroke="var(--foreground)" strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
        ))}
      </svg>
    </div>
  )
}

const rowsPhoto = {
  background: [
    "linear-gradient(100deg, transparent 38%, color-mix(in oklab, var(--foreground) 22%, transparent) 46% 54%, transparent 62%)",
    "radial-gradient(ellipse 9% 16% at 50% 60%, color-mix(in oklab, var(--foreground) 30%, transparent), transparent) 0 0 / 54px 70px",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 40%, transparent) 0 1.5px, transparent 2.5px) 0 0 / 13px 11px",
    "linear-gradient(180deg, var(--surface-3), var(--surface-1))",
  ].join(","),
}

export default function PhoneFrameBookPickup() {
  return (
    <PhoneFrame>
      <AerialBackdrop />
      <div className="flex items-start justify-between px-5 pt-14">
        <div>
          <p className="text-sm font-bold tracking-[0.3em]">PINEA</p>
          <p className="text-xs text-foreground/75">Stand 07 · Nordmann fir · Pinea Farm</p>
        </div>
        <div className="flex gap-1.5">
          <GlassIconButton size="sm" aria-label="Display">
            <SunIcon />
          </GlassIconButton>
          <GlassIconButton size="sm" aria-label="Account">
            <UserIcon />
          </GlassIconButton>
        </div>
      </div>
      <HeroCount
        className="mt-6 px-5"
        value={1}
        caption="tree · your match"
        description={
          <>
            <span aria-hidden className="size-2 rounded-full bg-primary" />
            Tagged · No. 0712 · 7.2 ft
          </>
        }
      />

      <div className="absolute inset-x-2 bottom-5 flex flex-col items-center gap-3">
        <GlassToast className="h-12 text-sm [&>span:first-child]:size-8">Slot locked · Sat 20 Dec</GlassToast>
        <GlassSheet className="w-full gap-2 p-2.5">
          <GlassTabs defaultValue="pickup" className="gap-2">
            <GlassTabsList aria-label="Tree details" action={<GlassSheetToggle aria-label="Collapse details" />}>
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
              <GlassTabsContent value="pickup" className="flex flex-col gap-2">
                <MediaCard className="min-h-40 p-3">
                  <MediaCardMedia>
                    <div role="img" aria-label="Snow-covered rows of fir trees" style={rowsPhoto} />
                  </MediaCardMedia>
                  <MediaCardOverlay>
                    <MediaCardBadge className="h-7 text-xs">
                      <TreePineIcon aria-hidden />
                      No. 0712
                    </MediaCardBadge>
                    <MediaCardBadge className="h-7 text-xs">
                      <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                      Slot locked
                    </MediaCardBadge>
                  </MediaCardOverlay>
                  <MediaCardFooter>
                    <MediaCardTitle className="text-lg">Pickup · Sat 20 Dec</MediaCardTitle>
                    <MediaCardDescription className="text-xs">Gate B · 10:00 to 12:00 · netted</MediaCardDescription>
                  </MediaCardFooter>
                </MediaCard>
                <div className="grid grid-cols-[auto_1fr] gap-2">
                  <Glass intensity="subtle" className="relative grid place-items-center px-3 pt-6 pb-3">
                    <span className="absolute -top-2 left-2 rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                      +4% fresher
                    </span>
                    <ProgressRing value={94} caption="fresh" className="size-24 [&_[data-slot=progress-ring-value]]:text-2xl" />
                  </Glass>
                  <MeasureCard label="Cut" className="gap-2 p-3.5">
                    <p className="text-xl leading-tight font-light tracking-tight">
                      Cut <span className="font-semibold">on pickup day</span>
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <p className="text-xs text-muted-foreground">Fresh cut · netted</p>
                      <Button
                        className="h-9 rounded-full px-4 font-semibold"
                        onClick={() => glassToast("Slot locked · Sat 20 Dec")}
                      >
                        Locked <CheckIcon />
                      </Button>
                    </div>
                  </MeasureCard>
                </div>
              </GlassTabsContent>
              <GlassTabsContent value="tree" className="px-2 pb-2">
                <p className="font-semibold">Nordmann fir · No. 0712</p>
                <p className="text-sm text-muted-foreground">7.2 ft · Full shape · 8 yrs</p>
              </GlassTabsContent>
              <GlassTabsContent value="match" className="px-2 pb-2">
                <p className="font-semibold">Best match · Shape 96%</p>
                <p className="text-sm text-muted-foreground">Height 94% · Fullness 88% · Freshness 92%</p>
              </GlassTabsContent>
            </GlassSheetContent>
          </GlassTabs>
        </GlassSheet>
      </div>
    </PhoneFrame>
  )
}
