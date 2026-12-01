import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "stat-tile",
  title: "Stat Tile",
  description:
    "A KPI tile: label with icon, a large light number with a dimmer unit, a status badge and a full-bleed mini chart.",
  category: "Data display",
  kind: "kit",
  files: ["components/ui/stat-tile.tsx"],
  dependencies: ["class-variance-authority"],
  demos: [
    { name: "default", title: "Default", description: "Label, value with unit and a status badge." },
    { name: "grid", title: "Tile grid", description: "Four tiles inside a raised panel, as in Season Overview." },
    { name: "variants", title: "Variants", description: "default, flat and glass." },
  ],
  guidelines: [
    "Numbers are font-light; units are one step smaller and use muted-foreground.",
    "Use one badge per tile and keep it to one or two words (On track, +1 sent, Rising).",
    "Charts inside a tile have no axes — the tile header already names the metric.",
  ],
  props: [
    {
      component: "StatTile",
      rows: [
        { name: "variant", type: '"default" | "flat" | "glass"', default: '"default"', description: "Surface treatment." },
      ],
    },
    {
      component: "StatTileHeader",
      rows: [
        { name: "label", type: "ReactNode", description: "Metric name." },
        { name: "icon", type: "ReactNode", description: "16px line icon shown on the right." },
      ],
    },
    {
      component: "StatTileValue",
      rows: [
        { name: "value", type: "ReactNode", description: "The number." },
        { name: "unit", type: "ReactNode", description: "Unit rendered smaller and dimmer." },
        { name: "children", type: "ReactNode", description: "Usually a StatTileBadge." },
      ],
    },
  ],
}

export default doc
