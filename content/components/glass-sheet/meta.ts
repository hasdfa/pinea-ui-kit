import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "glass-sheet",
  title: "Glass Sheet",
  description:
    "The iOS bottom sheet as a presentational container: strong glass with a refraction edge, 36px corners, an optional grabber, a header row for tabs and a body that can collapse.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/glass-sheet.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority", "lucide-react"],
  registryDependencies: ["glass"],
  demos: [
    { name: "default", title: "Tree sheet", description: "Glass tabs in the header, a collapse chevron, and the Tree tab body." },
    { name: "docked", title: "Docked with grabber", description: "edge=\"bottom\" with a grabber and the Match tab: sort chips and a reserve button." },
  ],
  guidelines: [
    "This is not a modal: it never traps focus or dims the page. Use Sheet or Drawer for that.",
    "Put GlassTabs or a title in the header; keep the body to cards built from Glass (subtle).",
    "Nest at most one glass layer inside the sheet so the blur stays legible.",
  ],
  props: [
    {
      component: "GlassSheet",
      rows: [
        { name: "edge", type: '"floating" | "bottom"', default: '"floating"', description: "All corners rounded, or docked with only top corners rounded." },
        { name: "grabber", type: "boolean", default: "false", description: "Shows the drag handle at the top." },
        { name: "intensity", type: '"subtle" | "regular" | "strong"', default: '"strong"', description: "Glass fill." },
        { name: "refraction", type: "boolean", default: "true", description: "Iridescent edge." },
        { name: "open / defaultOpen / onOpenChange", type: "boolean / (open) => void", default: "defaultOpen: true", description: "Collapsed state of GlassSheetContent (Base UI Collapsible.Root)." },
      ],
    },
    {
      component: "GlassSheetToggle",
      rows: [
        { name: "aria-label", type: "string", default: '"Toggle sheet"', description: "The chevron flips when the sheet is collapsed." },
      ],
    },
    {
      component: "GlassSheetHeader / GlassSheetContent",
      rows: [
        { name: "children", type: "ReactNode", description: "Header row and collapsible body." },
      ],
    },
  ],
}

export default doc
