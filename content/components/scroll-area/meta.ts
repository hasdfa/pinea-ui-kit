import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "scroll-area",
  title: "Scroll Area",
  description: "A scroll container with a slim themed scrollbar, vertical by default and horizontal on request.",
  category: "Layout",
  kind: "base",
  files: ["components/ui/scroll-area.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "messages", title: "Message list", description: "Fixed-height panel of recent messages." },
    { name: "chips", title: "Horizontal chips", description: "A row of filter chips with a horizontal bar." },
  ],
  props: [
    {
      component: "ScrollBar",
      rows: [{ name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Which axis the bar controls." }],
    },
    {
      component: "ScrollArea",
      rows: [{ name: "className", type: "string", description: "Give it a fixed height or width to enable scrolling." }],
    },
  ],
  guidelines: [
    "Do set an explicit height (or width) on ScrollArea.",
    "Do add <ScrollBar orientation=\"horizontal\" /> for sideways scrolling.",
    "Don't hide important actions below the fold of a scroll area.",
  ],
}

export default doc
