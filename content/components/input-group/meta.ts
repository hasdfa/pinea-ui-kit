import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "input-group",
  title: "Input Group",
  description: "An input or textarea pill with icons, text, buttons or keyboard hints attached inside it.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/input-group.tsx"],
  dependencies: ["class-variance-authority", "cn"],
  registryDependencies: ["button", "input", "textarea"],
  demos: [
    { name: "default", title: "Search", description: "Search pill with a leading icon and a shortcut hint." },
    { name: "addons", title: "Addons", description: "Text units and an inline action button." },
    { name: "textarea", title: "Textarea", description: "A block-end addon holding the send action." },
  ],
  props: [
    {
      component: "InputGroup",
      rows: [{ name: "className", type: "string", description: "Wraps InputGroupInput or InputGroupTextarea plus addons." }],
    },
    {
      component: "InputGroupAddon",
      rows: [{ name: "align", type: '"inline-start" | "inline-end" | "block-start" | "block-end"', default: '"inline-start"', description: "Where the addon sits. Clicking it focuses the input." }],
    },
    {
      component: "InputGroupButton",
      rows: [
        { name: "size", type: '"xs" | "sm" | "icon-xs" | "icon-sm"', default: '"xs"', description: "Compact pill sizes." },
        { name: "variant", type: "ButtonProps[\"variant\"]", default: '"ghost"', description: "Any Button variant." },
      ],
    },
    { component: "InputGroupText", rows: [{ name: "children", type: "ReactNode", description: "Static text such as a unit or prefix." }] },
  ],
  guidelines: [
    "Use InputGroupInput and InputGroupTextarea inside the group, not the bare Input.",
    "Keep addons small: one icon, one unit or one action.",
    "Give icon-only InputGroupButtons an aria-label.",
  ],
}

export default doc
