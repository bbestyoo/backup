import React from 'react'
import Image from 'next/image'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

function SectionsFaq() {
  return (
    <div className='h-screen p-8 '>
      <h1 className=' uppercase font-bold text-xl mb-2'>Frequently asked questions</h1>
      <h1 className=' text-5xl mb-10'>what people generally ask with me</h1>
      <div className='grid grid-cols-2 ' >

      <div className=''>
        <Image height={800} width={800} src="/assets/images/faq.png" alt="asd" />
      </div>
      <div>
      <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-xl">Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className="text-xl">Is it styled?</AccordionTrigger>
        <AccordionContent>
          Yes. It comes with default styles that matches the other
          components&apos; aesthetic.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger className="text-xl">Is it animated?</AccordionTrigger>
        <AccordionContent>
          Yes. It&apos;s animated by default, but you can disable it if you
          prefer.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
      </div>
      </div>

    </div>
  )
}

export default SectionsFaq