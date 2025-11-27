import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaQuoteLeft } from "react-icons/fa";
import { HiArrowNarrowRight } from "react-icons/hi";
import { HiArrowNarrowLeft } from "react-icons/hi";



function Testimonials() {

  function SampleNextArrow(props) {
    const { onClick} = props
    return <div
            className="hover:bg-sky-200 carousel-arrow absolute p-3 md:p-5 right-0 sm:right-[20%] top-[27%] cursor-pointer rounded-full bg-sky-100 text-center text-black "
            onClick={onClick}
        >
            <HiArrowNarrowRight  className=" text-black text-sm md:text-xl" />
        </div>
}
  function SamplePrevArrow(props) {
    const { onClick} = props
    return <div
            className="hover:bg-sky-200 carousel-arrow absolute z-10 p-3 md:p-5  left-0 sm:left-[20%] top-[27%] cursor-pointer rounded-full bg-sky-100 text-center text-black "
            onClick={onClick}
        >
            <HiArrowNarrowLeft  className=" text-black text-sm md:text-xl" />
        </div>
}

 
  let settings = {
    dots: true,
    isFinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  }; 
  

  const test = [
    {
      "name": "Anjali Shrestha",
      "stars": 4,
      "description": "Dr.Ram was extremely professional and kind. They took the time to listen to my concerns and provided clear guidance on my treatment. I felt very comfortable and well cared for. Highly recommend!"
    },
    {
      "name": "Jitendra Bhattarai",
      "stars": 5,
      "description": "I had an amazing experience with Dr.Ram. Their attention to detail and genuine care made a huge difference in my recovery. I truly appreciate their patience and expertise."
    },
    {
      "name": "Ramesh Karki",
      "stars": 4,
      "description": "A very knowledgeable and caring doctor! Dr.Ram explained everything clearly and ensured I understood my treatment plan. The entire process was smooth and reassuring."
    },
    {
      "name": "Sujan Bhandari",
      "stars": 5,
      "description": "Dr.Ram is truly exceptional. Their professionalism and dedication to patient care are unmatched. I’m very satisfied with my treatment and would highly recommend them!"
    }
  ]
  

  return (
    <div className='wrapper md:h-screen h-full p-8 mb-14 sm:mb-0'>
        <div>
        <div className='flex flex-col gap-3 items-center justify-center '>
      <div className="w-5/6 sm:w-4/6 lg:w-3/6 flex items-center relative">
      <div className="hidden md:block md:absolute left-0 z-0 h-full w-[40%] bg-gradient-to-r from-white to-transparent">
      </div>
      <div className="hidden md:block md:absolute right-0 z-0 h-full w-[40%] bg-gradient-to-l from-white to-transparent">
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%] right-0  bg-primary w-4 h-4 rounded-full"></div></div>
      <div className="flex items-center px-4 py-1 border-primary rounded-3xl border-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#007ba7" d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"/></svg>
      <p className="text-xl text-footer whitespace-nowrap">
Testimonials
      </p>
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%]  bg-primary w-4 h-4 rounded-full"></div></div>

      </div>
      <h1 className=' text-xl sm:text-2xl md:text-4xl text-center font-bold  mb-10 capitalize '>what my clients think of me</h1>
      </div>
        </div>
        <div className="slider-container ">
      <Slider className="testimonials slider" {...settings}>
       {
        test.map((el,i)=>{
          return (
            <>
           
                <Card className="" key={i} image={i} user={el} />
             </>
          )})}
      </Slider>
    </div>

    </div>
  )
}

export default Testimonials

export const Card = ({ user, image }) => {
  return (
    <>
    <div className="">
      <section
        id="for the carousel box "
        className="  flex flex-col items-center "
      >
        <div className=" relative">
          <Image
          height={100}
          width={100}
            className="border-4 bg-sky-100 border-white w-36 h-36 object-cover object-top rounded-full"
            alt="pp"
            src={`/pictures/testimonials${image}.bmp`}
          />
          <div className=" absolute -bottom-8 left-12 -translate-x-0 bg-white p-3 rounded-full">
            <FaQuoteLeft className=" text-3xl" />
          </div>
        </div>
        <div className="  box-border mt-10 w-full md:w-1/2">
          <p className=" text-center text-md sm:text-lg md:text-xl text-black">
            {user.description}
          </p>
        </div>
        <hr className=" my-2 h-[2px]  w-[200px] bg-slate-200" />
        <p className=" text-secondary text-lg md:text-xl font-semibold capitalize">{user.name}</p>
        <p className=" text-slate-400">{user.stars}</p>
      </section>
    </div>

    </>
  );
};