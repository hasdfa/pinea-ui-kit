import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "sheet",
  title: "Sheet",
  description:
    "A floating panel that slides in from any edge for details and secondary tasks without leaving the page.",
  category: "Overlays",
  kind: "base",
  files: ["components/ui/sheet.tsx"],
  dependencies: ["@base-ui/react", "cn", "lucide-react"],
  registryDependencies: ["button"],
  demos: [
    { name: "details", title: "Side details", description: "Right sheet with stand details and a pinned action." },
    { name: "bottom", title: "Bottom sheet", description: "Quick actions that rise from the bottom edge." },
  ],
  props: [
    {
      component: "SheetContent",
      rows: [
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"right"', description: "Edge the sheet slides from." },
        { name: "showCloseButton", type: "boolean", default: "true", description: "Shows the round close button." },
      ],
    },
    {
      component: "SheetTrigger",
      rows: [{ name: "render", type: "ReactElement", description: "Element to render as, e.g. <Button />." }],
    },
  ],
  guidelines: [
    "Do use a sheet for detail views that keep the page visible behind them.",
    "Do pin the main action in SheetFooter so it stays reachable.",
    "Don't use a sheet for a yes/no confirmation; use a dialog.",
  ],
}

export default doc
