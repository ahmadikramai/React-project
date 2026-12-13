import { Plus } from 'lucide-react'
import { cn } from '../../utils/format'

export function AccordionItem({ title, children, defaultOpen = false, className }) {
  return (
    <details
      open={defaultOpen}
      className={cn('group border-b border-line', className)}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left [&::-webkit-details-marker]:hidden">
        <span className="text-sm font-medium tracking-wide text-ink md:text-[15px]">
          {title}
        </span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-walnut transition-colors duration-300 group-open:border-walnut group-open:bg-walnut group-open:text-cream">
          <Plus
            className="h-4 w-4 transition-transform duration-300 group-open:rotate-45"
            aria-hidden="true"
          />
        </span>
      </summary>
      <div className="pb-6 pr-8 text-sm leading-7 text-muted">{children}</div>
    </details>
  )
}

export function Accordion({ items = [], defaultOpen = 0, className }) {
  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((item, index) => (
        <AccordionItem
          key={item.title}
          title={item.title}
          defaultOpen={index === defaultOpen}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  )
}

export default Accordion
