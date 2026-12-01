import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "switch",
  title: "Switch",
  description: "A pill switch for settings that take effect immediately.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/switch.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "default", title: "Settings list", description: "Smart home toggles with descriptions." },
    { name: "sizes", title: "Sizes", description: "default and sm." },
  ],
  props: [
    {
      component: "Switch",
      rows: [
        { name: "size", type: '"default" | "sm"', default: '"default"', description: "40x24 or 32x20." },
        { name: "checked / defaultChecked", type: "boolean", description: "Controlled or initial state." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called when toggled." },
        { name: "disabled", type: "boolean", description: "Disables interaction." },
      ],
    },
  ],
  guidelines: [
    "Use for on/off settings that apply right away; use a checkbox in forms that need a submit.",
    "Label the state of the setting, not the action (Frost alerts, not Enable frost alerts).",
  ],
}

export default doc
