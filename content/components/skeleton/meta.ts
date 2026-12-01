import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "skeleton",
  title: "Skeleton",
  description: "A pulsing placeholder block that holds the shape of content while it loads.",
  category: "Data display",
  kind: "base",
  files: ["components/ui/skeleton.tsx"],
  dependencies: ["cn"],
  demos: [
    { name: "default", title: "Stat tile", description: "A loading KPI tile." },
    { name: "list", title: "List rows", description: "Avatar and two-line rows." },
  ],
  props: [{ component: "Skeleton", rows: [{ name: "className", type: "string", description: "Set size and radius; match the final content." }] }],
  guidelines: [
    "Do match the real layout's size and radius so nothing jumps on load.",
    "Don't show a skeleton for more than a few seconds; fall back to an error or Empty.",
  ],
}

export default doc
