import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "notification-button",
  title: "Notification Button",
  description: "A round icon button with an accent dot when something is unread. The count is part of its accessible name.",
  category: "Navigation",
  kind: "kit",
  files: ["components/ui/notification-button.tsx"],
  dependencies: ["lucide-react"],
  registryDependencies: ["button"],
  demos: [
    { name: "default", title: "Default", description: "Two unread: the dot shows and the label reads \"Notifications, 2 unread\"." },
    { name: "states", title: "States", description: "Nothing unread, unread, and a custom icon and label." },
  ],
  props: [
    {
      component: "NotificationButton",
      rows: [
        { name: "count", type: "number", default: "0", description: "Unread count. Shows the dot and is added to aria-label when > 0." },
        { name: "dot", type: "boolean", description: "Force the dot on or off." },
        { name: "label", type: "string", default: '"Notifications"', description: "Base accessible name." },
        { name: "children", type: "ReactNode", description: "Replaces the bell icon." },
      ],
    },
  ],
  guidelines: [
    "The dot means unread, nothing else. Clear it as soon as the panel is opened.",
    "Change label together with the icon (\"Messages\", \"Alerts\").",
  ],
}

export default doc
