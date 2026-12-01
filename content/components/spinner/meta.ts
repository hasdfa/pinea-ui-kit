import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "spinner",
  title: "Spinner",
  description: "A spinning loader icon in the accent color for buttons and inline waits.",
  category: "Feedback",
  kind: "base",
  files: ["components/ui/spinner.tsx"],
  dependencies: ["lucide-react", "cn"],
  demos: [
    { name: "default", title: "In a button", description: "A disabled Syncing… button." },
    { name: "inline", title: "Inline and sizes", description: "Next to text, and at three sizes." },
  ],
  props: [{ component: "Spinner", rows: [{ name: "className", type: "string", description: "Set size with size-* and color with text-*; defaults to size-4 text-primary." }] }],
  guidelines: [
    "Do pair it with text such as Syncing… so state is not shown by motion alone.",
    "Don't use it for waits longer than a few seconds; show Progress.",
  ],
}

export default doc
