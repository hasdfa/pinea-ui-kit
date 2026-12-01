import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarBadgeDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarFallback>EL</AvatarFallback>
        <AvatarBadge className="bg-primary" />
      </Avatar>
      <div className="leading-tight">
        <p className="text-sm font-medium">Elena L.</p>
        <p className="text-xs text-muted-foreground">Online · Stand 07</p>
      </div>
    </div>
  )
}
