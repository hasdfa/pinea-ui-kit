import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "chart",
  title: "Chart",
  description: "Recharts wrappers that bind series colors to chart tokens and style the tooltip and legend as pills.",
  category: "Data display",
  kind: "base",
  files: ["components/ui/chart.tsx"],
  dependencies: ["recharts", "cn"],
  demos: [
    { name: "default", title: "Holiday Orders", description: "Capsule bars with the peak month highlighted." },
    { name: "area", title: "Area comparison", description: "Two series with gradient fills and a legend." },
    { name: "stacked", title: "Species mix", description: "Stacked bars across five chart tokens." },
  ],
  props: [
    {
      component: "ChartContainer",
      rows: [
        { name: "config", type: "ChartConfig", description: "Maps data keys to label, icon and color; emits --color-<key> variables." },
        { name: "className", type: "string", description: "Give it an explicit height, e.g. h-56 w-full aspect-auto." },
        { name: "initialDimension", type: "{ width: number; height: number }", default: "{ width: 320, height: 200 }", description: "Size used before the first measure." },
      ],
    },
    {
      component: "ChartTooltipContent",
      rows: [
        { name: "indicator", type: '"dot" | "line" | "dashed"', default: '"dot"', description: "Marker next to each value." },
        { name: "hideLabel", type: "boolean", default: "false", description: "Hide the header label." },
        { name: "nameKey / labelKey", type: "string", description: "Override which payload key supplies the name or label." },
      ],
    },
    {
      component: "ChartLegendContent",
      rows: [
        { name: "hideIcon", type: "boolean", default: "false", description: "Hide the color swatch." },
        { name: "nameKey", type: "string", description: "Payload key used to resolve the config entry." },
      ],
    },
  ],
  guidelines: [
    "Do reference colors as var(--chart-1) … var(--chart-5), never hex.",
    "Do set an explicit height on ChartContainer.",
    "Don't draw gridlines inside tiles; let the tooltip carry the value.",
    "Don't encode meaning by color alone; add a legend or label.",
  ],
}

export default doc
