import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "label",
  title: "Label",
  description: "An accessible label for a form control.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/label.tsx"],
  dependencies: ["cn"],
  demos: [
    { name: "default", title: "Default", description: "Labels paired with an input and a checkbox." },
  ],
  props: [
    {
      component: "Label",
      rows: [{ name: "htmlFor", type: "string", description: "id of the control it labels." }],
    },
  ],
  guidelines: [
    "Connect with htmlFor and a matching id, or wrap the control.",
    "Keep labels short and in sentence case.",
  ],
}

export default doc
