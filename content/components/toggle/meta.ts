import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "toggle",
  title: "Toggle",
  description: "A two-state chip that fills with the accent when pressed.",
  category: "Actions",
  kind: "base",
  files: ["components/ui/toggle.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
  demos: [
    { name: "default", title: "Default", description: "Single pressed chips with an icon." },
    { name: "outline", title: "Outline", description: "Outline variant and sizes for filters." },
  ],
  props: [
    {
      component: "Toggle",
      rows: [
        { name: "variant", type: '"default" | "outline"', default: '"default"', description: "Surface-3 chip or bordered chip." },
        { name: "size", type: '"default" | "sm" | "lg"', default: '"default"', description: "Chip height: h-9, h-8 or h-10." },
        { name: "pressed", type: "boolean", description: "Controlled pressed state." },
        { name: "defaultPressed", type: "boolean", default: "false", description: "Initial pressed state." },
        { name: "onPressedChange", type: "(pressed: boolean) => void", description: "Called when the state changes." },
      ],
    },
  ],
  guidelines: [
    "Use a toggle for an on/off view option; use a switch for a setting that takes effect immediately.",
    "Pressed is shown by fill and aria-pressed, so keep the label the same in both states.",
    "Icon-only toggles need an aria-label.",
  ],
}

export default doc
