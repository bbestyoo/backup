'use client'
import React, { useRef } from 'react'
import Image from "next/image";
import Story from './story';
import Flavors from './flavors';
import Testimonials from './testimonials';
import Form from './form';
import Topcurl from '../common/top-curl';
import Tictactoe from './tictactoe';
import BottomCurl from '../common/bottom-curl';

function Hero() {

  const scrollRef = useRef(null)

  function handleScroll(){
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });

  }
 
  return (
    <>
    <div className='homepage '>
      <div className='bg-background h-[110vh] relative px-32 pt-32  py-7'>
        <div className='wrapper flex justify-between w-full '>
          <Topcurl />
      <div className='hero-text space-y-5 mt-20'>
        <div className='space-y-5 '>
        <p className='font-title text-title text-8xl'>Taste</p>
        <p className='font-subtitle text-subtitle text-7xl whitespace-nowrap capitalize'>The himalayan</p>
        </div>
        <div className=''>
        <p className='font-subtitle whitespace-nowrap text-subtitle text-7xl capitalize'>authentic flavor</p>
        </div>
        <div onClick={handleScroll} className='absolute cursor-pointer bottom-[10%] left-1/2 z-20 w-fit '>
  <svg width="40" height="40" viewBox="0 0 60 51" fill="black" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gradient" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#F53692" />
        <stop offset="50%" stopColor="#F43A8A" />
        <stop offset="100%" stopColor="#E4740B" />
      </linearGradient>
    </defs>
    <path 
      d="M58.5788 0.5L30 50L1.42117 0.5H58.5788Z" 
      stroke="white"
      className="animate-svg transition-all duration-500"
    />
  </svg>
</div>

        <div onClick={handleScroll} className='absolute cursor-pointer bottom-[8%] left-1/2 z-10'>
  <svg width="40" height="40" viewBox="0 0 60 51" fill="black" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gradient" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#F53692" />
        <stop offset="50%" stopColor="#F43A8A" />
        <stop offset="100%" stopColor="#E4740B" />
      </linearGradient>
    </defs>
    <path 
      d="M58.5788 0.5L30 50L1.42117 0.5H58.5788Z" 
      stroke="white"
      className="animate-upsvg transition-all duration-500"
    />
  </svg>
</div>

        

      </div>
     <BottomCurl />
      <div className=''>
        <Image height={500} width={500} src={"/homepage/hero.png"} alt='heroImage'/>
      </div>
        </div>
      </div>
    </div>
    <div ref={scrollRef}>

    <Story />
    </div>
    <Flavors />
    <Testimonials />
    <Form />
    <Tictactoe />
    </>
  )
}

export default Hero