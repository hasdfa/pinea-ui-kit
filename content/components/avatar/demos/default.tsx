import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarDefault() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg">
        <AvatarFallback>EL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <Avatar size="sm">
        <AvatarFallback>C2</AvatarFallback>
      </Avatar>
    </div>
  )
}
