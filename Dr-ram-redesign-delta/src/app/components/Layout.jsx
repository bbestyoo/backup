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
    <div className='mx-6 relative'>
        <p 
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay='300'
        className='text-5xl font-bold text-center mb-12 uppercase '>My vision</p>
        <div className='grid grid-cols-2 items-center gap-x-10'>
            <div
              data-aos="fade-up"
              data-aos-duration="1000"
            >
                <Image className='rounded-3xl size-[500px]' height={500} width={1000} src={'/assets/images/layout1.webp'}  alt='asd'/>
            </div>
            <div 
              data-aos="fade-up"
              data-aos-duration="1000"
              className='place-content-between items-center h-fit relative'
            >
                <p className='text-[45px] font-bold mb-7 leading-tight'>Mental Health For All</p>
                <p className='my-5'>Mental health is a fundamental aspect of overall well-being, and it&apos;s essential for everyone to prioritize their mental health. Just as we take care of our physical health through exercise and nutritious eating, nurturing our mental health is equally important.</p>
                <button>asdasdasdasdas</button>

                <div className='absolute -top-12 -left-10 '>
            <svg viewBox="0 0 35 33" className="fill-current transition text-black w-4 h-4 | md:w-6 md:h-6">
<path d="M.107 19.722a5.088 5.088 0 0 1 1.617-.084c2.663.763 5.34 1.396 7.927 2.372 3.876 1.473 7.713 3.052 11.444 4.837a19.71 19.71 0 0 1 4.204 3.052 1.732 1.732 0 0 1 .374 1.633 1.8 1.8 0 0 1-1.564.64 15.77 15.77 0 0 1-3.754-1.22 691.449 691.449 0 0 1-14.686-7.301c-1.93-1-3.785-2.136-5.669-3.212l.107-.717ZM16.708 0c.539.134 1.053.35 1.526.64 2.052 1.84 4.173 3.632 6.05 5.647 2.823 3.051 5.547 6.172 8.133 9.414a20.022 20.022 0 0 1 2.41 4.623 1.755 1.755 0 0 1-.396 1.633 1.8 1.8 0 0 1-1.686-.114 16.124 16.124 0 0 1-2.853-2.77 725.989 725.989 0 0 1-9.919-13.107c-1.289-1.732-2.449-3.578-3.662-5.34L16.708 0Z"></path>
</svg>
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
    <div className='mx-6 relative px-5'>
        <p 
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay='300'
        className='text-3xl uppercase font-bold text-center mb-12'>psychology</p>
        <div className='grid grid-cols-2 gap-x-10'>
           
            <div
             data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay='300'
            >
                <p className='text-[45px] font-bold mb-7 leading-tight capitalize'>The different approach</p>
                <p className='text-md mb-10 font-light'>We know awards aren&apos;t the be-all and end-all.</p>
                <p className='text-md mb-10 font-light'>But we&apos;re proud of what we&apos;ve achieved and the quality of work our team produces for our clients.</p>
                <p className='text-md mb-10 font-light'>We&apos;ve won awards across all of our departments, with some key highlights including:</p>
                <ul className='tick'>
                  <li><p>Best Large Social Agency</p></li>
                  <li><p>Best Direct Response Campaign</p></li>
                </ul>
                <div className="-ml-10 flex  w-[260px] group  transition-all items-center  justify-center ">
            <div className="translate-x-4 group-hover:w-12 flex-shrink-0 group-hover:h-12 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />
            </div>
            <button className="w-[150px] text-white group-hover:translate-x-4 transition-all duration-300 py-3 ease-linear rounded-full bg-black">
               Get In Touch
            </button>
            
            <div className="h-12 flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300  w-12 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />

          </div>
            </div>

            </div>
            <div 
             data-aos="fade-up"
              data-aos-duration="1000"  
            >
                <Image className='rounded-3xl size-[500px]' height={500} width={1000} src={'/assets/images/layout2.svg'}  alt='asd'/>
            </div>
            <div className='absolute top-[21%] -left-[1%] '>
            <svg viewBox="0 0 35 33" className="fill-current transition text-black w-4 h-4 | md:w-6 md:h-6">
<path d="M.107 19.722a5.088 5.088 0 0 1 1.617-.084c2.663.763 5.34 1.396 7.927 2.372 3.876 1.473 7.713 3.052 11.444 4.837a19.71 19.71 0 0 1 4.204 3.052 1.732 1.732 0 0 1 .374 1.633 1.8 1.8 0 0 1-1.564.64 15.77 15.77 0 0 1-3.754-1.22 691.449 691.449 0 0 1-14.686-7.301c-1.93-1-3.785-2.136-5.669-3.212l.107-.717ZM16.708 0c.539.134 1.053.35 1.526.64 2.052 1.84 4.173 3.632 6.05 5.647 2.823 3.051 5.547 6.172 8.133 9.414a20.022 20.022 0 0 1 2.41 4.623 1.755 1.755 0 0 1-.396 1.633 1.8 1.8 0 0 1-1.686-.114 16.124 16.124 0 0 1-2.853-2.77 725.989 725.989 0 0 1-9.919-13.107c-1.289-1.732-2.449-3.578-3.662-5.34L16.708 0Z"></path>
</svg>
            </div>
        </div>

    </div>
    </>
  )
}

export default Layout1