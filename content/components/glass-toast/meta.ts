import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "glass-toast",
  title: "Glass Toast",
  description:
    "A glass pill toast with an accent check circle and one line of text. Use the component inline, or call glassToast() to show it through sonner.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/glass-toast.tsx"],
  dependencies: ["lucide-react", "sonner"],
  registryDependencies: ["glass", "sonner"],
  demos: [
    { name: "default", title: "Default", description: "Inline confirmation over imagery." },
    { name: "trigger", title: "glassToast()", description: "Shows the pill through sonner's Toaster." },
  ],
  guidelines: [
    "One line, under ~32 characters: what happened · when (Slot locked · Sat 20 Dec).",
    "The check circle confirms success; for warnings or errors use the regular sonner toast.",
    "glassToast needs a mounted <Toaster /> from components/ui/sonner.",
  ],
  props: [
    {
      component: "GlassToast",
      rows: [
        { name: "icon", type: "ReactNode", default: "<CheckIcon />", description: "Content of the accent circle." },
        { name: "children", type: "ReactNode", description: "The message." },
      ],
    },
    {
      component: "glassToast(message, opts)",
      rows: [
        { name: "message", type: "ReactNode", description: "Toast text." },
        { name: "opts", type: "ExternalToast & { icon?: ReactNode }", description: "Any sonner option (duration, position, id…) plus the circle icon. Returns the toast id." },
      ],
    },
  ],
}

export default doc
