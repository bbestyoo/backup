'use client'
import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';

// function Carousel() {
//   const settings = {
//     dots: false,
//     infinite: true,
//     slidesToShow: 5,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed: 2000,
//     autoplaySpeed: 4000,
//     cssEase: "linear"
//   };

//   return (
//         <div className='bg-red-300 relative h-fit'>

//         <div>
//             <p className='font-medium bg-red-900 w-fit mt-10'>Brands that trust us</p>
//         </div>
//         <div className='absolute top-0 z-10 left-[20%] bg-gradient-to-r w-[200px] from-white '>asd

//         </div>

//         <div className="slider-container ml-48 bg-green-400 -mt-7">

//         
//             [1,2,3,4,5,6,7,8,9,10,11,12,13].map((el, i)=> {
//                 return <Image key={i} className='h-10 w-[10px] px-10 mx-10'
//                 height={100} width={50} src={`/assets/images/pic${el}.webp`} alt="asdasd" />
//             })
//         }
//       </Slider>
//       </div>

//     </div>
//   );
// }

import { useEffect, useRef } from 'react';

// export function ContinuousCarousel ({ items }) {

//   console.log("itemshere", items)
//   const carouselRef = useRef(null);

//   useEffect(() => {
//     const carousel = carouselRef.current;
//     let scrollAmount = 0;
//     const maxScroll = carousel && carousel.scrollWidth - carousel.clientWidth;

//     const scroll = () => {
//       if (scrollAmount >= maxScroll) {
//         scrollAmount = 0;
//       } else {
//         scrollAmount += 1;
//       }
//       carousel.scrollTo({ left: scrollAmount, behavior: 'smooth' });
//     };

//     const interval = setInterval(scroll, 20);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="overflow-hidden whitespace-nowrap" ref={carouselRef}>
//         {[1,2,3,4,5,6,7,8,9,10,11,12,13].map((el, i)=> {
//     return <Image key={i} className='h-10 w-[10px] px-10 mx-10'
//     height={100} width={50} src={`/assets/images/pic${el}.webp`} alt="asdasd" />}
//         )}
//       {/* <div className={"carouselInner"}>
//       {[1,2,3,4,5,6,7,8,9,10,11,12,13].map((el, i)=> {
//     return <Image key={i} className='h-10 w-[10px] px-10 mx-10'
//     height={100} width={50} src={`/assets/images/pic${el}.webp`} alt="asdasd" />}
//         )}
//       </div> */}
//     </div>
//   );
// };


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
    const scrollerInner = scroller.querySelector('.scroller__inner');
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

         <div>
             <p className='font-medium  w-fit mt-10'>Brands that trust us</p>
         </div>
         {/* <div className='absolute top-0 z-10 left-[20%] bg-gradient-to-r w-[200px] from-white '>asd

       </div> */}

<div className="scroller" ref={scrollerRef} data-direction="right" data-speed="slow">
  <div className="scroller__inner">
  <Image className='h-13 w-20' src="/assets/images/pic1.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic2.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic3.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic4.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic5.webp" height={100} width={300}  alt="asdasd" />
    <Image className='h-13 w-20' src="/assets/images/pic6.webp" height={100} width={300}  alt="asdasd" />
  </div>
</div>
<div className="scroller" data-direction="right" data-speed="slow">
  <div className="scroller__inner flex gap-3 ">
   
  </div>
</div>

    </div>
    </>
  )


}





