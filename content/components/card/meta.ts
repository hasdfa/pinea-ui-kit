import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "card",
  title: "Card",
  description: "A rounded surface-1 container with header, action slot, content and footer for grouped information.",
  category: "Layout",
  kind: "base",
  files: ["components/ui/card.tsx"],
  dependencies: ["cn"],
  demos: [
    { name: "stand", title: "Stand card", description: "Header with action, content and a footer call to action." },
    { name: "compact", title: "Compact", description: "size=\"sm\" cards in a grid." },
  ],
  props: [
    {
      component: "Card",
      rows: [{ name: "size", type: '"default" | "sm"', default: '"default"', description: "sm tightens spacing and uses rounded-2xl." }],
    },
    {
      component: "CardAction",
      rows: [{ name: "className", type: "string", description: "Placed top-right of the header, e.g. for a badge or menu button." }],
    },
  ],
  guidelines: [
    "Do use bg-surface-3 tiles inside a card for nested stats.",
    "Do keep one primary action, in the footer.",
    "Don't stack a card inside a card; use tiles or separators.",
  ],
}

export default doc
