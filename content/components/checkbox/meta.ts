import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "checkbox",
  title: "Checkbox",
  description: "A rounded checkbox that fills with the accent and shows a check when selected.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/checkbox.tsx"],
  dependencies: ["@base-ui/react", "lucide-react", "cn"],
  demos: [
    { name: "default", title: "Default", description: "A checklist of harvest tasks inside a field." },
    { name: "cards", title: "Selectable rows", description: "Whole-row labels for picking stands." },
  ],
  props: [
    {
      component: "Checkbox",
      rows: [
        { name: "checked / defaultChecked", type: "boolean", description: "Controlled or initial state." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called when toggled." },
        { name: "indeterminate", type: "boolean", description: "Shows the mixed state." },
        { name: "disabled", type: "boolean", description: "Disables interaction." },
      ],
    },
  ],
  guidelines: [
    "Wrap with Field and FieldLabel so the whole label is clickable.",
    "Use a checkbox for independent options; use radio group for one-of-many.",
  ],
}

export default doc
