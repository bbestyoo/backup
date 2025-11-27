'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { FaArrowRightLong } from "react-icons/fa6";
import Image from 'next/image';
import { useRouter } from 'next/navigation';

function Navbar() {

        const [hovered, setHovered] = useState(null);
        const router = useRouter()
    const links = [
        {
            title: 'home',
            link: '/'
        },
        {
            title: 'about me',
            link: '/about-me'
        },
        {
            title: 'psychiatry',
            link: '/psychiatry'
        },
        {
            title: 'blogs',
            link: '/blogs'
        },

    ]

  return (
    <>
    <div className='pl-9 pr-3 h-[100px] flex justify-between items-center overflow-hidden'>
        <div className='bg-black p-3'>
           <Image className='' height={100} width={100} src="/assets/images/logo.png" alt="logo" />
        </div>
        <div className='flex gap-7 text-md items-center'> 
        {
          links.map((el,i)=>{
            return (
              <p onClick={()=>router.push(`${el.link}`)} className='capitalize' key={i}>{el.title}</p>
            )
          })
        }
     
       <div className="flex  w-[260px] group  transition-all items-center  justify-center ">
            <div className="translate-x-4 group-hover:w-12 flex-shrink-0 group-hover:h-12 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-black rounded-full bg-primary">
              <FaArrowRightLong className='text-white' size={16} />
            </div>
            <button className="w-[150px] text-white group-hover:translate-x-4 transition-all duration-300 py-3 ease-linear rounded-full bg-primary">
               Appointment
            </button>
            
            <div className="h-12  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300  w-12 flex items-center justify-center text-white rounded-full bg-primary">
              <FaArrowRightLong className='text-white' size={16} />

          </div>
            </div>
    </div> 
    </div>
    </>
  )
}

export default Navbar