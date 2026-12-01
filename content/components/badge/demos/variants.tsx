import { Badge } from "@/components/ui/badge"

const variants = [
  "default",
  "secondary",
  "soft",
  "success",
  "warning",
  "destructive",
  "outline",
  "ghost",
  "link",
] as const

export default function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  )
}
