import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "slider",
  title: "Slider",
  description: "A capsule slider with an accent gradient fill on a track; pass two values for a range.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/slider.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "default", title: "Default", description: "A single value with a numeric readout." },
    { name: "range", title: "Range", description: "Two thumbs for a height range." },
  ],
  props: [
    {
      component: "Slider",
      rows: [
        { name: "value / defaultValue", type: "number[]", description: "One entry per thumb." },
        { name: "onValueChange", type: "(value: number | number[]) => void", description: "Called while dragging." },
        { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "Range and increment." },
        { name: "disabled", type: "boolean", description: "Disables interaction." },
      ],
    },
  ],
  guidelines: [
    "Show the current value next to the slider in tabular figures.",
    "Pick a step that matches how precise the number needs to be.",
  ],
}

export default doc
