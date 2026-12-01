import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "avatar",
  title: "Avatar",
  description: "A round user image with an initials fallback on a soft accent fill, plus status badge and overlapping groups.",
  category: "Data display",
  kind: "base",
  files: ["components/ui/avatar.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "default", title: "Crew avatars", description: "Initials fallbacks in three sizes." },
    { name: "group", title: "Group with count", description: "Overlapping crew with a +3 overflow." },
    { name: "badge", title: "Presence badge", description: "AvatarBadge as an online dot." },
  ],
  props: [
    {
      component: "Avatar",
      rows: [{ name: "size", type: '"default" | "sm" | "lg"', default: '"default"', description: "32, 24 or 40 px circle." }],
    },
    {
      component: "AvatarImage",
      rows: [{ name: "src", type: "string", description: "Image URL. Falls back to AvatarFallback while loading or on error." }],
    },
    { component: "AvatarFallback", rows: [{ name: "children", type: "ReactNode", description: "One to two letters of initials." }] },
    { component: "AvatarBadge", rows: [{ name: "children", type: "ReactNode", description: "Optional icon; hidden on the sm size." }] },
    { component: "AvatarGroup / AvatarGroupCount", rows: [{ name: "children", type: "ReactNode", description: "Avatars overlap with a ring; the count shows the overflow." }] },
  ],
  guidelines: [
    "Do always provide an AvatarFallback; images can fail.",
    "Do keep initials to two letters.",
    "Don't rely on the badge color alone to convey presence; label it nearby.",
  ],
}

export default doc
