import { TreePineIcon } from "lucide-react"

import { AppLogo } from "@/components/ui/app-logo"

export default function AppLogoSizes() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <AppLogo name="Pinea" icon={<TreePineIcon />} size="sm" />
      <a href="#top" className="rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <AppLogo name="Pinea" icon={<TreePineIcon />} />
      </a>
      <AppLogo name="Pinea" icon={<TreePineIcon />} size="lg" />
      <AppLogo name="Pinea" icon={<TreePineIcon />} size="lg" markOnly />
    </div>
  )
}
