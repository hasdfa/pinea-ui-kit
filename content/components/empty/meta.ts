import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "empty",
  title: "Empty",
  description: "An empty state with an icon tile, title, description and a call to action.",
  category: "Feedback",
  kind: "base",
  files: ["components/ui/empty.tsx"],
  dependencies: ["class-variance-authority", "cn"],
  demos: [
    { name: "default", title: "No results", description: "No stands match, with a Clear filters action." },
    { name: "inbox", title: "Empty inbox", description: "A first-run state with a primary action." },
  ],
  props: [
    { component: "Empty", rows: [{ name: "className", type: "string", description: "Centered flex column container." }] },
    { component: "EmptyMedia", rows: [{ name: "variant", type: '"default" | "icon"', default: '"default"', description: "icon wraps the glyph in a rounded surface tile." }] },
    { component: "EmptyHeader / EmptyTitle / EmptyDescription / EmptyContent", rows: [{ name: "children", type: "ReactNode", description: "Stacked text and actions." }] },
  ],
  guidelines: [
    "Do say why it is empty and offer one next step.",
    "Don't add more than one primary action.",
  ],
}

export default doc
