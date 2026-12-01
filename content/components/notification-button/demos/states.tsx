import { ThermometerSnowflakeIcon } from "lucide-react"

import { NotificationButton } from "@/components/ui/notification-button"

export default function NotificationButtonStates() {
  return (
    <div className="flex items-center gap-3">
      <NotificationButton />
      <NotificationButton count={5} />
      <NotificationButton label="Frost alerts" count={1}>
        <ThermometerSnowflakeIcon aria-hidden />
      </NotificationButton>
    </div>
  )
}
