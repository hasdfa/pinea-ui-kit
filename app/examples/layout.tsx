import { SiteHeader } from "@/components/docs/site-header"

export default function ExamplesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  )
}
