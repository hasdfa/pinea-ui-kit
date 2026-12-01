import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "progress-ring",
  title: "Progress Ring",
  description: "A single accent ring with the value and a short caption in the center, in three sizes.",
  category: "Feedback",
  kind: "kit",
  files: ["components/ui/progress-ring.tsx"],
  dependencies: ["class-variance-authority"],
  demos: [
    { name: "default", title: "Default", description: "Freshness score with a caption." },
    { name: "sizes", title: "Sizes", description: "sm, md and lg." },
    { name: "stat-tile", title: "In a glass tile", description: "Freshness next to the pickup slot, as in the iOS app." },
  ],
  guidelines: [
    "Give it an aria-label naming the metric; the value is announced as a percentage.",
    "Captions are one word (fresh, planted, booked). The sm size hides the caption.",
  ],
  props: [
    {
      component: "ProgressRing",
      rows: [
        { name: "value", type: "number", description: "0–100." },
        { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Ring diameter and value size." },
        { name: "label", type: "ReactNode", default: '"{value}%"', description: "Center text." },
        { name: "caption", type: "ReactNode", description: "Line under the value." },
      ],
    },
  ],
}

export default doc
