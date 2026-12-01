import { HeroCount } from "@/components/ui/hero-count"

export default function HeroCountDecimals() {
  return (
    <HeroCount
      value={7.2}
      from={1.3}
      decimals={1}
      duration={800}
      caption="ft"
      description="Measured from the drone · No. 0712"
    />
  )
}
