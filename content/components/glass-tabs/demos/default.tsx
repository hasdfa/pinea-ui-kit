import { CalendarIcon, ChartNoAxesColumnIcon, ChevronDownIcon, TreePineIcon } from "lucide-react"

import { GlassIconButton } from "@/components/ui/glass"
import { GlassTabs, GlassTabsList, GlassTabsTrigger } from "@/components/ui/glass-tabs"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function GlassTabsDefault() {
  return (
    <div className="w-full max-w-md rounded-[36px] p-4" style={aerial}>
      <GlassTabs defaultValue="tree">
        <GlassTabsList
          aria-label="Tree details"
          action={
            <GlassIconButton variant="ghost" aria-label="Collapse details">
              <ChevronDownIcon />
            </GlassIconButton>
          }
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
      </GlassTabs>
    </div>
  )
}
