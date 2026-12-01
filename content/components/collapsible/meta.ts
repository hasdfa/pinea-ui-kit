import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "collapsible",
  title: "Collapsible",
  description: "An unstyled disclosure that shows or hides a region, for lists with a Show more toggle.",
  category: "Layout",
  kind: "base",
  files: ["components/ui/collapsible.tsx"],
  dependencies: ["@base-ui/react"],
  demos: [
    { name: "stands", title: "Show more stands", description: "Expandable list with a pill trigger." },
    { name: "controlled", title: "Controlled", description: "Open state kept in React with a chevron." },
  ],
  props: [
    {
      component: "Collapsible",
      rows: [
        { name: "open", type: "boolean", description: "Controlled open state." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when toggled." },
      ],
    },
    {
      component: "CollapsibleTrigger",
      rows: [{ name: "render", type: "ReactElement", description: "Element to render as, e.g. <Button />." }],
    },
  ],
  guidelines: [
    "Do show the count of hidden items in the trigger label.",
    "Don't use it for several grouped sections; use an accordion.",
  ],
}

export default doc
