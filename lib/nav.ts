import type { NavGroup } from "@/components/docs/docs-nav"
import type { DocCategory } from "@/lib/docs-types"
import { docs } from "@/lib/generated/docs"

export const categoryOrder: DocCategory[] = [
  "Data display",
  "Charts",
  "Map",
  "Navigation",
  "Glass (iOS)",
  "Layout",
  "Actions",
  "Forms",
  "Overlays",
  "Feedback",
]

export const foundations = [
  { href: "/docs", label: "Introduction" },
  { href: "/docs/installation", label: "Installation" },
  { href: "/docs/theming", label: "Theming" },
  { href: "/docs/colors", label: "Colors" },
  { href: "/docs/typography", label: "Typography" },
  { href: "/docs/surfaces", label: "Surfaces & radius" },
  { href: "/docs/motion", label: "Motion" },
]

export function docsNav(): NavGroup[] {
  const groups: NavGroup[] = [{ title: "Getting started", items: foundations }]
  for (const cat of categoryOrder) {
    const items = docs
      .filter((d) => d.category === cat)
      .sort((a, b) => a.title.localeCompare(b.title))
      .map((d) => ({
        href: `/docs/components/${d.slug}`,
        label: d.title,
        badge: d.kind === "kit" ? "kit" : undefined,
      }))
    if (items.length) groups.push({ title: cat, items })
  }
  return groups
}
