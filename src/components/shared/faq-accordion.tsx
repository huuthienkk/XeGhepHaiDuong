import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface FAQItem {
  id: string
  question: string
  answer: string
  category?: string
}

interface FAQAccordionProps {
  items: FAQItem[]
  className?: string
}

export default function FAQAccordion({ items, className }: FAQAccordionProps) {
  if (!items || items.length === 0) {
    return (
      <div className="text-center text-slate-500 py-8 text-sm">
        Không tìm thấy câu hỏi thường gặp nào.
      </div>
    )
  }

  return (
    <Accordion className={className}>
      {items.map((item, index) => (
        <AccordionItem
          key={item.id}
          value={`faq-${index}`}
          className="border border-slate-100 rounded-xl px-4 mb-3 bg-white shadow-sm hover:shadow transition-shadow overflow-hidden"
        >
          <AccordionTrigger className="text-left font-bold text-slate-800 hover:text-blue-600 py-4.5 hover:no-underline text-sm md:text-base">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 leading-relaxed text-sm pb-4.5 pt-1 border-t border-slate-50 mt-1">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
