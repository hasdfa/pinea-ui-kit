"use client"

import * as React from "react"

import { palettes, defaultPalette } from "@/lib/palettes"
import { cn } from "@/lib/utils"

const STORAGE_KEY = "pinea-palette"

/** Inline script for <head>: applies the stored palette before first paint. */
export const paletteScript = `try{var p=localStorage.getItem("${STORAGE_KEY}");if(p)document.documentElement.dataset.palette=p}catch(e){}`

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ["data-palette"] })
  return () => observer.disconnect()
}

export function usePalette() {
  const palette = React.useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.palette ?? defaultPalette,
    () => defaultPalette
  )

  const setPalette = React.useCallback((name: string) => {
    document.documentElement.dataset.palette = name
    try {
      localStorage.setItem(STORAGE_KEY, name)
    } catch {}
  }, [])

  return { palette, setPalette }
}

export function PaletteSwitcher({ className }: { className?: string }) {
  const { palette, setPalette } = usePalette()

  return (
    <div
      role="radiogroup"
      aria-label="Palette"
      className={cn(
        "flex items-center gap-1 rounded-full border border-border bg-surface-1 p-1",
        className
      )}
    >
      {palettes.map((p) => (
        <button
          key={p.name}
          type="button"
          role="radio"
          aria-checked={palette === p.name}
          title={`${p.label} — ${p.product}`}
          onClick={() => setPalette(p.name)}
          className="group flex size-7 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring aria-checked:bg-surface-3"
        >
          <span
            className="size-4 rounded-full ring-1 ring-black/20"
            style={{
              background: `linear-gradient(135deg, ${p.vars.background} 50%, ${p.vars.primary} 50%)`,
            }}
          />
          <span className="sr-only">{p.label}</span>
        </button>
      ))}
    </div>
  )
}
