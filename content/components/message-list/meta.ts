import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "message-list",
  title: "Message List",
  description:
    "Recent messages with gradient initials avatars, sender, one-line preview and time, an unread state, and a header with a View all slot.",
  category: "Data display",
  kind: "kit",
  files: ["components/ui/message-list.tsx"],
  dependencies: ["@base-ui/react"],
  registryDependencies: ["avatar"],
  demos: [
    { name: "default", title: "Recent messages", description: "Crew, field lead and weather station, as in Pinea." },
    { name: "links", title: "Unread and links", description: "Rows rendered as links; unread rows get weight, a dot and an accent time." },
  ],
  props: [
    {
      component: "MessageList",
      rows: [
        { name: "title", type: "ReactNode", description: "Header title." },
        { name: "action", type: "ReactNode", description: "Header right slot, e.g. a View all link." },
      ],
    },
    {
      component: "MessageListItem",
      rows: [
        { name: "name", type: "string", description: "Sender." },
        { name: "preview", type: "ReactNode", description: "First line of the message; truncated." },
        { name: "time", type: "ReactNode", description: "Relative time: now, 1h, 3h." },
        { name: "initials", type: "string", description: "Defaults to the first letters of name (C2, AB, WS)." },
        { name: "tone", type: '"accent" | "neutral" | "light"', description: "Avatar gradient. Defaults to a stable pick per sender." },
        { name: "unread", type: "boolean", default: "false", description: "Bold name, dot and accent time; adds \"unread\" for screen readers." },
        { name: "render", type: "ReactElement | function", description: "Make the row a link or button." },
      ],
    },
  ],
  guidelines: [
    "Three to five rows on a dashboard; the rest is behind View all.",
    "Previews are one line. Do not wrap them.",
  ],
}

export default doc
