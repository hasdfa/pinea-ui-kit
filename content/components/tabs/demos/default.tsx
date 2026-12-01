import { PackageIcon, TreePineIcon, TruckIcon } from "lucide-react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDefault() {
  return (
    <Tabs defaultValue="tree">
      <TabsList>
        <TabsTrigger value="tree"><TreePineIcon /> Tree</TabsTrigger>
        <TabsTrigger value="pickup"><TruckIcon /> Pickup</TabsTrigger>
        <TabsTrigger value="match"><PackageIcon /> Match</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
