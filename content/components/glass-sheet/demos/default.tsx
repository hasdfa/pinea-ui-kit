import {
  CalendarIcon,
  ChartNoAxesColumnIcon,
  CircleDotIcon,
  RotateCwIcon,
  SnowflakeIcon,
  TargetIcon,
  TreePineIcon,
} from "lucide-react"

import { GlassIconButton } from "@/components/ui/glass"
import { GlassSheet, GlassSheetContent, GlassSheetToggle } from "@/components/ui/glass-sheet"
import {
  GlassTabs,
  GlassTabsContent,
  GlassTabsList,
  GlassTabsTrigger,
} from "@/components/ui/glass-tabs"
import { MeasureCard } from "@/components/ui/measure-card"
import {
  MediaCard,
  MediaCardDescription,
  MediaCardFooter,
  MediaCardMedia,
  MediaCardOverlay,
  MediaCardTitle,
} from "@/components/ui/media-card"
import { StatChip, StatChipGroup } from "@/components/ui/stat-chip"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

const photo = {
  background: [
    "radial-gradient(ellipse 30% 24% at 62% 62%, color-mix(in oklab, var(--foreground) 35%, transparent), transparent 70%)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 35%, transparent) 0 1.5px, transparent 2.5px) 0 0 / 17px 17px",
    "linear-gradient(160deg, var(--surface-3), var(--surface-1))",
  ].join(","),
}

export default function GlassSheetDefault() {
  return (
    <div className="w-full max-w-md rounded-[44px] p-3" style={aerial}>
      <GlassSheet>
        <GlassTabs defaultValue="tree">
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
                <MediaCard className="min-h-40">
                  <MediaCardMedia>
                    <div style={photo} />
                  </MediaCardMedia>
                  <MediaCardOverlay className="justify-end">
                    <GlassIconButton variant="accent" aria-label="Locate No. 0712">
                      <TargetIcon />
                    </GlassIconButton>
                  </MediaCardOverlay>
                  <MediaCardFooter>
                    <MediaCardTitle className="text-lg">Nearby</MediaCardTitle>
                    <MediaCardDescription className="text-xs">No. 0712 · best match</MediaCardDescription>
                  </MediaCardFooter>
                </MediaCard>
                <MeasureCard
                  label="Height"
                  value="7.2"
                  unit="ft"
                  progress={90}
                  caption="Fits ceilings up to 8 ft"
                  className="[&_[data-slot=measure-card-value]]:text-5xl"
                  action={
                    <GlassIconButton size="sm" aria-label="Frost forecast">
                      <SnowflakeIcon />
                    </GlassIconButton>
                  }
                />
              </div>
              <StatChipGroup>
                <StatChip icon={<TreePineIcon />} value="Nordmann" label="Species" />
                <StatChip icon={<CircleDotIcon />} value="Full" label="Shape" />
                <StatChip icon={<RotateCwIcon />} value="8 yrs" label="Age" />
                <StatChip icon={<SnowflakeIcon />} value="−6°C" label="Frost" />
              </StatChipGroup>
            </GlassTabsContent>
            <GlassTabsContent value="pickup" className="px-2 pb-2">
              <p className="text-lg font-semibold tracking-tight">Pickup · Sat 20 Dec</p>
              <p className="text-sm text-muted-foreground">Gate B · 10:00 to 12:00 · netted</p>
            </GlassTabsContent>
            <GlassTabsContent value="match" className="px-2 pb-2">
              <p className="text-lg font-semibold tracking-tight">Best match · Shape 96%</p>
              <p className="text-sm text-muted-foreground">Height 94% · Fullness 88% · Freshness 92%</p>
            </GlassTabsContent>
          </GlassSheetContent>
        </GlassTabs>
      </GlassSheet>
    </div>
  )
}
