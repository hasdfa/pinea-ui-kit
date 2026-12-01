import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "progress",
  title: "Progress",
  description: "A capsule progress bar with an accent gradient fill on a track, with optional label and value.",
  category: "Feedback",
  kind: "base",
  files: ["components/ui/progress.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "default", title: "Work order", description: "Rows cut 3/4 with a percentage." },
    { name: "list", title: "Stand progress", description: "Several stands in a raised panel." },
  ],
  props: [
    {
      component: "Progress",
      rows: [
        { name: "value", type: "number | null", description: "Current value; null renders indeterminate." },
        { name: "max", type: "number", default: "100", description: "Upper bound." },
        { name: "children", type: "ReactNode", description: "ProgressLabel and ProgressValue; the track is rendered for you." },
      ],
    },
    { component: "ProgressLabel / ProgressValue", rows: [{ name: "className", type: "string", description: "ProgressValue renders the formatted percentage and right-aligns." }] },
    { component: "ProgressTrack / ProgressIndicator", rows: [{ name: "className", type: "string", description: "Exported for custom composition." }] },
  ],
  guidelines: [
    "Do show the value as text next to the bar.",
    "Don't use Progress for indeterminate waits under a second; use Spinner.",
  ],
}

export default doc
