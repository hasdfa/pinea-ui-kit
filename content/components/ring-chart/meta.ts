import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "ring-chart",
  title: "Ring Chart",
  description:
    "Concentric 270° rings, one per series, with a center total and a legend of big percentages.",
  category: "Charts",
  kind: "kit",
  files: ["components/ui/ring-chart.tsx"],
  demos: [
    { name: "default", title: "Default", description: "Ring with center value and legend." },
    { name: "panel", title: "In a panel", description: "The Species Mix card." },
  ],
  guidelines: [
    "Use two to four series; rings run outermost first in the same order as the legend.",
    "Always pair it with RingChartLegend or labels: ring color alone does not identify a series.",
    "Colors default to chart-1 (accent), chart-2 (deep) and chart-3 (foreground tint).",
  ],
  props: [
    {
      component: "RingChart",
      rows: [
        { name: "data", type: "{ name: string; value: number; color?: string }[]", description: "One ring per item, outermost first." },
        { name: "max", type: "number", default: "100", description: "Value of a full ring." },
        { name: "value", type: "ReactNode", description: "Center value." },
        { name: "label", type: "ReactNode", description: "Small uppercase line under the center value." },
        { name: "unit", type: "string", default: '"%"', description: "Unit in the accessible summary." },
      ],
    },
    {
      component: "RingChartLegend",
      rows: [
        { name: "data", type: "RingChartDatum[]", description: "Same array as the chart." },
        { name: "unit", type: "string", default: '"%"', description: "Unit after each value." },
      ],
    },
  ],
}

export default doc
