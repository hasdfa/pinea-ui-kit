import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "lollipop-chart",
  title: "Lollipop Chart",
  description:
    "Thin stems with dot heads for small counts, with an optional dashed limit line and one accent stem.",
  category: "Charts",
  kind: "kit",
  files: ["components/ui/lollipop-chart.tsx"],
  demos: [
    { name: "default", title: "Default", description: "Crews per day against a limit of four." },
    { name: "stat-tile", title: "In a stat tile", description: "The Crews in the field tile from Season Overview." },
  ],
  guidelines: [
    "Use it for small integer counts over 5–12 periods; switch to BarChart beyond that.",
    "Highlight the current period only, and label the limit line in words.",
  ],
  props: [
    {
      component: "LollipopChart",
      rows: [
        { name: "data", type: "number[]", description: "One stem per value." },
        { name: "labels", type: "string[]", description: "Category names for the accessible summary." },
        { name: "max", type: "number", description: "Top of the scale. Defaults to max(data, maxLine)." },
        { name: "maxLine", type: "number", description: "Dashed reference line value." },
        { name: "maxLabel", type: "ReactNode", default: '"Max {maxLine}"', description: "Tag on the reference line." },
        { name: "highlightIndex", type: "number", description: "Stem drawn in the accent color." },
        { name: "label", type: "string", default: '"Values"', description: "Metric name for the accessible summary." },
      ],
    },
  ],
}

export default doc
