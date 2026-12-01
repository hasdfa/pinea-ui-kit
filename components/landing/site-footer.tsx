import Link from "next/link"

import { Logo } from "@/components/docs/logo"
import { siteConfig } from "@/lib/site"

const columns = [
  {
    title: "Kit",
    links: [
      { href: "/docs", label: "Introduction" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/docs/components", label: "Components" },
      { href: "/examples", label: "Examples" },
    ],
  },
  {
    title: "Foundations",
    links: [
      { href: "/docs/theming", label: "Theming" },
      { href: "/docs/colors", label: "Colors" },
      { href: "/docs/typography", label: "Typography" },
      { href: "/docs/motion", label: "Motion" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-md space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Visual language inspired by the Pinea, Fairo and Silvae dashboard concepts by{" "}
            <a
              href="https://instagram.com/felvrabr"
              className="text-foreground underline-offset-4 hover:underline"
            >
              Felvra
            </a>
            . Pinea UI is an independent implementation, not affiliated with Felvra, and contains none of
            their assets.
          </p>
          <p className="text-sm text-muted-foreground">
            MIT License ·{" "}
            <a href={siteConfig.repo} className="text-foreground underline-offset-4 hover:underline">
              GitHub
            </a>
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-foreground/85 transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  )
}
