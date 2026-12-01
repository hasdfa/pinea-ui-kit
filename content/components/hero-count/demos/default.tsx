import { HeroCount } from "@/components/ui/hero-count"

export default function HeroCountDefault() {
  return (
    <HeroCount
      value={1}
      caption="tree · your match"
      description={
        <>
          <span aria-hidden className="size-2 rounded-full bg-primary" />
          Tagged · No. 0712 · 7.2 ft
        </>
      }
    />
  )
}
