import { CircleDotIcon, RotateCwIcon, SnowflakeIcon, TreePineIcon } from "lucide-react"

import { StatChip, StatChipGroup } from "@/components/ui/stat-chip"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function StatChipDefault() {
  return (
    <div className="w-full max-w-md rounded-3xl p-4" style={aerial}>
      <StatChipGroup>
        <StatChip icon={<TreePineIcon />} value="Nordmann" label="Species" />
        <StatChip icon={<CircleDotIcon />} value="Full" label="Shape" />
        <StatChip icon={<RotateCwIcon />} value="8 yrs" label="Age" />
        <StatChip icon={<SnowflakeIcon />} value="−6°C" label="Frost" />
      </StatChipGroup>
    </div>
  )
}
