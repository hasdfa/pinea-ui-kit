import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "bar-chart",
  title: "Bar Chart",
  description:
    "Capsule bars on capsule tracks with y-axis ticks, month labels and one highlighted bar with a pill tooltip. Optionally follows the pointer.",
  category: "Charts",
  kind: "kit",
  files: ["components/ui/bar-chart.tsx"],
  demos: [
    { name: "default", title: "Default", description: "Twelve months with December highlighted." },
    { name: "interactive", title: "Interactive", description: "Hover a bar to move the highlight and tooltip." },
    { name: "panel", title: "In a panel", description: "The Holiday Orders card." },
  ],
  guidelines: [
    "Highlight one bar: the current or peak period. The tooltip names it in text.",
    "Keep the default neutral gradient for the rest; do not color bars by category.",
    "Values are listed in a visually hidden table for screen readers; pass a meaningful label.",
  ],
  props: [
    {
      component: "BarChart",
      rows: [
        { name: "data", type: "{ label: string; value: number }[]", description: "One capsule per item." },
        { name: "max", type: "number", description: "Top of the scale. Defaults to a rounded data maximum." },
        { name: "yTicks", type: "number[]", description: "Y-axis values. Defaults to six even steps." },
        { name: "highlightIndex", type: "number", description: "Bar drawn with the accent gradient and tooltip." },
        { name: "interactive", type: "boolean", default: "false", description: "Move the highlight with the pointer." },
        { name: "unit", type: "string", description: 'Unit in the tooltip, e.g. "trees".' },
        { name: "label", type: "string", default: '"Bar chart"', description: "Caption of the hidden data table." },
      ],
    },
  ],
}

export default doc
