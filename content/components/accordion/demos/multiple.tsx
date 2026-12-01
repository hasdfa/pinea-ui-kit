import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AccordionMultiple() {
  return (
    <Accordion multiple defaultValue={["soil", "water"]} className="w-96">
      <AccordionItem value="soil">
        <AccordionTrigger>Soil moisture</AccordionTrigger>
        <AccordionContent>
          <span className="tabular-nums">38</span> % across the north ridge stands.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="water">
        <AccordionTrigger>Irrigation</AccordionTrigger>
        <AccordionContent>Zones 1-4 run nightly at 02:00 for 20 minutes.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="frost">
        <AccordionTrigger>Frost alerts</AccordionTrigger>
        <AccordionContent>No alerts this week.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
