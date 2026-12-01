import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "phone-frame",
  title: "Phone Frame",
  description:
    "A decorative iPhone-like device frame — 56px corners, dynamic island, a 9:41 status bar and the home indicator — with a full-bleed screen slot for presenting Glass (iOS) layouts.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/phone-frame.tsx"],
  dependencies: ["class-variance-authority", "lucide-react"],
  demos: [
    { name: "book-pickup", title: "Book the pickup", description: "Hero count, a confirmation toast and the glass sheet on the Pickup tab." },
    { name: "every-tree", title: "Every tree, measured", description: "Map pins and the sheet on the Tree tab: nearby card, height and four stat chips." },
  ],
  guidelines: [
    "Marketing and docs only — the chrome is aria-hidden and the screen is not a real viewport.",
    "Content is full-bleed under the status bar: start text ~56px from the top and keep 20px above the home indicator.",
    "Use sm in grids of screens, md for a single hero, lg for close-ups.",
  ],
  props: [
    {
      component: "PhoneFrame",
      rows: [
        { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "300, 360 or 400px wide at a 9:19.5 aspect." },
        { name: "time", type: "string", default: '"9:41"', description: "Status bar clock." },
        { name: "children", type: "ReactNode", description: "Screen content, clipped to the screen corners." },
      ],
    },
  ],
}

export default doc
