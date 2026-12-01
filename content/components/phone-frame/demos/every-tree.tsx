import {
  CalendarIcon,
  ChartNoAxesColumnIcon,
  CircleDotIcon,
  RotateCwIcon,
  SnowflakeIcon,
  TargetIcon,
  TreePineIcon,
} from "lucide-react"

import { Glass, GlassIconButton } from "@/components/ui/glass"
import { GlassSheet, GlassSheetContent, GlassSheetToggle } from "@/components/ui/glass-sheet"
import { GlassTabs, GlassTabsContent, GlassTabsList, GlassTabsTrigger } from "@/components/ui/glass-tabs"
import { HeroCount } from "@/components/ui/hero-count"
import { MeasureCard } from "@/components/ui/measure-card"
import {
  MediaCard,
  MediaCardDescription,
  MediaCardFooter,
  MediaCardMedia,
  MediaCardOverlay,
  MediaCardTitle,
} from "@/components/ui/media-card"
import { PhoneFrame } from "@/components/ui/phone-frame"
import { StatChip, StatChipGroup } from "@/components/ui/stat-chip"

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

const nearbyPhoto = {
  background: [
    "radial-gradient(ellipse 30% 24% at 62% 58%, color-mix(in oklab, var(--foreground) 35%, transparent), transparent 70%)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 35%, transparent) 0 1.5px, transparent 2.5px) 0 0 / 17px 17px",
    "linear-gradient(160deg, var(--surface-3), var(--surface-1))",
  ].join(","),
}

export default function PhoneFrameEveryTree() {
  return (
    <PhoneFrame>
      <AerialBackdrop />
      <HeroCount
        className="px-5 pt-16"
        value={7.2}
        from={1.3}
        decimals={1}
        caption="ft · measured"
        description="Nordmann fir · No. 0712"
      />
      {/* Map pins over the backdrop path end. */}
      <Glass className="absolute top-[290px] left-[200px] inline-flex h-8 items-center gap-1.5 rounded-full pr-3 pl-1 text-xs font-medium">
        <span className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <TreePineIcon className="size-3" />
        </span>
        Stand 07
      </Glass>
      <Glass intensity="strong" className="absolute top-[336px] left-[244px] rounded-full px-2.5 py-1 text-sm font-semibold tabular-nums">
        7.2 <span className="text-xs font-normal text-muted-foreground">ft</span>
      </Glass>

      <GlassSheet className="absolute inset-x-2 bottom-5 gap-2 p-2.5">
        <GlassTabs defaultValue="tree" className="gap-2">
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
            <GlassTabsContent value="tree" className="flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <MediaCard className="min-h-36 p-3">
                  <MediaCardMedia>
                    <div style={nearbyPhoto} />
                  </MediaCardMedia>
                  <MediaCardOverlay className="justify-end">
                    <GlassIconButton variant="accent" size="sm" aria-label="Locate No. 0712">
                      <TargetIcon />
                    </GlassIconButton>
                  </MediaCardOverlay>
                  <MediaCardFooter>
                    <MediaCardTitle className="text-base">Nearby</MediaCardTitle>
                    <MediaCardDescription className="text-xs">No. 0712 · best match</MediaCardDescription>
                  </MediaCardFooter>
                </MediaCard>
                <MeasureCard
                  label="Height"
                  value="7.2"
                  unit="ft"
                  progress={90}
                  caption="Fits ceilings up to 8 ft"
                  className="gap-2 p-3 [&_[data-slot=measure-card-value]]:text-4xl [&>p:last-child]:text-xs"
                  action={
                    <GlassIconButton size="sm" className="size-7" aria-label="Frost forecast">
                      <SnowflakeIcon />
                    </GlassIconButton>
                  }
                />
              </div>
              <StatChipGroup>
                <StatChip icon={<TreePineIcon />} value="Nordmann" label="Species" className="[&>span:nth-child(2)]:text-xs" />
                <StatChip icon={<CircleDotIcon />} value="Full" label="Shape" className="[&>span:nth-child(2)]:text-xs" />
                <StatChip icon={<RotateCwIcon />} value="8 yrs" label="Age" className="[&>span:nth-child(2)]:text-xs" />
                <StatChip icon={<SnowflakeIcon />} value="−6°C" label="Frost" className="[&>span:nth-child(2)]:text-xs" />
              </StatChipGroup>
            </GlassTabsContent>
            <GlassTabsContent value="pickup" className="px-2 pb-2">
              <p className="font-semibold">Pickup · Sat 20 Dec</p>
              <p className="text-sm text-muted-foreground">Gate B · 10:00 to 12:00 · netted</p>
            </GlassTabsContent>
            <GlassTabsContent value="match" className="px-2 pb-2">
              <p className="font-semibold">Best match · Shape 96%</p>
              <p className="text-sm text-muted-foreground">Height 94% · Fullness 88% · Freshness 92%</p>
            </GlassTabsContent>
          </GlassSheetContent>
        </GlassTabs>
      </GlassSheet>
    </PhoneFrame>
  )
}
