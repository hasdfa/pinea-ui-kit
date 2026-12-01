import { FlagIcon, HouseIcon, SproutIcon, TreePineIcon } from "lucide-react"

import { AppLogo } from "@/components/ui/app-logo"

export default function AppLogoLockups() {
  return (
    <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-4">
      <AppLogo name="Pinea" icon={<TreePineIcon />} />
      <AppLogo name="Fairo" icon={<FlagIcon />} />
      <AppLogo name="Silvae" icon={<SproutIcon />} />
      <AppLogo name="Hearth" icon={<HouseIcon />} />
    </div>
  )
}
