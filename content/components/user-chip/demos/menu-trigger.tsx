"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { UserChip } from "@/components/ui/user-chip"

export default function UserChipMenuTrigger() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<UserChip name="Anna Berg" role="Field lead" render={<button type="button" />} />} />
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Crew 2 schedule</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
