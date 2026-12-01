import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "select",
  title: "Select",
  description: "A pill dropdown for choosing one value from a short list.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/select.tsx"],
  dependencies: ["@base-ui/react", "lucide-react", "cn"],
  demos: [
    { name: "default", title: "Panel header", description: "Compact range select beside square icon buttons." },
    { name: "grouped", title: "Grouped", description: "Labelled groups with a separator, in a form field." },
  ],
  props: [
    {
      component: "Select",
      rows: [
        { name: "items", type: "Record<string, ReactNode> | { value: string; label: ReactNode }[]", description: "Value to label map so the trigger shows the label, not the raw value." },
        { name: "value / defaultValue", type: "string", description: "Controlled or initial value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called when the selection changes." },
      ],
    },
    {
      component: "SelectTrigger",
      rows: [{ name: "size", type: '"default" | "sm"', default: '"default"', description: "h-9 or compact h-8." }],
    },
    {
      component: "SelectItem",
      rows: [{ name: "value", type: "string", description: "Value submitted when chosen." }],
    },
  ],
  guidelines: [
    "Pass items to Select so SelectValue renders labels.",
    "Use Select for five or more options; use radio group or toggle group for fewer.",
    "Use size sm in panel headers.",
  ],
}

export default doc
