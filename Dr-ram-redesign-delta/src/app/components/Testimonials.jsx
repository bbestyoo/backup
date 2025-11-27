import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaQuoteLeft } from "react-icons/fa";


function Testimonials() {


  const test = [
    {
      name: "jitendra bhattarai",
      stars: 4,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur hic eligendi quasi iste rem blanditiis officiis vitae nesciunt provident dolore, iusto minima at quo enim dolorem dicta doloribus voluptatum quas!"
    },
    {
      name: "jitendra bhattarai",
      stars: 4,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur hic eligendi quasi iste rem blanditiis officiis vitae nesciunt provident dolore, iusto minima at quo enim dolorem dicta doloribus voluptatum quas!"
    },
    {
      name: "jitendra bhattarai",
      stars: 4,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur hic eligendi quasi iste rem blanditiis officiis vitae nesciunt provident dolore, iusto minima at quo enim dolorem dicta doloribus voluptatum quas!"
    },
    {
      name: "jitendra bhattarai",
      stars: 4,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur hic eligendi quasi iste rem blanditiis officiis vitae nesciunt provident dolore, iusto minima at quo enim dolorem dicta doloribus voluptatum quas!"
    },
  ]
  let settings = {
    dots: true,
    isFinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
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
  

  return (
    <div className='wrapper h-screen px-8 bg-gray-300'>
        <div>
          <h1 className="text-xl uppercase font-bold">Testimonial</h1>
          <h2 className="text-primary capitalize mb-5">what my clients think of me</h2>
        </div>
        <div className="slider-container">
      <Slider className="testimonials" {...settings}>
       {
        test.map((el,i)=>{
          return (
            <>
           
                <Card key={i} user={el} />
             </>
          )})}
      </Slider>
    </div>

    </div>
  )
}

export default Testimonials

export const Card = ({ user }) => {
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
            className=" w-36 h-36 object-cover object-top rounded-full"
            alt="pp"
            src={"/pictures/ram.svg"}
          />
          <div className=" absolute -bottom-8 left-12 -translate-x-0 bg-white p-3 rounded-full">
            <FaQuoteLeft className=" text-3xl" />
          </div>
        </div>
        <div className="  box-border mt-10 w-1/2">
          <p className=" text-center text-2xl text-gray-400">
            {user.description}
          </p>
        </div>
        <hr className=" my-2 h-[2px]  w-[200px] bg-slate-200" />
        <p className=" text-black text-xl font-semibold">{user.name}</p>
        <p className=" text-slate-400">{user.stars}</p>
      </section>
    </div>

    </>
  );
};