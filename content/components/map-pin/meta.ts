import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "map-pin",
  title: "Map Pin",
  description:
    "A pill label (name · status) on a stem with a dot that marks the exact spot. Four states: default, selected, done and muted.",
  category: "Map",
  kind: "kit",
  files: ["components/ui/map-pin.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority", "lucide-react"],
  registryDependencies: ["aerial-map"],
  demos: [
    { name: "states", title: "States", description: "default, selected (accent with icon), done (light with check) and muted." },
    { name: "selectable", title: "Selectable stands", description: "Pins with onClick become toggle buttons; one stand is selected at a time." },
    { name: "links", title: "As links", description: "render={<a />} turns the pill into a link to the stand page." },
  ],
  props: [
    {
      component: "MapPin",
      rows: [
        { name: "name", type: "ReactNode", description: "Stand, hole or plot name." },
        { name: "status", type: "ReactNode", description: "Shown after a middle dot, dimmer than the name." },
        { name: "state", type: '"default" | "selected" | "done" | "muted"', default: '"default"', description: "Visual state. Done shows a check unless icon is set." },
        { name: "icon", type: "ReactNode", description: "Leading icon, usually on the selected pin." },
        { name: "x / y", type: "number", description: "Percent position inside MapCanvas; the dot sits on the point. Omit to render inline." },
        { name: "onClick", type: "(event) => void", description: "Makes the pill a button with aria-pressed reflecting the selected state." },
        { name: "render", type: "ReactElement | function", description: "Replace the pill element, e.g. with a link." },
      ],
    },
  ],
  guidelines: [
    "Status reads in words (Ready, Dry, Stressed); never rely on the pin color alone.",
    "Only one selected pin per map. Mute pins that are out of the current filter instead of hiding them.",
    "Keep labels to name · one-word status so pins do not collide.",
  ],
}

export default doc
