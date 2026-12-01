import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "tabs",
  title: "Tabs",
  description: "Switch between related panels with a pill track and accent capsule, or an underlined line variant.",
  category: "Navigation",
  kind: "base",
  files: ["components/ui/tabs.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
  demos: [
    { name: "default", title: "Pill tabs", description: "Track with an accent active capsule and icons." },
    { name: "line", title: "Line", description: "variant=\"line\" with content panels." },
  ],
  props: [
    {
      component: "Tabs",
      rows: [
        { name: "defaultValue", type: "string", description: "Initially active tab value." },
        { name: "value / onValueChange", type: "string / (value: string) => void", description: "Controlled active tab." },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Layout direction." },
      ],
    },
    {
      component: "TabsList",
      rows: [{ name: "variant", type: '"default" | "line"', default: '"default"', description: "default is a pill track; line is underlined." }],
    },
    {
      component: "TabsTrigger / TabsContent",
      rows: [{ name: "value", type: "string", description: "Links a trigger to its panel." }],
    },
  ],
  guidelines: [
    "Do keep labels to one word, with an icon only if it adds meaning.",
    "Do use the line variant inside panels and the pill track for page-level modes.",
    "Don't use tabs for steps; use a stepper.",
  ],
}

export default doc
