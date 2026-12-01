import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "glass-tabs",
  title: "Glass Tabs",
  description:
    "Segmented tabs on Base UI Tabs: icon and label triggers on a glass rail, a lighter glass capsule that slides to the active tab, and a trailing action slot.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/glass-tabs.tsx"],
  dependencies: ["@base-ui/react"],
  registryDependencies: ["glass"],
  demos: [
    { name: "default", title: "Default", description: "Tree, Pickup and Match with a trailing chevron." },
    { name: "with-panels", title: "With panels", description: "Each tab swaps the content below the rail." },
  ],
  guidelines: [
    "Two to four tabs. Labels are one word; the icon repeats the meaning, never replaces it.",
    "The action slot sits outside the tablist, so give its button its own aria-label.",
    "The capsule slides with a 300 ms spring-like ease and jumps instantly under reduced motion.",
  ],
  props: [
    {
      component: "GlassTabs",
      rows: [
        { name: "value / defaultValue", type: "string", description: "Active tab (Base UI Tabs.Root)." },
        { name: "onValueChange", type: "(value) => void", description: "Called when the active tab changes." },
      ],
    },
    {
      component: "GlassTabsList",
      rows: [
        { name: "action", type: "ReactNode", description: "Trailing slot after the rail, e.g. a GlassIconButton or GlassSheetToggle." },
      ],
    },
    {
      component: "GlassTabsTrigger",
      rows: [
        { name: "value", type: "string", description: "Tab id. Children are an icon and a label." },
      ],
    },
    {
      component: "GlassTabsContent",
      rows: [{ name: "value", type: "string", description: "Panel shown for the matching tab." }],
    },
  ],
}

export default doc
