import { ChevronDownIcon, SnowflakeIcon, SunIcon, TargetIcon, UserIcon } from "lucide-react"

import { GlassIconButton } from "@/components/ui/glass"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 100% 100%",
}

export default function GlassIconButtons() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-3 rounded-3xl p-8" style={aerial}>
      <GlassIconButton aria-label="Light">
        <SunIcon />
      </GlassIconButton>
      <GlassIconButton aria-label="Account">
        <UserIcon />
      </GlassIconButton>
      <GlassIconButton size="sm" aria-label="Frost forecast">
        <SnowflakeIcon />
      </GlassIconButton>
      <GlassIconButton variant="accent" size="lg" aria-label="Locate tree">
        <TargetIcon />
      </GlassIconButton>
      <GlassIconButton variant="ghost" aria-label="Collapse">
        <ChevronDownIcon />
      </GlassIconButton>
    </div>
  )
}
