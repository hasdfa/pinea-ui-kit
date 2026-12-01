import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ComponentPreview } from "@/components/docs/component-preview"
import { InstallCommand } from "@/components/docs/install-command"
import { DocSection, PageHeader } from "@/components/docs/page-header"
import { PropsTable } from "@/components/docs/props-table"
import { docs } from "@/lib/generated/docs"
import { siteConfig } from "@/lib/site"

export const dynamicParams = false

export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = docs.find((d) => d.slug === slug)
  return doc ? { title: doc.title, description: doc.description } : {}
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const doc = docs.find((d) => d.slug === slug)
  if (!doc) notFound()

  const [first, ...rest] = doc.demos

  return (
    <article className="max-w-4xl space-y-10">
      <PageHeader
        eyebrow={`${doc.category}${doc.kind === "kit" ? " · Pinea kit" : " · Base UI"}`}
        title={doc.title}
        description={doc.description}
      />

      {first ? <ComponentPreview slug={doc.slug} {...first} /> : null}

      <DocSection id="installation" title="Installation">
        <InstallCommand target={`${siteConfig.url}/r/${doc.slug}.json`} />
        <p className="text-sm text-muted-foreground">
          Or add the registry once to <code className="font-mono text-foreground">components.json</code> and
          install with <code className="font-mono text-foreground">@pinea/{doc.slug}</code> — see{" "}
          <Link className="text-primary underline-offset-4 hover:underline" href="/docs/installation">
            Installation
          </Link>
          .
        </p>
      </DocSection>

      {rest.length ? (
        <DocSection id="examples" title="Examples">
          <div className="space-y-12">
            {rest.map((d) => (
              <ComponentPreview key={d.name} slug={doc.slug} {...d} />
            ))}
          </div>
        </DocSection>
      ) : null}

      {doc.guidelines?.length ? (
        <DocSection id="guidelines" title="Guidelines">
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
            {doc.guidelines.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </DocSection>
      ) : null}

      {doc.props?.length ? (
        <DocSection id="api" title="API reference">
          <div className="space-y-8">
            {doc.props.map((p) => (
              <PropsTable key={p.component} {...p} />
            ))}
          </div>
        </DocSection>
      ) : null}
    </article>
  )
}
