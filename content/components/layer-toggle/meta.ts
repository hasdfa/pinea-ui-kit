import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "layer-toggle",
  title: "Layer Toggle",
  description:
    "Single-select pill group for map layers (Height, Density, Orders, Frost). One layer is always on; the active pill takes the accent fill.",
  category: "Map",
  kind: "kit",
  files: ["components/ui/layer-toggle.tsx"],
  dependencies: ["@base-ui/react"],
  registryDependencies: ["toggle-group"],
  demos: [
    { name: "vertical", title: "Vertical stack", description: "Floating over the map, as in the stand height map." },
    { name: "horizontal", title: "Horizontal", description: "A row of pills under a chart or along the map edge." },
  ],
  props: [
    {
      component: "LayerToggle",
      rows: [
        { name: "value", type: "string", description: "Controlled active layer." },
        { name: "defaultValue", type: "string", description: "Initial layer when uncontrolled." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new layer. Pressing the active pill does not clear it." },
        { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Stack direction and arrow-key axis." },
      ],
    },
    {
      component: "LayerToggleItem",
      rows: [
        { name: "value", type: "string", description: "Layer id." },
        { name: "children", type: "ReactNode", description: "Short label, optionally with an icon." },
      ],
    },
  ],
  guidelines: [
    "Give the group an aria-label (\"Map layer\"); arrow keys move between pills.",
    "Keep it to two to five layers with one-word labels.",
    "Use it for mutually exclusive layers. For filters that combine, use checkboxes or chips.",
  ],
}

export default doc
