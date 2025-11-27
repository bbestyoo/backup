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
    <div className='h-full p-8 md:pt-16 md:mb-10'>
      <div className='flex flex-col gap-3 items-center justify-center'>
      <div className="w-5/6 sm:w-4/6 lg:w-3/6 flex items-center relative">
      <div className=" hidden md:block md:absolute left-0 z-20 h-full w-[40%] bg-gradient-to-r from-white to-transparent">
      </div>
      <div className=" hidden md:block md:absolute right-0 z-20 h-full w-[40%] bg-gradient-to-l from-white to-transparent">
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%] right-0  bg-primary w-4 h-4 rounded-full"></div></div>
      <div className="flex items-center px-4 py-1 border-primary rounded-3xl border-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#007ba7" d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"/></svg>
      <p className="text-xl text-footer whitespace-nowrap">
Frequently Asked Qns
      </p>
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%]  bg-primary w-4 h-4 rounded-full"></div></div>

      </div>
      <h1 className='text-2xl md:text-4xl text-center font-bold  mb-10 capitalize'>what people generally ask with me</h1>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 ' >
      <div className='flex justify-between items-center gap-1  ld:w-full '>
        <Image className='lg:w-[60%] ' height={300} width={100} src="/pictures/faq.png" alt="asd" />
        <Image className='lg:w-[50%] bg-transparent' height={200} width={100} src="/pictures/faq2.png" alt="asd" />
      </div>
      <div className='md:mt-10'>
      <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-md sm:text-xl">What exactly is psychiatry</AccordionTrigger>
        <AccordionContent>
        A psychiatrist is a medical doctor (M.D. or D.O.) who specializes in the diagnosis, treatment, and prevention of mental health disorders. Psychiatrists are trained in both the biological and psychological aspects of mental illness and are qualified to assess, diagnose, and treat a wide range of mental health conditions.        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className="text-md md:text-xl">How long should i keep taking my meditations</AccordionTrigger>
        <AccordionContent>
        The length of time you need to take medication can differ from person to person, depending on your situation. It's important to follow your doctor’s advice and have regular check-ins to see how you're doing. If you're worried about how long you'll need to stay on it, have a chat with your psychiatrist.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger className="text-md md:text-xl">Is mental illness just about being mad?</AccordionTrigger>
        <AccordionContent>
        No, mental illness isn't just about being "mad." It includes a wide range of conditions that affect how we think, feel, and behave, like depression, anxiety, and bipolar disorder. These issues can affect anyone and are often linked to various factors, such as genetics and life experiences. Understanding this can help reduce stigma and encourage more compassion.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-4">
        <AccordionTrigger className="text-md md:text-xl">Can taking medications lead to addictions?</AccordionTrigger>
        <AccordionContent>
        Not all medications for mental health are addictive. For example, antidepressants are meant to help manage symptoms without causing addiction. However, some medications, like certain anti-anxiety drugs, can be addictive. If you have concerns about addiction, it’s best to discuss them with your psychiatrist.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-5">
        <AccordionTrigger className="text-md md:text-xl">Do psychiatrist treat depression?</AccordionTrigger>
        <AccordionContent>
        Absolutely! Psychiatrists are experts in diagnosing and treating depression. They offer a range of treatments, including therapy and medication, to help you feel better. If you're struggling with symptoms of depression, talking to a psychiatrist can be a really important step in getting the support you need.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
      </div>
      </div>

    </div>
  )
}

export default SectionsFaq