import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "sonner",
  title: "Sonner",
  description: "Pill toasts via Sonner, with themed icons for success, info, warning, error and loading.",
  category: "Feedback",
  kind: "base",
  files: ["components/ui/sonner.tsx"],
  dependencies: ["sonner", "lucide-react"],
  demos: [
    { name: "default", title: "Dispatch with undo", description: "A toast with a description and an Undo action." },
    { name: "promise", title: "Promise", description: "Loading, then success or error via toast.promise." },
    { name: "warning", title: "Warning", description: "A frost warning toast." },
  ],
  props: [
    {
      component: "Toaster",
      rows: [{ name: "...props", type: "ToasterProps", description: "Mount once in the root layout. Trigger with toast(), toast.success(), toast.promise() from \"sonner\"." }],
    },
  ],
  guidelines: [
    "Do mount Toaster once; it is already in the root layout here.",
    "Do keep titles short and put detail in description.",
    "Don't use toasts for errors the user must act on; keep those inline.",
  ],
}

export default doc
