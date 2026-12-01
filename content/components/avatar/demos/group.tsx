import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"

export default function AvatarGroupDemo() {
  return (
    <div className="flex items-center gap-3">
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>EL</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>MK</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
      <span className="text-sm text-muted-foreground">Crew 2 · 6 members</span>
    </div>
  )
}
