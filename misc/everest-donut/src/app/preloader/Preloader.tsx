'use client'
import React, { useState } from 'react'
import Image from 'next/image'

function Preloader({children}) {

  const [show, isSHow] = useState(false)
  return (
    <div>
      {
        !show ? (
        <div className='wrapper h-screen bg-[url("/preloader/bg.png")] flex flex-col items-start justify-center px-32 gap-10 bg-contain'>
        <h1 className='text-title font-subtitle text-6xl mt-10'>Would you like to taste Yak Donuts?</h1>
        <div className=' flex items-center justify-start gap-10'>
          <div onClick={()=>isSHow(true)} className='relative group hover:-rotate-3 cursor-pointer transition-all duration-100 ease-in'>
          <button className=' border-title border bg-title group-hover:bg-white group-hover:text-title text-white font-title text-xl px-12 py-4 rounded-[50px] uppercase relative z-20'>yes!</button>
          <button className={`hidden group-hover:block absolute z-10 -left-2 bg-white top-1 border-title border text-title font-title text-xl px-12 py-4 rounded-[50px] uppercase hover:bg-white`}>yes!</button>
          <Image className={`hidden group-hover:block absolute z-30 -top-2 -left-2 h-[80px] w-[130px]`} height={100} width={100} src="/preloader/stars.png" alt="asdasd" />
          </div>
          <button className='border-title border text-title font-title text-xl px-12 py-4 rounded-[50px] uppercase cursor-not-allowed '>no!</button>
        </div>

        </div>
        ) : <div>{children}</div>
      }

    </div>
  )
}

export default Preloader