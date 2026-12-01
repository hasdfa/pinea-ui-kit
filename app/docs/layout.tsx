import "../docs.css"
import { DocsNav } from "@/components/docs/docs-nav"
import { SiteHeader } from "@/components/docs/site-header"
import { docsNav } from "@/lib/nav"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="mx-auto flex max-w-[1440px] gap-10 px-4 sm:px-6">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto py-8 pr-2 lg:block">
          <DocsNav groups={docsNav()} />
        </aside>
        <main className="min-w-0 flex-1 py-10 pb-24">{children}</main>
      </div>
    </>
  )
}
