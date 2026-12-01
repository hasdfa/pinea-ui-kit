import { CalendarIcon, ChartNoAxesColumnIcon, TreePineIcon } from "lucide-react"

import { Glass } from "@/components/ui/glass"
import {
  GlassTabs,
  GlassTabsContent,
  GlassTabsList,
  GlassTabsTrigger,
} from "@/components/ui/glass-tabs"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 100% 100%",
}

const panels = [
  { value: "tree", eyebrow: "Tree", title: "Nordmann fir · No. 0712", body: "7.2 ft · Full shape · 8 yrs" },
  { value: "pickup", eyebrow: "Pickup", title: "Sat 20 Dec · Gate B", body: "10:00 to 12:00 · netted" },
  { value: "match", eyebrow: "Match", title: "Best match · Shape 96%", body: "Height 94% · Fullness 88% · Freshness 92%" },
]

export default function GlassTabsWithPanels() {
  return (
    <div className="w-full max-w-md rounded-[40px] p-4" style={aerial}>
      <Glass intensity="strong" refraction className="rounded-[36px] p-3">
        <GlassTabs defaultValue="pickup">
          <GlassTabsList aria-label="Reservation">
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
          {panels.map((p) => (
            <GlassTabsContent key={p.value} value={p.value} className="px-2 pt-1 pb-2">
              <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{p.eyebrow}</p>
              <p className="mt-1 text-lg font-semibold tracking-tight">{p.title}</p>
              <p className="text-sm text-muted-foreground">{p.body}</p>
            </GlassTabsContent>
          ))}
        </GlassTabs>
      </Glass>
    </div>
  )
}
