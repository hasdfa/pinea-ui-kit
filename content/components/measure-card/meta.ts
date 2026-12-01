import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "measure-card",
  title: "Measure Card",
  description:
    "A glass card for one measurement: uppercase eyebrow, a big thin value with its unit, a thin accent meter and a caption that says what the number means.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/measure-card.tsx"],
  dependencies: ["@base-ui/react"],
  registryDependencies: ["glass"],
  demos: [
    { name: "default", title: "Default", description: "Height 7.2 ft against an 8 ft ceiling." },
    { name: "action", title: "With an action", description: "No value or meter: a statement and a confirmed accent button." },
  ],
  guidelines: [
    "The caption turns the number into a decision (Fits ceilings up to 8 ft).",
    "The meter is a Base UI Meter labelled by the eyebrow; omit progress when there is no range.",
    "Use one top-right icon button at most.",
  ],
  props: [
    {
      component: "MeasureCard",
      rows: [
        { name: "label", type: "ReactNode", description: "Eyebrow, uppercase." },
        { name: "value", type: "ReactNode", description: "Big light number. Optional." },
        { name: "unit", type: "ReactNode", description: "Unit next to the value, muted." },
        { name: "progress", type: "number", description: "Meter fill 0–100; omitted hides the meter." },
        { name: "caption", type: "ReactNode", description: "Muted line under the meter." },
        { name: "action", type: "ReactNode", description: "Top-right slot, usually a GlassIconButton." },
        { name: "children", type: "ReactNode", description: "Extra content at the bottom." },
      ],
    },
  ],
}

export default doc
