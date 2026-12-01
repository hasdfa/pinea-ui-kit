"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { CopyButton } from "./copy-button"

const runners = [
  { id: "pnpm", cmd: "pnpm dlx shadcn@latest add" },
  { id: "bun", cmd: "bunx --bun shadcn@latest add" },
  { id: "npm", cmd: "npx shadcn@latest add" },
] as const

export function InstallCommand({ target }: { target: string }) {
  return (
    <Tabs defaultValue="pnpm" className="gap-0 overflow-hidden rounded-2xl border border-border bg-surface-1">
      <div className="flex items-center justify-between border-b border-border px-2 py-1.5">
        <TabsList variant="line">
          {runners.map((r) => (
            <TabsTrigger key={r.id} value={r.id} className="font-mono text-xs">
              {r.id}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {runners.map((r) => {
        const line = `${r.cmd} ${target}`
        return (
          <TabsContent key={r.id} value={r.id} className="relative">
            <pre className="overflow-x-auto px-4 py-3.5 pr-12 font-mono text-[13px] text-foreground">
              {line}
            </pre>
            <CopyButton value={line} className="absolute top-2 right-2" />
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
