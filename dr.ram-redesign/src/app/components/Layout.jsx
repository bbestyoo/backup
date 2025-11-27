import Image from 'next/image'
import React, { useEffect } from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import "aos/dist/aos.css";
import Aos from "aos";

function Layout1() {

  useEffect(() => {    
    Aos.init();
  })

  return (
    <>
    <div className='mb-10 sm:mb-16 px-8 relative'>
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay='300'
        className='flex justify-center mb-10 '>
           <div className="w-5/6 sm:w-4/6 lg:w-3/6 flex items-center relative">
      <div className="hidden md:block md:absolute left-0 z-20 h-full w-[40%] bg-gradient-to-r from-white to-transparent">
      </div>
      <div className="hidden md:block md:absolute right-0 z-20 h-full w-[40%] bg-gradient-to-l from-white to-transparent">
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%] right-0  bg-primary w-4 h-4 rounded-full"></div></div>
      <div className="flex items-center px-4 py-1 border-primary rounded-3xl border-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#007ba7" d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"/></svg>
      <p className="text-xl text-primary whitespace-nowrap">
My vision
      </p>
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%]  bg-primary w-4 h-4 rounded-full"></div></div>

      </div>
        </div>
        <div className='relative grid grid-cols-1 md:grid md:grid-cols-2  gap-1'>
            <div
              data-aos="fade-up"
              data-aos-duration="1000"
              className='sm:col-span-1  flex items-center justify-center'
            >
              {/* <div className='absolute h-full w-full top-0 left-0'>
              </div> */}
                <Image className='rounded-3xl w-full  lg:w-[95%]  bg-gradient-to-tl from-cyan-400 via-cyan-600 to-primary' height={500} width={1000} src={'/assets/images/mentalhealth.png'}  alt='asd'/>
            </div>
            <div className='bg-black px-3 rounded-3xl h-full flex justify-center items-center w-fit md:w-full sm:col-span-1'>
            <div 
              data-aos="fade-up"
              data-aos-duration="1000"
              className='p-3 :p-10 place-content-between items-center h-fit relative md:w-full'
            >
                <p className='text-xl sm:text-main font-bold mb-7 leading-tight bg-gradient-to-r from-cyan-300 to-cyan-600 text-transparent bg-clip-text'>Mental Health For All</p>
                <p className='text-md sm:text-lg my-5 text-white'>Mental health is a fundamental aspect of overall well-being, and it&apos;s essential for everyone to prioritize their mental health. Just as we take care of our physical health through exercise and nutritious eating, nurturing our mental health is equally important.</p>


            </div>
            </div>
           
        </div>

    </div>
    </>
  )
}
export function Layout2() {
  return (
    <>
    <div className=' relative px-8 mb-5 sm:mb-0'>
           <div
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay='300'
        className='flex justify-center mb-10 '>
           <div className="w-5/6 sm:w-4/6 lg:w-3/6 flex items-center relative">
      <div className="hidden md:block md:absolute left-0 z-20 h-full w-[40%] bg-gradient-to-r from-white to-transparent">
      </div>
      <div className="hidden md:block md:absolute right-0 z-20 h-full w-[40%] bg-gradient-to-l from-white to-transparent">
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%] right-0  bg-primary w-4 h-4 rounded-full"></div></div>
      <div className="flex items-center px-4 py-1 border-primary rounded-3xl border-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#007ba7" d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"/></svg>
      <p className="text-xl text-footer whitespace-nowrap">
Psychology
      </p>
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%]  bg-primary w-4 h-4 rounded-full"></div></div>

      </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 pl-0 gap-3'>
           
            <div
            className='bg-black p-3 sm:p-5 lg:px-10 rounded-3xl flex items-center relative'
             data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay='300'
              
            >
              <div className='h-fit '>

                <h1 className='text-2xl md:text-[45px] font-bold mb-7 leading-tight capitalize bg-gradient-to-r from-cyan-300 to-cyan-600 bg-clip-text text-transparent'>Expert Psychological Insights</h1>
                <p className='text-lg mb-10  text-white'>We know awards aren&apos;t the be-all and end-all.</p>
                <p className='text-lg mb-10  text-white'>We&apos;ve won awards across all of our departments, with some key highlights including:</p>
                <ul className='tick text-white'>
                  <li><p>Best Large Social Agency</p></li>
                  <li><p>Best Direct Response Campaign</p></li>
                </ul>
                <div className="hidden  -ml-10 sm:flex  w-[260px] group  transition-all sm:items-center  sm:justify-center ">
            <div className="translate-x-4 group-hover:w-12 flex-shrink-0 group-hover:h-12 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-white rounded-full bg-primary">
              <FaArrowRightLong className='text-white' size={16} />
            </div>
            <button className="w-[150px] text-white group-hover:translate-x-4 transition-all duration-300 py-3 ease-linear rounded-full bg-primary">
               Get In Touch
            </button>
            
            <div className="h-12 flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300  w-12 flex items-center justify-center text-white rounded-full bg-primary">
              <FaArrowRightLong className='text-white' size={16} />

          </div>
            </div>
            </div>
            </div>
            <div className='flex justify-start md:justify-end'>
            <div 
             data-aos="fade-up"
             data-aos-duration="1000" 
             className='flex items-center justify-center  bg-gradient-to-tl from-cyan-400 via-cyan-600 to-primary rounded-3xl w-full md:w-[98%]' 
             >
                <Image className='rounded-3xl sm:size-[500px] w-fit lg:w-full' height={500} width={1000} src={'/assets/images/mentalhealth2.png'}  alt='asd'/>
            </div>
              </div>
          
        </div>

    </div>
    </>
  )
}

export default Layout1