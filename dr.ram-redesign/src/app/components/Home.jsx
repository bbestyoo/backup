'use client'
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import Links from "./Links";
import heroImage from "../../../public/pictures/ram.svg"
import { motion } from "framer-motion";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { ProfileForm } from "./Navbar";

function Home() {

  const [open, setOpen] = useState(false)


  return (
    <>
      <div className="px-8 ">
        <div className="home_wrapper grid grid-cols-1 sm:grid sm:grid-cols-2 gap-3 sm:gap-3 relative z-40 rounded-md lg:grid-cols-3" >
          <div
           className="home_page_texts lg:col-span-2 sm:flex sm:items-center sm:justify-center h-full w-full bg-gradient-to-tl from-cyan-400 via-cyan-600 to-primary  rounded-xl ">
            <div className="my-5 md:my-12  md:mb-7 font-sans-primary text-center ">
              <p className="text-gray-200 font-semibold leading-[10px] text-3xl sm:text-xl xl:text-6xl mb-1 sm:mb-2 md:mb-4 md:text-4xl ">Guiding Minds,</p>
              <span className="flex gap-7 items-center justify-center mb-2 sm:mb-3 md:mb-8">
              <p className="text-gray-200 text-3xl sm:text-xl md:text-4xl xl:text-6xl  font-semibold  ">healing</p>
              <span className="relative">
                <p className="text-white text-3xl sm:text-2xl md:text-4xl xl:text-title font-bold">
          Hearts
                </p>
          <svg
            viewBox="0 0 286 73"
            fill="none"
            className="absolute top-1 sm:top-0 scale-150 xl:-left-2 xl:-right-2 xl:scale-125  xl:-bottom-2 xl:-translate-y-3"
          >
            <motion.path
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{
                duration: 1.25,
                ease: "easeInOut",
              }}
              d="M142.293 1C106.854 16.8908 6.08202 7.17705 1.23654 43.3756C-2.10604 68.3466 29.5633 73.2652 122.688 71.7518C215.814 70.2384 316.298 70.689 275.761 38.0785C230.14 1.37835 97.0503 24.4575 52.9384 1"
              stroke="yellow"
              strokeWidth="3"
            />
          </svg>
              
            </span>
            </span>
              <p className="text-cyan-100  text-sm  sm:text-md md:text-lg  xl:text-xl mb-4 w-[90%] sm:w-[50%] mx-auto ">I am a professional psychiatrist dedicated to guiding individuals on their journey to mental wellness and personal growth.</p>
              <div className="flex items-start gap-6 mt-3 justify-center text-center">
              <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <div className="flex items-start gap-6">
        <div
  className="flex w-full group transition-all items-start justify-center "
>
  <div className="group-hover:translate-x-4 h-10 w-10 lg:h-12 lg:w-12 flex-shrink-0 scale-0 group-hover:scale-100 transition-all ease-in-out duration-300 flex items-center justify-center text-white rounded-full bg-black">
    <FaArrowRightLong className="text-white" size={16} />
  </div>
  <button
    className="text-white p-2 md:py-3 transition-all duration-300 ease-linear rounded-full bg-black 
    w-[120px] md:w-[120px] lg:w-[150px] text-sm lg:text-base group-hover:translate-x-4"
  >
    Appointment
  </button>
  <div
    className="h-9 w-9 lg:h-12 lg:w-12 flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 flex items-center justify-center text-white rounded-full bg-black"
  >
    <FaArrowRightLong className="text-white"  size={16} />
  </div>
</div>
        </div>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>
          </DrawerTitle>
        </DrawerHeader>
          
        <ProfileForm className="px-4" />
        <DrawerFooter className="pt-2">
          
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
                      </div>
            </div>
          </div>
          <div className="hidden md:block home_social_links absolute top-[35%] right-[14px]">
              <Links />
            </div>
            <div className=" flex justify-center sm:block h-[400px] w-full sm:h-full sm:w-full">
              <Image height={250} width={390} className="object-cover object-top sm:object-contain h-[400px] sm:h-fit sm:w-fit col-span-1 rounded-xl" src={'/assets/images/heroimage.jpg'} alt="ram" />
            </div>
        </div>
      </div>
    </>
  );
}

export default Home;


 