'use client'
import React, { useState } from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';
import { HiArrowNarrowRight } from "react-icons/hi";

function SampleNextArrow(props) {
    const { onClick} = props
    return <div
            className="carousel-arrow absolute  p-5 -right-7 top-[37%] cursor-pointer rounded-full bg-black text-center text-white "
            onClick={onClick}
        >
            <HiArrowNarrowRight size={15} className=" text-white " />
        </div>
}



export default function Services() {

    const services = [
        {   
            title: "Social",
            description: "We grow cult-like social communities with platform-specific social strategies",
            list: {
                l1: "Social Strategy",
                l2: "Channel and community marketing",
                l3: "Social-first content creation",
                l4: "Social listening and insights"
            },
        },
        {
            title: "Paid",
            description: "We deliver cult-like social communities with platform-specific social strategies",
            list: {
                l1: "Social Strategy",
                l2: "Channel and community marketing",
                l3: "Social-first content creation",
                l4: "Social listening and insights"
            },
            
        },
        {
            title: "Creative",
            description: "We produce cult-like social communities with platform-specific social strategies",
            list: {
                l1: "Social Strategy",
                l2: "Channel and community marketing",
                l3: "Social-first content creation",
                l4: "Social listening and insights"
            },
            
        },
        {
            title: "Influencer",
            description: "We deliver cult-like social communities with platform-specific social strategies",
            list: {
                l1: "Social Strategy",
                l2: "Channel and community marketing",
                l3: "Social-first content creation",
                l4: "Social listening and insights"
            },
        },
    ]

    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: false,
        autoplaySpeed: 1000,
        cssEase: "linear",
        nextArrow: <SampleNextArrow />,
      };


    const carouselServices = services.map((el, i) => {
        return <div
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay='200'
        className='relative  bg-white rounded-2xl p-6 group mr-10  overflow-hidden' key={i}>
            <div className='absolute w-full h-3 bg-black -top-1 left-0'></div>
            <div className='flex items-center gap-4 mb-4 group-hover:translate-x-2 transition-all ease-linear duration-200'>

            <div className='p-3 border bg-black  rounded-xl'>
                <Image  className='size-11' height={70} width={100} src={`/assets/images/${el.title}.svg`} alt="asd" />
            </div>
            <p className='text-xl font-semibold'>{el.title}</p>
            </div>
            <div className='mb-8'>
                <p className='mb-6'>{el.description}</p>
                <ul className='tick'>
                    {Object.values(el.list).map((li, index) => {
                        return <li key={index}>{li}</li>;
                    })}
                </ul>
            </div>
            
            <div>
                <button className='w-full text-center border border-black py-2 group-hover:bg-black bg-white text-black group-hover:text-white rounded-3xl'>{`Learn More About ${el.title} `}</button>
            </div>



        </div>
    })

  return (
    <>
    <div className='bg-gray-100 pt-24 px-20 dotsparent'>
        <div className='mb-10 flex justify-between items-end'>
            <p  data-aos="fade-up"
              data-aos-duration="1000"
             className='font-bold text-[45px] leading-[1.1] -space-y-36'>Our full-service <br />offering...</p>
            <div className="ml-20 flex  w-[260px] group  transition-all items-center  justify-center ">
            <div className="translate-x-4 group-hover:w-12 flex-shrink-0 group-hover:h-12 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />
            </div>
            <button className="w-[150px] text-white group-hover:translate-x-4 transition-all duration-300 py-3 ease-linear rounded-full bg-black">
               View our services
            </button>
            
            <div className="h-12  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300  w-12 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />

          </div>
            </div>
        </div>
        <Slider
         data-aos="fade-up"
              data-aos-duration="1000"
         className='slider updots'   {...settings}>
            {carouselServices }
            </Slider >

    </div>
    </>
  )
}


export function CaseContents({items}) {

    const [hover, setHover] = useState(false)

    console.log("asd",items)
    return (
        <>
        <div 
        onMouseEnter={()=> setHover(true)}
        onMouseLeave={()=> setHover(false)} 
        className='rounded-xl relative hover:scale-[1.01]'
         style={{
    backgroundImage: `url('assets/images/case${items.id}.webp')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '420px',
            
  }} >
          <div className="absolute top-10 inset-0 bg-gradient-to-b from-transparent to-black opacity-75 rounded-xl"></div>
          {
            hover &&
            <div className={`absolute bottom-5 right-5 z-50 flex transition-all duration-300 ease-in ${hover ? "opacity-100 delay-150" : "opacity-0"}`}>
          <button className="w-[205px] group-hover:w-[205px] flex-1 group-hover:translate-x-4 transition-all duration-300 p-3 ease-linear rounded-full font-medium bg-primary text-black">
              View Case Study
            </button>
            
            <div className=" h-12  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 p-3 w-12 flex items-center justify-center text-black rounded-full bg-primary">
              <FaArrowRightLong className='text-black' size={16} />
            </div>

          </div>
}

        <div className='absolute bottom-6 left-5 w-[70%]'>
            <div>
                <div>
                    <ul className='flex gap-1 mb-2'>
                    {items?.link && Object.values(items?.link).map((li, index) => (
              <li className='bg-white text-black rounded-3xl px-2 py-2 text-[10px] font-semibold' key={index}>{li}</li>
            ))}
                    </ul>
                </div>
                <p className='text-[35px] font-bold text-white mb-1'>{items?.title}</p>
                <p className='text-md text-white'>{items?.description}</p>
            </div>

        </div>


        </div>
        </>
    )

}


export function Casestudies() {

    const data = [
        {   
            id: 1,
            title: "Passenger",
            description: "Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
            link: {
                link1: "Paid Media",
                link2: "Creative",
            }
        },
        {   
            id:2,
            title: "Bio Oil",
            description: "Reached 9.4M users and 1.4M views in a video first Brand Posting Campaign",
            link: {
                link1: "Influencer marketing",
            }
        },
        {   
            id:3,
            title: "Godiva",
            description: "Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
            link: {
                link1: "Organic",
                link2: "Creative",
            }
        },
    ]
    return (
        <>
        <div className='bg-gray-100 px-20 pb-24'>
            <p
             data-aos="fade-up"
              data-aos-duration="1000"
             className='text-center font-bold leading-[1.1] text-[45px] mb-10'>Our recent <br/>Case Studies</p>
            <div className='grid grid-cols-6 grid-rows-2 gap-5 mb-12'>
                <div  data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay='100'
                className='grid-rows-1 col-span-2'>
                    <CaseContents items={data[0]} />
                </div>
                <div
                 data-aos="fade-up"
                 data-aos-duration="1000"
                 data-aos-delay='250'
                 className='grid-rows-1 col-span-4 '>
                <CaseContents items={data[1]} />
                </div>
                <div 
                 data-aos="fade-up"
                 data-aos-duration="1000"
                 data-aos-delay='400'
                className='grid-rows-2 col-span-3'>
                <CaseContents items={data[2]} />
                </div>

            </div>
            <div className='mx-auto w-fit '>
            <div className="flex  w-fit group  transition-all items-center  justify-end">
            <div className="translate-x-4 group-hover:w-10 flex-shrink-0 group-hover:h-10 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />
            </div>
            <button className="w-[205px] group-hover:w-[205px] flex-1 group-hover:translate-x-4 transition-all duration-300 py-2 ease-linear rounded-full bg-black text-white">
              View All Case Studies
            </button>
            
            <div className=" h-10  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 w-10 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />
            </div>

            </div>
            </div>

        </div>
        </>
    )
}