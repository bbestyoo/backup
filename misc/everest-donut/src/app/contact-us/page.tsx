import React from 'react'
import Image from "next/image";
import Topcurl from '../common/top-curl';
import BottomCurl from '../common/bottom-curl';


function Contactus() {
  return (
    <div>
        <div className='contact-us'>
            <div className='w-[100%] h-full relative'>
                <Topcurl />
            <video 
        className="w-[100vw]"
        autoPlay 
        loop 
        muted
        >
        <source src="/contactus/contact.mov" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
            <BottomCurl />
            </div>
        </div>
        <div className='px-32 my-20'>
        <div className='grid grid-cols-2 gap-1 items-center'>
        <div className='col-span-1'>
            <p className='text-title font-title text-4xl mb-5'>have question or <br />want to know <br />more</p>
            <p className='text-md text-gray-600'>Feel free to reach out- we would love to <br /> hear from you!</p>
        </div>
        <div className='col-span-1'>
            <div className='flex  gap-5 mb-5 w-full'>
                <input className='p-3 w-1/2 text-sm border border-gray-400 rounded-xl' type="text" name="first name" placeholder='First Name*' id="" />
                <input className='p-3 w-1/2 text-sm border border-gray-400 rounded-xl' type="text" name="last name" placeholder='Last Name*' id="" />
            </div>
            <div className='flex  gap-5 mb-5 w-full'>
                <input className='p-3 w-1/2 text-sm border border-gray-400 rounded-xl' type="text" name="first name" placeholder='Email address*' id="" />
                <input className='p-3 w-1/2 text-sm border border-gray-400 rounded-xl' type="text" name="last name" placeholder='Phone Number*' id="" />
            </div>
            <div className='mb-5 w-full'>
                <textarea className='p-3 text-sm h-20 text-start border border-gray-400 rounded-2xl w-full' name="message" placeholder='Message*' id="" ></textarea>
            </div>
            <div className='flex justify-center'>
                <input className='rounded-3xl text-white bg-orange-400 px-4 py-2' type="submit" value={"Submit"}/>
            </div>

        </div>
        </div>

        </div>
    </div>
  )
}

export default Contactus