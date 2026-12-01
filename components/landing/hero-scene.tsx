import { GaugeIcon, TreePineIcon } from "lucide-react"

import { AerialMap, MapCanvas, MapZone } from "@/components/ui/aerial-map"
import {
  DetailCard,
  DetailCardMedia,
  DetailCardMeta,
  DetailCardMetric,
  DetailCardTitle,
} from "@/components/ui/detail-card"
import { Gauge } from "@/components/ui/gauge"
import { MapPin } from "@/components/ui/map-pin"
import { Sparkline } from "@/components/ui/sparkline"
import {
  StatTile,
  StatTileBadge,
  StatTileChart,
  StatTileHeader,
  StatTileValue,
} from "@/components/ui/stat-tile"

const rise = "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:fill-mode-backwards"

/** Poster-style composition: ghost wordmark, a map "device" and floating tiles. */
export function HeroScene() {
  return (
    <figure className="@container relative isolate overflow-hidden rounded-[2rem] bg-poster text-poster-foreground">
      <figcaption className="sr-only">
        Live kit components: a snow map with stand pins, a stand detail card, a trees-shipped stat tile
        and a grade gauge.
      </figcaption>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_70%_at_50%_0%,color-mix(in_oklch,var(--poster-foreground)_16%,transparent),transparent_65%)]"
      />

      <div className="flex items-center justify-between gap-4 px-5 pt-5 text-[10px] tracking-[0.3em] uppercase sm:px-8 sm:pt-7 sm:text-[11px]">
        <span className="font-semibold">Pinea UI</span>
        <span className="opacity-70">Dashboard kit</span>
      </div>

      <p
        aria-hidden
        className="pointer-events-none mt-3 bg-linear-to-b from-poster-foreground/40 to-poster-foreground/0 bg-clip-text text-center text-[23cqw] leading-[0.82] font-bold tracking-tight text-transparent select-none"
      >
        PINEA
      </p>

      <div className={`relative -mt-[8cqw] px-3 sm:px-8 ${rise}`}>
        <div className="rounded-[1.75rem] bg-background p-1.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-foreground/10">
          <MapCanvas variant="snow" seed={7} className="h-64 rounded-[1.4rem] sm:h-[22rem]">
            <MapZone
              active
              points={[
                [16, 58], [24, 46], [36, 50], [42, 68], [36, 88], [20, 86], [12, 72],
              ]}
            />
            <MapPin x={22} y={26} name="Stand 04" status="Growing" />
            <MapPin x={27} y={64} name="Stand 07" status="Ready" state="selected" icon={<TreePineIcon />} />
            <MapPin x={46} y={30} name="Stand 05" status="Growing" state="muted" className="hidden sm:flex" />
            <DetailCard variant="glass" className="absolute top-3 right-3 hidden w-56 @lg:flex">
              <DetailCardMedia badge={<><TreePineIcon aria-hidden />Ready to cut</>}>
                <AerialMap variant="snow" seed={21} className="scale-150" />
              </DetailCardMedia>
              <DetailCardTitle className="text-lg">Stand 07 · Nordmann fir</DetailCardTitle>
              <DetailCardMeta>6 ha · 1,240 trees</DetailCardMeta>
              <DetailCardMetric value="7.2 ft" trend="at cut height" className="mt-3" />
            </DetailCard>
          </MapCanvas>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:contents">
          <StatTile
            variant="glass"
            className={`sm:absolute sm:-bottom-12 sm:left-2 sm:w-56 motion-safe:delay-200 ${rise}`}
          >
            <StatTileHeader label="Trees shipped" icon={<TreePineIcon />} />
            <StatTileValue value="12.8" unit="k">
              <StatTileBadge className="hidden sm:inline-flex">On track</StatTileBadge>
            </StatTileValue>
            <StatTileChart className="min-h-0">
              <Sparkline
                data={[2.1, 2.6, 3.4, 4.1, 5.2, 6.1, 7.0, 7.6, 8.8, 9.5, 10.2, 11.0, 11.6, 12.1, 12.8]}
                label="Trees shipped, thousands"
                className="h-14"
              />
            </StatTileChart>
          </StatTile>
          <StatTile
            variant="glass"
            className={`sm:absolute sm:right-2 sm:-bottom-12 sm:w-44 motion-safe:delay-300 ${rise}`}
          >
            <StatTileHeader label="Grade A" icon={<GaugeIcon />} />
            <Gauge value={91} caption="All stands" aria-label="Grade A rate, all stands" className="mx-auto max-w-36" />
          </StatTile>
        </div>
      </div>

      <div className="flex items-end justify-between gap-4 px-5 pt-6 pb-6 sm:px-8 sm:pt-20 sm:pb-8">
        <p className="text-2xl leading-[1.05] font-light tracking-tight sm:text-4xl">
          Pinea
          <br />
          <span className="opacity-75">Tree Farm OS</span>
        </p>
        <p className="hidden text-right text-[10px] leading-loose tracking-[0.3em] uppercase opacity-80 sm:block sm:text-[11px]">
          Base UI · shadcn/ui
          <br />
          Five palettes
        </p>
      </div>
    </figure>
  )
}
