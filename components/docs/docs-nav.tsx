"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

export type NavGroup = { title: string; items: { href: string; label: string; badge?: string }[] }

export function DocsNav({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname().replace(/\/$/, "")

  return (
    <nav className="space-y-7 text-sm">
      {groups.map((g) => (
        <div key={g.title} className="space-y-1.5">
          <p className="px-3 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            {g.title}
          </p>
          <ul className="space-y-0.5">
            {g.items.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground",
                      active && "bg-surface-3 text-foreground"
                    )}
                  >
                    {item.label}
                    {item.badge ? (
                      <span className="rounded-full bg-primary/15 px-1.5 text-[10px] font-medium text-primary">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
