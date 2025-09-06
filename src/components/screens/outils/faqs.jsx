import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/faq-items";

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="py-8 xl:py-16"
    >
      <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none mb-6 xl:mb-12 font-jost">
        Questions fréquentes
      </h2>
      <Accordion
        type="single"
        collapsible
        className="grid grid-cols-1 lg:grid-cols-2 gap-y-2.5 gap-x-12 w-full"
      >
        {faqItems.map(({ title, content }, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
          >
            <AccordionTrigger className="border border-[#2D3748] hover:shadow-2xl rounded-md font-semibold text-[22px] text-primary-foreground">
              {title}
            </AccordionTrigger>
            <AccordionContent className="p-4 text-[22px]">
              {content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
