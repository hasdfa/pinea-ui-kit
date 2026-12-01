import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "table",
  title: "Table",
  description: "A semantic data table with muted headers, hairline rows and an optional footer for totals.",
  category: "Data display",
  kind: "base",
  files: ["components/ui/table.tsx"],
  dependencies: ["cn"],
  demos: [
    { name: "default", title: "Work orders", description: "Work orders inside a rounded panel with status badges." },
    { name: "compact", title: "Totals footer", description: "A compact table with a TableFooter summing the harvest." },
  ],
  props: [
    { component: "Table", rows: [{ name: "className", type: "string", description: "Applied to the table; the wrapper scrolls horizontally." }] },
    { component: "TableHeader / TableBody / TableFooter / TableRow", rows: [{ name: "className", type: "string", description: "Standard section elements." }] },
    { component: "TableHead / TableCell", rows: [{ name: "className", type: "string", description: "Use text-right tabular-nums for numeric columns." }] },
    { component: "TableCaption", rows: [{ name: "children", type: "ReactNode", description: "Accessible description of the table." }] },
  ],
  guidelines: [
    "Do right-align numbers and use tabular-nums.",
    "Do wrap the table in a rounded-3xl bg-surface-1 container when it sits on the page.",
    "Don't pack more than one status per row.",
  ],
}

export default doc
