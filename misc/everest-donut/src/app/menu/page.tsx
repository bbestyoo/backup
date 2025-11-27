"use client";
import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import SecondMenu from "./menu";
import Topcurl from "../common/top-curl";
import BottomCurl from "../common/bottom-curl";

function Menu() {

  const menu = [
    {
      index: 1,
      name: "Everest Chocolate Crunch",
      donut: "/menu/chocolateDonut.png",
      backgroundColor: "#813220",
      textColor: "#813220",
      images: ["/menu/choco1.png", "/menu/choco2.png"],
    },
    {
      index: 2,
      name: "Snowy Coconut Dream",
      donut: "/menu/sweetcocoDonut.png",
      backgroundColor: "#E4DFD8",
      textColor: "#69584A",
      images: ["/menu/snowy1.png", "/menu/snowy2.png"],
    },
    {
      index: 3,
      name: "Strawberry Creamy delight",
      donut: "/menu/strawberryDonut.png",
      backgroundColor: "#A70653",
      textColor: "#A70653",
      images: ["/menu/straw1.png", "/menu/straw2.png"],
    },
  ];

  const settings = {
    dots: false,
    fade: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 1500,
    pauseOnHover: false,
    
    
  };

  const el = menu[0]
  const el2 = menu[1]
  const el3 = menu[2]
  return (
    <div className="overflow-hidden">
      <div className="menu-wrapper mt-32 h-screen bg-yellow-300">
        <Topcurl />
        <div className="relative grid grid-cols-3 h-full animate-change-background">
        <div className="col-span-1 -translate-x-[70%] ">
        <div className=" h-[100vh] w-[140%] rounded-full  relative animate-spinPause">

                    <div 
 className="absolute  -right-[24%] top-[50%] -translate-y-[50%] animate-fadeInOut" >
                        <Image  className=" "
                      height={400}
                      width={400}
                      src={`${el.donut}`}
                      alt=""/>

                    </div>
                    <div 
 className="absolute bg- left-[0%] -top-[20%] " >
                        <Image  className="rotate-[70deg] animate-fadeInOut2"
                      height={350}
                      width={350}
                      src={`${el2.donut}`}
                      alt=""/>

                    </div>
                    <div 
 className="absolute bg- left-[25%] -translate-x-[50%] -bottom-24 animate-fadeInOut3" >
                        <Image  className=" "
                      height={400}
                      width={400}
                      src={`${el3.donut}`}
                      alt=""/>

                    </div>
            </div>
            </div>

          <div className="col-span-2 slider-container ">
            <Slider  {...settings}>
            <div
                    className={`h-[90vh]  w-[100%] relative z-30 `}
                  >
                    <div className="">
                      <h1
                        style={{ color: el.textColor }}
                        className={` font-subtitle  text-7xl text-center ml-[25%] mt-[17%] relative z-20`}
                      >
                        {el.name.split(" ").map((word, index) => (
                          <React.Fragment key={index}>
                            {word} {index === 1 && <br />}
                          </React.Fragment>
                        ))}
                      </h1>
                    </div>
                    <Image
                      className=" absolute right-1/4
                    top-1/2 "
                      height={400}
                      width={400}
                      src={`${el.images[0]}`}
                      alt=""
                    />
                    <Image
                      className=" absolute -right-5 top-1/2 -translate-y-1/2"
                      height={300}
                      width={340}
                      src={`${el.images[1]}`}
                      alt=""
                    />
            </div>
            <div
                    style={{ backgroundColor: el2.backgroundColor }}
                    className={`h-[90vh]  w-[100%] relative`}
                  >
                    <div className="">
                      <h1
                        style={{ color: el2.textColor }}
                        className={` font-subtitle  text-7xl text-center ml-[35%] mt-[12%] z-20 relative`}
                      >
                        {el2.name.split(" ").map((word, index) => (
                          <React.Fragment key={index}>
                            {word} {index === 1 && <br />}
                          </React.Fragment>
                        ))}
                      </h1>
                    </div>
                    <Image
                      className=" absolute right-1/3
                    top-[50%] -translate-y-1/2 z-10 "
                      height={300}
                      width={300}
                      src={`${el2.images[0]}`}
                      alt=""
                    />
                    <Image
                      className=" absolute -right-[10%] top-1/2 "
                      height={300}
                      width={300}
                      src={`${el2.images[1]}`}
                      alt=""
                    />
            </div>
            <div
                    style={{ backgroundColor: el3.backgroundColor }}
                    className={`h-[90vh]  w-[100%] relative`}
                  >
                    <div className="">
                      <h1
                        style={{ color: el3.textColor }}
                        className={` font-subtitle  text-7xl text-center ml-[10%] mt-[18%] relative z-20 w-full`}
                      >
                        {el3.name.split(" ").map((word, index) => (
                          <React.Fragment key={index}>
                            {word} {index === 0 && <br />}
                          </React.Fragment>
                        ))}
                      </h1>
                    </div>
                    <Image
                      className=" absolute right-1/4
                    top-0 z-10"
                      height={150}
                      width={160}
                      src={`${el3.images[0]}`}
                      alt=""
                    />
                    <Image
                      className=" absolute right-[10%] top-[30%]"
                      height={500}
                      width={500}
                      src={`${el3.images[1]}`}
                      alt=""
                    />
            </div>
            </Slider>
          </div>
        </div>
        <div className='absolute -bottom-32 left-0 '>
                                                 <Image
                                                   className="w-[100%] h-[80px]"
                                                   height={100}
                                                   width={1000}
                                                   src={"/bottomcurl.png"}
                                                   alt=""
                                                 />
                               </div>
        
      </div>
      <SecondMenu />
    </div>
  );
}

export default Menu;
