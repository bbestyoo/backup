'use client'
import Image from 'next/image';
import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { HiArrowNarrowRight } from "react-icons/hi";

function SampleNextArrow(props) {
    const { onClick} = props
    return <div
            className="carousel-arrow absolute  p-5 right-5 top-[27%] cursor-pointer rounded-full bg-black text-center text-white "
            onClick={onClick}
        >
            <HiArrowNarrowRight size={15} className=" text-white " />
        </div>
}


function Podcast() {

    const services = [
        {   
            id:1,
            title: "How to Go Viral on Instagram, TikTok Shop Search & Our Favourite Football Campaigns",
            description: "Listen to Zoe, our CEO, discuss all of the marketing updates of the week, Euros campaigns, Instagram being more intrusive with ads and the most important metrics to track on social",
            min: "36 mins",
            date: "18 Jun"
        },
        {   
            id:2,
            title: "Unskippable ads on Instagram, TikTok DM streaks & Our Favourite Football Campaigns",
            description: "Listen to Zoe, our CEO, discuss all of the marketing updates of the week, Euros campaigns, Instagram being more intrusive with ads and the most important metrics to track on social",
            min: "50 mins",
            date: "16 Jun"
        },
        {
            id:3,
            title: "Instagram revealed how to go viral, TikTok Shop Search & Our Favourite Football Campaigns",
            description: "Listen to Zoe, our CEO, discuss all of the marketing updates of the week, Euros campaigns, Instagram being more intrusive with ads and the most important metrics to track on social",
            min: "90 mins",
            date: "14 Jun"
        },
        {   
            id:4,
            title: "Influencers on the Instagram and TikTok Shop Search & Our Favourite Football Campaigns",
            description: "Listen to Zoe, our CEO, discuss all of the marketing updates of the week, Euros campaigns, Instagram being more intrusive with ads and the most important metrics to track on social",
            min: "30 mins",
            date: "13 Jun"
        },
        {   
            id:1,
            title: "Meta is bringing GDPR Rules & other social media news",
            description: "Listen to Zoe, our CEO, discuss all of the marketing updates of the week, Euros campaigns, Instagram being more intrusive with ads and the most important metrics to track on social",
            min: "36 mins",
            date: "18 Jun"
        },
        {   
            id:2,
            title: "how to make $1M on Tiktok Shop in 24 hours, meta news update",
            description: "Listen to Zoe, our CEO, discuss all of the marketing updates of the week, Euros campaigns, Instagram being more intrusive with ads and the most important metrics to track on social",
            min: "50 mins",
            date: "16 Jun"
        },
        {
            id:3,
            title: "Tiktok new secret platform, Youtube beating Netflix and more",
            description: "Listen to Zoe, our CEO, discuss all of the marketing updates of the week, Euros campaigns, Instagram being more intrusive with ads and the most important metrics to track on social",
            min: "90 mins",
            date: "14 Jun"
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
        data-aos-delay='300'
         className='relative group  ' key={i}>
            <div className=' flex items-center gap-4 mb-4 group-hover:-translate-y-1  transition-all ease-linear duration-200'>

            <div className='relative'>
                <Image  className=' rounded-3xl h-[200px] w-[100%] group-hover:scale-[1.01] transition-all ease-in-out duration-200 ' height={400} width={400} src={`/assets/images/podcast${el.id}.webp`} alt="asd" />
                <div className='absolute bottom-3 right-3'>
                <svg viewBox="0 0 118 118" className="fill-current transition text-black w-20 h-20">
<circle cx="58.94" cy="58.941" r="55.667" fill="#65E2CA"></circle><path fill="#000" d="M86.114 58.4a356.109 356.109 0 0 0-36.135-29.47c-2.44-1.704-4.715.54-4.732 2.913-.109.335-.175.681-.196 1.032-.54 17.83-1.048 35.66-1.08 53.49a3.128 3.128 0 0 0 3.749 3.126 2.669 2.669 0 0 0 1.719-.294 420.496 420.496 0 0 0 36.134-25.623c.249-.217.454-.478.606-.77a2.965 2.965 0 0 0-.066-4.404Zm-7.139 2.341c-10.446 7.613-18.092 13.098-28.423 20.63.098-14.408.475-28.816.9-43.224A343.13 343.13 0 0 1 78.976 60.74Z"></path><path fill="#fff" d="M78.975 60.741c-10.446 7.613-18.092 13.098-28.423 20.63.098-14.408.475-28.816.9-43.224A343.13 343.13 0 0 1 78.976 60.74Z"></path><path fill="#000" d="M100.881 17.027A59.492 59.492 0 0 0 83.428 5.91C75.373 2.455 55.726-.59 55.251.098 25.305 2.095 1.696 23.838.059 55.994c-1.638 35.266 31.255 62.363 63.853 61.888 33.433-.507 54.668-30.125 54.03-62.772a53.491 53.491 0 0 0-17.061-38.083Zm-36.97 94.077c-30.125 1.867-57.418-24.559-57.205-55.11.213-29.7 25.083-48.856 52.032-49.282a125.74 125.74 0 0 1 20.908 4.912 57.567 57.567 0 0 1 16.585 10.233c9.66 8.416 14.392 20.531 15.112 33.302a61.241 61.241 0 0 1-10.216 36.527c-8.4 12.82-22.693 18.518-37.215 19.418Z"></path>
</svg>
                </div>
            </div>
            </div>
            <div className='p-1 w-[90%]'>
                <div className='flex justify-between mb-2'>
                    <p className='text-[10px] font-bold'>{el.min}</p>
                    <p className=' bg-green-100 text-[10px] rounded-3xl py-1 px-2'>{el.date}</p>
                </div>
                <p className='mb-2 text-[22px] font-bold'>{el.title}</p>
                <p className='text-sm line-clamp-2'>{el.description}</p>
                
            </div>
        </div>
    })
  return (
    <>
   <div className='bg-white pt-24 pl-20 mb-16'>
        <div className='mb-16 flex justify-between items-end mr-20'>
            <div 
             data-aos="fade-up"
             data-aos-duration="1000"
            className=''>

            <p className='font-bold text-xl leading-[1.1] -space-y-36'>Blogs</p>
            <p className='font-bold  leading-[1.1] -space-y-36 text-primary'>My Latest Blogs </p>
            </div>
            <div>
            <div
              data-aos="fade-up"
              data-aos-duration="1000"
             className="flex  w-fit group  transition-all items-center  justify-end">
            <div className="group-hover:w-10 group-hover:translate-x-4  flex-shrink-0 group-hover:h-10 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />
            </div>
            <button className="w-[180px] font-medium group-hover:w-[180px] flex-1 text-white group-hover:translate-x-4 transition-all duration-300 py-3 ease-linear rounded-full bg-black">
                View All Blogs
            </button>
            
            <div className="h-10  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 w-10 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />

          </div>
            </div>
            </div>
        </div>
        <div>
        <Slider
       
         className='w-full slider ' {...settings}>
            {carouselServices }
            </Slider >
        </div>


    </div>
    </>
  )
}

export default Podcast