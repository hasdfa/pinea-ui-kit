/** `search` is the landing screen; the other four are the named screens. */
export type TreeFinderStep = "search" | "found" | "measured" | "pickup" | "match"

export const treeFinderSteps = [
  { step: "found", title: "Your tree, found", caption: "From the trail to the right fir" },
  { step: "measured", title: "Every tree, measured", caption: "Height, shape and species" },
  { step: "pickup", title: "Book the pickup", caption: "Cut fresh on the day" },
  { step: "match", title: "Why it matches", caption: "Scored on what matters to you" },
] as const satisfies readonly { step: TreeFinderStep; title: string; caption: string }[]

