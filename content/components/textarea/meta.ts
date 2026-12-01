import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "textarea",
  title: "Textarea",
  description: "A multi-line text field on surface-3 with rounded-2xl corners.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/textarea.tsx"],
  dependencies: ["cn"],
  demos: [
    { name: "default", title: "Default", description: "Crew notes for a stand." },
    { name: "states", title: "States", description: "Invalid with an error, and disabled." },
  ],
  props: [
    {
      component: "Textarea",
      rows: [
        { name: "rows", type: "number", description: "Initial visible lines." },
        { name: "aria-invalid", type: "boolean", description: "Shows the destructive border and ring." },
        { name: "disabled", type: "boolean", description: "Dims and disables the field." },
      ],
    },
  ],
  guidelines: [
    "Use for free text longer than a sentence; use Input otherwise.",
    "Set rows so the expected answer fits without scrolling.",
  ],
}

export default doc
