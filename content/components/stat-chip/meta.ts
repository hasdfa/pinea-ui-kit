import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "stat-chip",
  title: "Stat Chip",
  description:
    "A compact glass tile for one fact: icon in a glass disc, a bold value and a muted caption. StatChipGroup lays out two to four in equal columns.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/stat-chip.tsx"],
  registryDependencies: ["glass"],
  demos: [
    { name: "default", title: "Default", description: "Species, shape, age and frost for one tree." },
    { name: "pair", title: "Two up", description: "The group stretches any count from two to four." },
  ],
  guidelines: [
    "Value first, caption second: Nordmann / Species, not Species / Nordmann.",
    "Values stay short (one word or a number with unit) so four fit across a phone.",
    "For a trend or a chart use StatTile instead.",
  ],
  props: [
    {
      component: "StatChip",
      rows: [
        { name: "icon", type: "ReactNode", description: "16px line icon in a glass disc." },
        { name: "value", type: "ReactNode", description: "Bold value." },
        { name: "label", type: "ReactNode", description: "Muted caption under the value." },
      ],
    },
    {
      component: "StatChipGroup",
      rows: [{ name: "children", type: "StatChip[]", description: "2–4 chips in equal columns." }],
    },
  ],
}

export default doc
