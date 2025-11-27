'use client'
import React from 'react'
import Image from 'next/image'
import { FaStethoscope } from "react-icons/fa";
import Marquee from "react-fast-marquee";
import  NumbersCount  from './numberscount';
import  Aboutmesection  from './aboutme';


function page() {
    

  return (
    <div  className='h-full mb-5 md:mb-20 '>
        <div className='px-8 py-3 grid grid-cols-1  sm:grid sm:grid-cols-2 gap-7 items-start md:items-center relative '>
            <div className=' bg-gradient-to-tl from-cyan-400 via-cyan-600 to-primary  rounded-xl h-[40vh] w-1/2  f sm:h-fit md:h-full md:w-full md:flex md:items-center md:justify-center'>
            <Image
            height={100}
            width={200}
  src="/assets/images/aboutme.png" 
  alt="Masked Image" 
  className="w-[79%] object-contain object-top h-full md:h-[80vh] relative z-20" 
/>
            </div>
            <div className=' mt-3 sm:mt-0 rounded-2xl bg-black h-full md:h-full md:flex md:items-center p-5 md:p-10'>
                <div>
                <div className='hidden md:block mb-7 z-30'>
                    <h1 className='text-xl md:text-8xl bg-gradient-to-r from-cyan-400 to-cyan-600 text-transparent bg-clip-text  font-semibold capitalize '>about me</h1>
                </div>

                <p className='block md:hidden text-heading'>About me</p>
                <p className='text-white  text-sm md:text-xl'>who am i?</p>
                <p className='text-white text-sm md:text-xl'>I am a dedicated and compassionate psychiatrist with three years of experience in the field of mental health. With a deep understanding of human behavior and emotions, I am committed to helping individuals navigate life&apos;s challenges and achieve greater emotional well-being</p>

                </div>
            </div>
        </div>
        <div className='p-5 md:p-10 flex gap-5 items-center md:mt-5 mt-5'>
          <p className='whitespace-nowrap sm:text-xl md:text-xl text-footer font-bold'>Enrolled In</p>
    <Marquee >
    <Image className=' sm:mx-12' height={100} width={100} src="/assets/images/enrollimg.png" alt='' />
    <Image className='h-14 w-14 sm:h-24 sm:w-24 mx-6 sm:mx-12' height={100} width={100} src="/assets/images/enrollimg2.png" alt='' />
    <Image className='h-14 w-14 sm:h-24 sm:w-24 mx-6 sm:mx-12' height={100} width={100} src="/assets/images/enrollimg3.png" alt='' />
    <Image className='h-14 w-14 sm:h-24 sm:w-24 mx-6 sm:mx-12' height={100} width={100} src="/assets/images/enrollimg1.png" alt='' />
    <Image className='h-14 w-14 sm:h-24 sm:w-24 mx-6 sm:mx-12' height={100} width={100} src="/assets/images/enrollimg4.png" alt='' />
    <Image className='h-14 w-14 sm:h-24 sm:w-24 mx-6 sm:mx-12' height={100} width={100} src="/assets/images/enrollimg1.png" alt='' />
  </Marquee>
    </div>
        <Aboutmesection />
        <NumbersCount />

    </div>
  )
}

export default page







