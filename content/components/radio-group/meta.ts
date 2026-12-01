import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "radio-group",
  title: "Radio Group",
  description: "A single-choice group of round radios that fill with the accent.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/radio-group.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "default", title: "Default", description: "Choosing a pickup window." },
    { name: "described", title: "With descriptions", description: "Each option carries a hint line." },
  ],
  props: [
    {
      component: "RadioGroup",
      rows: [
        { name: "value / defaultValue", type: "string", description: "Controlled or initial value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called when the selection changes." },
        { name: "disabled", type: "boolean", description: "Disables every radio." },
      ],
    },
    { component: "RadioGroupItem", rows: [{ name: "value", type: "string", description: "Value of this option." }] },
  ],
  guidelines: [
    "Preselect a sensible default; a radio group cannot be cleared.",
    "Keep to two to five options; use Select for more.",
  ],
}

export default doc
