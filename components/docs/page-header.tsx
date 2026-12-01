export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <header className="max-w-3xl space-y-3 pb-10">
      {eyebrow ? (
        <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">{eyebrow}</p>
      ) : null}
      <h1 className="text-4xl font-medium tracking-tight text-balance">{title}</h1>
      {description ? (
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>
      ) : null}
      {children}
    </header>
  )
}

export function DocSection({
  id,
  title,
  children,
}: {
  id?: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-5 pt-6">
      <h2 className="border-b border-border pb-2 text-2xl font-medium tracking-tight">{title}</h2>
      {children}
    </section>
  )
}
