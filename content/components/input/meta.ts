import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "input",
  title: "Input",
  description: "A single-line text field as a pill on surface-3.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/input.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "default", title: "Default", description: "A labelled input with a hint." },
    { name: "states", title: "States", description: "Disabled, invalid and file inputs." },
  ],
  props: [
    {
      component: "Input",
      rows: [
        { name: "type", type: "string", default: '"text"', description: "Native input type." },
        { name: "aria-invalid", type: "boolean", description: "Shows the destructive border and ring." },
        { name: "disabled", type: "boolean", description: "Dims and disables the field." },
      ],
    },
  ],
  guidelines: [
    "Always pair an input with a visible Label or an aria-label.",
    "Put hints below the field; replace them with the error message when invalid.",
    "For icons or inline actions, use Input Group instead of positioning by hand.",
  ],
}

export default doc
