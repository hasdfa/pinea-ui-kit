import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "toggle-group",
  title: "Toggle Group",
  description: "A set of toggles: separate chips for filters and layers, or a segmented capsule for exclusive choices.",
  category: "Actions",
  kind: "base",
  files: ["components/ui/toggle-group.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
  registryDependencies: ["toggle"],
  demos: [
    { name: "default", title: "Map layers", description: "Separate chips, several can be on at once." },
    { name: "segmented", title: "Segmented", description: "spacing={0} joins the items in one capsule; one value at a time." },
    { name: "sort", title: "Sort chips", description: "Single-select chips for ordering a list." },
  ],
  props: [
    {
      component: "ToggleGroup",
      rows: [
        { name: "multiple", type: "boolean", default: "false", description: "Allow several pressed items." },
        { name: "value", type: "string[]", description: "Controlled pressed values." },
        { name: "defaultValue", type: "string[]", description: "Initial pressed values." },
        { name: "onValueChange", type: "(value: string[]) => void", description: "Called when the selection changes." },
        { name: "spacing", type: "number", default: "2", description: "Gap in spacing units. 0 renders a segmented capsule." },
        { name: "variant", type: '"default" | "outline"', default: '"default"', description: "Passed to every item." },
        { name: "size", type: '"default" | "sm" | "lg"', default: '"default"', description: "Passed to every item." },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Layout direction." },
      ],
    },
    {
      component: "ToggleGroupItem",
      rows: [{ name: "value", type: "string", description: "Identifier used in the group value array." }],
    },
  ],
  guidelines: [
    "Use spacing={0} for two to four mutually exclusive options; use chips for filters and layers.",
    "Without multiple, the group behaves as a single choice; set multiple for layer toggles.",
    "Keep labels to one word.",
  ],
}

export default doc
