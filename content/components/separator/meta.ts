import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "separator",
  title: "Separator",
  description: "A hairline that divides content, horizontally between sections or vertically inside a meta row.",
  category: "Layout",
  kind: "base",
  files: ["components/ui/separator.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "meta-row", title: "Inline meta row", description: "Vertical separators between facts." },
    { name: "sections", title: "Section dividers", description: "Horizontal separators between stacked sections." },
  ],
  props: [
    {
      component: "Separator",
      rows: [{ name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Direction of the line." }],
    },
  ],
  guidelines: [
    "Do give vertical separators a parent with a fixed height or items-center.",
    "Don't use a separator where spacing alone groups content.",
  ],
}

export default doc
