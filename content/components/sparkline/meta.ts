import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "sparkline",
  title: "Sparkline",
  description:
    "A responsive trend line for KPI tiles: area or line, an optional dotted grid and an accent marker on one point.",
  category: "Charts",
  kind: "kit",
  files: ["components/ui/sparkline.tsx"],
  demos: [
    { name: "default", title: "Default", description: "Area variant with a gradient fill." },
    { name: "line-grid", title: "Line on a dotted grid", description: "Line variant with an active point on today's value." },
    { name: "stat-tile", title: "In a stat tile", description: "Full-bleed inside StatTileChart, as in Season Overview." },
  ],
  guidelines: [
    "Stretch it to the tile edges with StatTileChart; it scales to any width.",
    "Mark at most one point, and say what it is in the tile header or badge.",
    "No axes or gridlines inside tiles; use the dotted grid only as texture.",
  ],
  props: [
    {
      component: "Sparkline",
      rows: [
        { name: "data", type: "number[]", description: "Values, evenly spaced on x." },
        { name: "variant", type: '"area" | "line"', default: '"area"', description: "Area adds a gradient fill under the line." },
        { name: "grid", type: "boolean", default: "false", description: "Dotted grid behind the line." },
        { name: "activeIndex", type: "number", description: "Point marked with an accent dot." },
        { name: "label", type: "string", default: '"Trend"', description: "Metric name used in the accessible summary." },
      ],
    },
  ],
}

export default doc
