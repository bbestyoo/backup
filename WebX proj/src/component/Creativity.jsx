import React, { useEffect, useRef } from 'react'
import horse from "../assets/horse.svg"
import brain from "../assets/brain.svg"
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Marquee from "react-fast-marquee";

gsap.registerPlugin(ScrollTrigger);


function Creativity() {
  useEffect(() => {
    gsap.fromTo(
      ".stayBox", 
      {
        width: "100%", // Initial width (100%)
      },
      {
        width: "600px", // Final width (300px)
        scrollTrigger: {
          trigger: ".boxTrigger",
          start: "top 80%", // When the .boxTrigger is 80% from the top
          end: "top 20%", // When the .boxTrigger is 20% from the bottom
          scrub: 1, // Smoothly sync the scroll with the animation
          toggleActions: "play none none none", // Optional: Controls what happens when scrolling in/out
        },
      }
    );
  }, []);
  
   
  return (
    <div className="my-16 bg-[#17f700] h-full  relative z-0">
    <div className="relative bg-black h-[500px] rounded-bl-[20%] rounded-br-[20%] ">
      <div className="relative text-white text-[60px] mx-auto w-fit font-bold capitalize">
        <img
          height={150}
          width={150}
          className="absolute top-0 -rotate-12 -left-20 z-10"
          src={horse}
          alt=""
        />
        <img
          height={100}
          width={100}
          className="absolute bottom-0 -right-12 z-10"
          src={brain}
          alt=""
        />
        <div className="z-20 relative text-center uppercase ">
          <h1 className="z-20">Full of Creativity</h1>
          <span className="flex gap-3 font-bold text-[80px]">
            <p>able to</p>
            <p className="text">imagine</p>
          </span>
          <span className="flex gap-3 justify-center">
            <p className="text-outline2">ready</p>
            <p>to create</p>
          </span>
        </div>
      </div>
      <div></div>
    </div>
    <div className='wrapper .boxTrigger'>

    <Marquee speed={300}>

      <div className='flex shrink-0  flex-row gap-10   overflow-x-hidden w-full'>
        <h1 className='text-[120px] text-black pl-10'>VISUAL</h1>
        <h1 style={
          {
            WebkitTextStroke: "3px black",
            color: "transparent"
          }
        } className='text-[120px] '>FIRST</h1>
        <h1 className='text-[120px] text-black'>VISUAL</h1>
        <h1 style={
          {
            WebkitTextStroke: "3px black",
            color: "transparent"
          }
        } className='text-[120px] '>FIRST</h1>

      </div>
    </Marquee>
    <Marquee speed={300}>

      <div className='flex shrink-0  flex-row gap-10   overflow-x-hidden w-full'>
        <h1 className='text-[120px] text-black pl-10'>VISUAL</h1>
        <h1 style={
          {
            WebkitTextStroke: "3px black",
            color: "transparent"
          }
        } className='text-[120px] '>FIRST</h1>
        <h1 className='text-[120px] text-black'>VISUAL</h1>
        <h1 style={
          {
            WebkitTextStroke: "3px black",
            color: "transparent"
          }
        } className='text-[120px] '>FIRST</h1>

      </div>
    </Marquee>
    <Marquee speed={300}>

      <div className='flex shrink-0  flex-row gap-10   overflow-x-hidden w-full'>
        <h1 className='text-[120px] text-black pl-10'>VISUAL</h1>
        <h1 style={
          {
            WebkitTextStroke: "3px black",
            color: "transparent"
          }
        } className='text-[120px] '>FIRST</h1>
        <h1 className='text-[120px] text-black'>VISUAL</h1>
        <h1 style={
          {
            WebkitTextStroke: "3px black",
            color: "transparent"
          }
        } className='text-[120px] '>FIRST</h1>

      </div>
    </Marquee>
    <Marquee speed={300}>

      <div className='flex shrink-0  flex-row gap-10   overflow-x-hidden w-full'>
        <h1 className='text-[120px] text-black pl-10'>VISUAL</h1>
        <h1 style={
          {
            WebkitTextStroke: "3px black",
            color: "transparent"
          }
        } className='text-[120px] '>FIRST</h1>
        <h1 className='text-[120px] text-black'>VISUAL</h1>
        <h1 style={
          {
            WebkitTextStroke: "3px black",
            color: "transparent"
          }
        } className='text-[120px] '>FIRST</h1>

      </div>
    </Marquee>
    </div>
        <div className='stayBox h-[400px] absolute top-[50%] left-[50%] -translate-x-[50%] z-30 w-1/3 bg-black mx-auto rounded-3xl'>

        </div>

    </div>
  
  )
}

export default Creativity