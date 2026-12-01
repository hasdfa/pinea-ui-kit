"use client"

import { InstallCommand } from "@/components/docs/install-command"
import { usePalette } from "@/components/docs/palette-switcher"
import { getPalette, palettes } from "@/lib/palettes"
import { siteConfig } from "@/lib/site"

/** Install command for whichever palette the header switcher has selected. */
export function ThemeInstall() {
  const { palette } = usePalette()
  const p = getPalette(palette) ?? palettes[0]

  return (
    <div className="space-y-2.5">
      <p className="text-sm text-muted-foreground">
        Install the <span className="text-foreground">{p.label}</span> theme
      </p>
      <InstallCommand target={`${siteConfig.url}/r/theme-${p.name}.json`} />
    </div>
  )
}
