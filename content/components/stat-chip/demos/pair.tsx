import { MapPinIcon, RulerIcon } from "lucide-react"

import { StatChip, StatChipGroup } from "@/components/ui/stat-chip"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function StatChipPair() {
  return (
    <div className="w-full max-w-xs rounded-3xl p-4" style={aerial}>
      <StatChipGroup>
        <StatChip icon={<RulerIcon />} value="7.2 ft" label="Height" />
        <StatChip icon={<MapPinIcon />} value="Stand 07" label="Location" />
      </StatChipGroup>
    </div>
  )
}
