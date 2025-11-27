import Image from 'next/image'
import React from 'react'
import { LiaFacebookSquare } from "react-icons/lia";
import { RiLinkedinLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";

// import insta from '/assets/images/insta.svg'

function Links() {

    const links = [
        {
            icon: <LiaFacebookSquare size={25} />
        },
        {
            icon: <RiLinkedinLine size={25} />
        },
        {
            icon: <FaInstagram size={25} />
        },
        {
            icon: <FiYoutube size={25} />
        },
        {
            icon: <FaTwitter size={25} />
        },
       
       

        
    ]


  return (
    <>
        <div className='flex flex-col gap-3 '>
           {links.map((el, i) => {
            return <div key={i} className='hover:cursor-pointer hover:-translate-y-1 hover:scale-105 bg-white text-black w-fit p-2 rounded-full '>
                {el.icon}
            </div>
           })}
        </div>


    </>
  )
}

export default Links