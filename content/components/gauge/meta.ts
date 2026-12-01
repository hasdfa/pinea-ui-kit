import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "gauge",
  title: "Gauge",
  description:
    "A 200° arc meter with a tick ring, a large center value and a small caption, for a single rate out of 100.",
  category: "Charts",
  kind: "kit",
  files: ["components/ui/gauge.tsx"],
  demos: [
    { name: "default", title: "Default", description: "Grade A rate across all stands." },
    { name: "stat-tile", title: "In a stat tile", description: "The Grade A rate tile from Season Overview." },
    { name: "row", title: "Side by side", description: "Comparing rates across courses or sites." },
  ],
  guidelines: [
    "Give it an aria-label naming the metric; the value is announced as a percentage.",
    "Keep captions to one or two uppercase words (ALL STANDS, FRONT 9).",
  ],
  props: [
    {
      component: "Gauge",
      rows: [
        { name: "value", type: "number", description: "0–100." },
        { name: "label", type: "ReactNode", default: '"{value}%"', description: "Center text." },
        { name: "caption", type: "ReactNode", description: "Small uppercase line under the value." },
      ],
    },
  ],
}

export default doc
