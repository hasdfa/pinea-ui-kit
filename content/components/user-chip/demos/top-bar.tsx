import { TreePineIcon } from "lucide-react"

import { AppLogo } from "@/components/ui/app-logo"
import { NotificationButton } from "@/components/ui/notification-button"
import { SearchPill } from "@/components/ui/search-pill"
import { UserChip } from "@/components/ui/user-chip"

export default function UserChipTopBar() {
  return (
    <header className="flex w-full flex-wrap items-center gap-3">
      <AppLogo name="Pinea" icon={<TreePineIcon />} className="mr-3" />
      <SearchPill placeholder="Search stands, species, crews…" wrapperClassName="max-w-sm flex-1 min-w-48" />
      <div className="ml-auto flex items-center gap-2">
        <NotificationButton count={2} />
        <UserChip name="Erik L." role="Farm manager" />
      </div>
    </header>
  )
}
