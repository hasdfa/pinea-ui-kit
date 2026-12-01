import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "accordion",
  title: "Accordion",
  description: "A stack of collapsible sections where headings reveal their content, one or many open at a time.",
  category: "Layout",
  kind: "base",
  files: ["components/ui/accordion.tsx"],
  dependencies: ["@base-ui/react", "cn", "lucide-react"],
  demos: [
    { name: "faq", title: "FAQ", description: "Single section open, first one by default." },
    { name: "multiple", title: "Multiple open", description: "Several sections open at once." },
  ],
  props: [
    {
      component: "Accordion",
      rows: [
        { name: "multiple", type: "boolean", default: "false", description: "Allow several items open at the same time." },
        { name: "defaultValue", type: "string[]", description: "Values of the items open initially." },
        { name: "value / onValueChange", type: "string[] / (value: string[]) => void", description: "Controlled open items." },
      ],
    },
    {
      component: "AccordionItem",
      rows: [{ name: "value", type: "string", description: "Unique value identifying the item." }],
    },
  ],
  guidelines: [
    "Do write triggers as questions or short noun phrases.",
    "Do use multiple when users compare sections.",
    "Don't hide content people need to complete the task.",
  ],
}

export default doc
