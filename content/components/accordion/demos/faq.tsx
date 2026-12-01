import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AccordionFaq() {
  return (
    <Accordion defaultValue={["cut"]} className="w-96">
      <AccordionItem value="cut">
        <AccordionTrigger>When do we cut Stand 07?</AccordionTrigger>
        <AccordionContent>
          The cut window opens 14 Nov, once the grade check is signed off.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="crew">
        <AccordionTrigger>Which crew is assigned?</AccordionTrigger>
        <AccordionContent>Crew Alder, 8 people, led by Marta Kovac.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="replant">
        <AccordionTrigger>What is replanted afterwards?</AccordionTrigger>
        <AccordionContent>
          Two seedlings per cut tree, planted in spring.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
