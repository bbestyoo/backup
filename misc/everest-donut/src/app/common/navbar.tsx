'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

function Navbar() {

  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(100);
  console.log(lastScrollY)
  const handleScroll = () => {
    // If the current scroll is greater than the last scroll position, scroll down
    if (window.scrollY > 200 && window.scrollY > lastScrollY) {
      setShow(false); // Hide navbar
    } else {
      setShow(true); // Show navbar
    }
    setLastScrollY(window.scrollY); // Update last scroll position
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div className='navbar '> 
        <div className={`${show ? 'translate-y-0' : '-translate-y-full'} transition-all duration-300 ease-linear delay-50 wrapper fixed top-0 left-0 w-full z-40`}>
            <div className='p-3 bg-white'>
                    <ul className='flex justify-center gap-20 font-subtitle items-center capitalize font-bold '>
                        <li className='cursor-pointer'><Link href="/menu">Menu</Link></li>
                        <li className='cursor-pointer'><Link href="/about-us">about us</Link></li>
                        <li className='cursor-pointer'><Link href="/"><Image height={100} width={100} src="/navimage.png" alt='asdasd' /></Link></li>
                        <li className='cursor-pointer'><Link href="/our-ventures">our ventures</Link></li>
                        <li className='cursor-pointer'><Link href="/contact-us">contact us</Link></li>
                    </ul>
            </div>
        </div>

    </div>
  )
}

export default Navbar