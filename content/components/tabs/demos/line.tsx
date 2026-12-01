import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsLine() {
  return (
    <Tabs defaultValue="overview" className="w-96">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="crews">Crews</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-sm text-muted-foreground">
        Stand 07 · Ready. <span className="tabular-nums">1,240</span> trees, Grade A 84%.
      </TabsContent>
      <TabsContent value="crews" className="text-sm text-muted-foreground">
        Crew Alder, 8 people, on site from 06:30.
      </TabsContent>
      <TabsContent value="history" className="text-sm text-muted-foreground">
        Planted 2018, thinned 2022, graded last Monday.
      </TabsContent>
    </Tabs>
  )
}
