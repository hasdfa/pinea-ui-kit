import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "detail-card",
  title: "Detail Card",
  description:
    "The stand, hole or plot card that floats beside the map: photo with a status badge and menu, title, meta line, hero metric with trend, stats and one action or a done line.",
  category: "Data display",
  kind: "kit",
  files: ["components/ui/detail-card.tsx"],
  dependencies: ["class-variance-authority", "lucide-react"],
  registryDependencies: ["button"],
  demos: [
    { name: "stand", title: "Stand", description: "Pinea: ready to cut, with the Start harvest action." },
    { name: "done", title: "Done state", description: "Fairo: the action has been taken; the footer confirms who is on it." },
    { name: "plot", title: "Plot with photo", description: "Silvae: any node works as media, here an <img> with a falling trend." },
  ],
  props: [
    {
      component: "DetailCard",
      rows: [
        { name: "variant", type: '"default" | "glass"', default: '"default"', description: "Solid raised surface or translucent glass over imagery." },
      ],
    },
    {
      component: "DetailCardMedia",
      rows: [
        { name: "children", type: "ReactNode", description: "An <img> (cover-fitted) or any node, e.g. AerialMap." },
        { name: "badge", type: "ReactNode", description: "Accent status pill in the top-left corner; include an icon." },
        { name: "menu", type: "ReactNode", description: "Top-right slot, usually DetailCardMenu." },
      ],
    },
    {
      component: "DetailCardMetric",
      rows: [
        { name: "value", type: "ReactNode", description: "Hero metric, e.g. 7.2 ft average." },
        { name: "trend", type: "ReactNode", description: "Short context next to an arrow." },
        { name: "direction", type: '"up" | "down"', default: '"up"', description: "Arrow direction, also read by screen readers." },
      ],
    },
    {
      component: "DetailCardFooter",
      rows: [
        { name: "children", type: "ReactNode", description: "A Button; it is stretched into a full-width pill." },
        { name: "done", type: "ReactNode", description: "Replaces the action with a check line (role=status)." },
      ],
    },
    {
      component: "DetailCardMenu",
      rows: [
        { name: "aria-label", type: "string", default: '"More actions"', description: "Name the object: \"Stand 07 actions\"." },
      ],
    },
  ],
  guidelines: [
    "One primary action per card. After it runs, swap it for the done line instead of disabling it.",
    "The meta line is facts separated by middle dots: size · count · year.",
    "Keep stats to three short items; anything longer belongs in a panel.",
  ],
}

export default doc
