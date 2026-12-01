import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "segmented-progress",
  title: "Segmented Progress",
  description:
    "Progress in discrete steps: rounded segments filled with the accent gradient under a label and percentage.",
  category: "Feedback",
  kind: "kit",
  files: ["components/ui/segmented-progress.tsx"],
  demos: [
    { name: "default", title: "Default", description: "Rows cut, three of four." },
    { name: "panel", title: "In a work order", description: "Inside a panel with the work order header." },
  ],
  guidelines: [
    "Use it when progress is countable (rows, holes, plots); use Progress for continuous values.",
    "Put the count in the label (Rows cut 3/4) so progress reads without color.",
  ],
  props: [
    {
      component: "SegmentedProgress",
      rows: [
        { name: "value", type: "number", description: "Filled segments." },
        { name: "segments", type: "number", default: "4", description: "Total segments." },
        { name: "label", type: "ReactNode", description: "Header text; also names the progressbar." },
        { name: "showPercentage", type: "boolean", default: "true", description: "Percentage on the right of the header." },
      ],
    },
  ],
}

export default doc
