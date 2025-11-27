'use client'
import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';
import { useEffect, useRef } from 'react';


export default function Carousel(){
  const scrollerRef = useRef(null);

  useEffect(() => {
    const scroller = scrollerRef.current;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      addAnimation(scroller);
    }
  }, []);

  const addAnimation = (scroller) => {
    if (!scroller) return;

    // add data-animated="true" to the `.scroller`
    scroller.setAttribute('data-animated', true);

    // Make an array from the elements within `.scroller-inner`
    const scrollerInner = scroller.querySelector('.scrollor__inner');
    const scrollerContent = Array.from(scrollerInner.children);

    // For each item in the array, clone it
    // add aria-hidden to it
    // add it into the `.scroller-inner`
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute('aria-hidden', true);
      scrollerInner.appendChild(duplicatedItem);
    });
  };

//   const items = [1,2,3,4,5,6,7,8,9,10,11,12,13].map((el, i)=> {
//     return <Image key={i} className='h-10 w-[10px] px-10 mx-10'
//     height={100} width={50} src={`/assets/images/pic${el}.webp`} alt="asdasd" />
// })
  // const items = [1,2,3,4,5,6,7,8,9,10,11,12,13]

  return (
    <>
        <div className=' relative h-fit flex items-center gap-14'>

        
         {/* <div className='absolute top-0 z-10 left-[20%] bg-gradient-to-r w-[200px] from-white '>asd

       </div> */}

<div className="scrollor" ref={scrollerRef} data-direction="right" data-speed="slow">
  <div className="scrollor__inner">
  <Image className='h-13 w-20' src="/assets/images/pic1.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic2.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic3.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic4.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic5.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic6.webp" height={100} width={300}  alt="asdasd" />
  </div>
</div>
<div className="scrollor" data-direction="right" data-speed="slow">
  <div className="scrollor__inner flex gap-3 ">
   
  </div>
</div>

    </div>
    </>
  )


}







     