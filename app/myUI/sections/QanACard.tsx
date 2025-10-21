import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function QCard() {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full text-black"
      defaultValue="item-1"
      
    >
      <AccordionItem value="item-1 flex bg-red">
        <AccordionTrigger className="text-2xl">How do you currently operate ?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-black text-[20px]">
          <p>
            For now, we work based on orders. Each project starts with the
            customer’s 
          </p>
          <p>idea or image and we offer consultation and sketching
            services to </p>
            <p>
              turn that concept into a unique, finished art piece.
            </p>
  
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
