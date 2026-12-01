export type Example = {
  slug: string
  title: string
  product: string
  description: string
  palette: string
  device: "tablet" | "phone" | "desktop"
}

export const examples: Example[] = [
  {
    slug: "tree-farm",
    title: "Tree Farm OS",
    product: "Pinea",
    description: "Stand height map, season KPIs, holiday orders and crew dispatch for a Christmas tree farm.",
    palette: "frost",
    device: "tablet",
  },
  {
    slug: "golf-course",
    title: "Golf course OS",
    product: "Fairo",
    description: "Green moisture map, course prep, rounds forecast and syringing crews.",
    palette: "fairway",
    device: "tablet",
  },
  {
    slug: "reforestation",
    title: "Reforestation OS",
    product: "Silvae",
    description: "Canopy health (NDVI), survival, carbon captured and irrigation for restoration plots.",
    palette: "canopy",
    device: "tablet",
  },
  {
    slug: "tree-finder",
    title: "Liquid glass tree finder",
    product: "Pinea",
    description: "Find your tree, see it measured, book the pickup and reserve it — four iPhone screens.",
    palette: "frost",
    device: "phone",
  },
]
