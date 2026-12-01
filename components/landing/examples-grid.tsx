import Link from "next/link"
import {
  ArrowRightIcon,
  FlagIcon,
  LeafIcon,
  MonitorIcon,
  SmartphoneIcon,
  TabletIcon,
  TreePineIcon,
} from "lucide-react"

import { AerialMap, type AerialMapVariant } from "@/components/ui/aerial-map"
import { AppLogo } from "@/components/ui/app-logo"
import { examples, type Example } from "@/lib/examples"
import { getPalette } from "@/lib/palettes"

const mapFor: Record<string, AerialMapVariant> = {
  frost: "snow",
  fairway: "turf",
  canopy: "forest",
  ember: "hearth",
  sand: "hearth",
}

const productIcon: Record<string, React.ReactNode> = {
  Pinea: <TreePineIcon />,
  Fairo: <FlagIcon />,
  Silvae: <LeafIcon />,
}

const devices: Record<Example["device"], { label: string; icon: React.ReactNode }> = {
  tablet: { label: "Tablet", icon: <TabletIcon /> },
  phone: { label: "iPhone", icon: <SmartphoneIcon /> },
  desktop: { label: "Desktop", icon: <MonitorIcon /> },
}

export function ExamplesGrid() {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {examples.map((ex, i) => {
        const palette = getPalette(ex.palette)
        const device = devices[ex.device]
        return (
          <li key={ex.slug} className="min-w-0">
            <Link
              href={`/examples/${ex.slug}`}
              data-palette={ex.palette}
              className="group relative isolate flex min-h-80 flex-col justify-between gap-10 overflow-hidden rounded-3xl border border-border bg-background p-5 text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-6"
            >
              <AerialMap
                variant={mapFor[ex.palette] ?? "snow"}
                seed={11 + i * 7}
                className="absolute inset-0 -z-10 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/75 to-background/10"
              />

              <div className="flex items-center justify-between gap-3">
                <AppLogo size="sm" name={ex.product} icon={productIcon[ex.product] ?? <TreePineIcon />} />
                <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-glass-border bg-glass px-3 text-xs backdrop-blur-xl [&_svg]:size-3.5">
                  {device.icon}
                  {device.label}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] tracking-[0.24em] text-muted-foreground uppercase">
                  {palette?.label} palette
                </p>
                <h3 className="text-2xl font-normal tracking-tight sm:text-3xl">{ex.title}</h3>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{ex.description}</p>
                <p className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium">
                  Open example
                  <ArrowRightIcon
                    aria-hidden
                    className="size-4 text-primary-deep transition-transform dark:text-primary motion-safe:group-hover:translate-x-0.5"
                  />
                </p>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
