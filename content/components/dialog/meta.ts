import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "dialog",
  title: "Dialog",
  description:
    "A modal window on a dimmed backdrop for confirmations and short forms, with a rounded-3xl popover surface.",
  category: "Overlays",
  kind: "base",
  files: ["components/ui/dialog.tsx"],
  dependencies: ["@base-ui/react", "cn", "lucide-react"],
  registryDependencies: ["button"],
  demos: [
    { name: "confirm", title: "Confirm action", description: "Stats, a secondary cancel and an accent confirm." },
    { name: "form", title: "Form dialog", description: "Assign a crew to a stand with a select-like field and note." },
  ],
  props: [
    {
      component: "DialogContent",
      rows: [
        { name: "showCloseButton", type: "boolean", default: "true", description: "Shows the round close button in the corner." },
        { name: "className", type: "string", description: "Override width or padding, e.g. sm:max-w-lg." },
      ],
    },
    {
      component: "DialogFooter",
      rows: [
        { name: "showCloseButton", type: "boolean", default: "false", description: "Appends a secondary Close button." },
      ],
    },
    {
      component: "DialogTrigger",
      rows: [
        { name: "render", type: "ReactElement", description: "Element to render as, e.g. <Button />. Never asChild." },
      ],
    },
  ],
  guidelines: [
    "Do keep the primary action as the last, accent button; pair it with a secondary Cancel.",
    "Do state the consequence in the title as a question (Start harvest on Stand 07?).",
    "Don't nest dialogs or put long scrolling content inside; use a sheet instead.",
  ],
}

export default doc
