import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "nav-rail",
  title: "Nav Rail",
  description:
    "The fluid sidebar: a collapsed icon rail (active item in an accent circle) that expands into a labeled list (active item in a grey capsule).",
  category: "Navigation",
  kind: "kit",
  files: ["components/ui/nav-rail.tsx"],
  dependencies: ["@base-ui/react", "lucide-react"],
  demos: [
    { name: "fluid", title: "Fluid", description: "Collapsed until hovered or reached with Tab, then expands over the map." },
    { name: "toggle", title: "Toggle button", description: "Controlled expanded state with NavRailToggle." },
    { name: "links", title: "Links", description: "render={<a />} for router links; aria-current marks the active page." },
  ],
  props: [
    {
      component: "NavRail",
      rows: [
        { name: "expanded", type: "boolean", description: "Controlled expanded state." },
        { name: "defaultExpanded", type: "boolean", default: "false", description: "Initial state when uncontrolled." },
        { name: "onExpandedChange", type: "(expanded: boolean) => void", description: "Called when hover, focus or the toggle changes it." },
        { name: "expandOnHover", type: "boolean", default: "false", description: "Expand on pointer hover and keyboard focus; collapse when both leave." },
      ],
    },
    {
      component: "NavRailItem",
      rows: [
        { name: "icon", type: "ReactNode", description: "20px line icon." },
        { name: "label", type: "string", description: "Always in the accessibility tree; visible when expanded, a tooltip when collapsed." },
        { name: "active", type: "boolean", default: "false", description: "Current page. Sets aria-current=\"page\"." },
        { name: "indicator", type: "boolean | string", description: "Accent dot on the icon. A string is read out (\"3 unread\")." },
        { name: "render", type: "ReactElement | function", description: "Replace the button, e.g. render={<Link href=\"/stands\" />}." },
      ],
    },
    {
      component: "NavRailToggle",
      rows: [
        { name: "onClick", type: "(event) => void", description: "Runs before toggling; call preventDefault() to cancel." },
      ],
    },
  ],
  guidelines: [
    "Give the rail an aria-label (\"Main\") when the page has more than one nav.",
    "Five to seven destinations. Settings and help go to the user menu.",
    "Use the indicator dot for new activity only, never as decoration.",
  ],
}

export default doc
