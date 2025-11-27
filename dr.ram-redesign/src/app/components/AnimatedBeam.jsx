"use client";

import React, { forwardRef, useRef } from "react";
import Image from 'next/image'

import { cn } from "@/lib/utils";
import { AnimatedBeam } from "@/components/ui/animated-beam";

const Circle = forwardRef(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-12 items-center justify-center rounded-full border-2 bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      {children}
    </div>
  );
});

Circle.displayName = "Circle";

export default function AnimatedBeamDemo() {
  const containerRef = useRef(null);
  const div1Ref = useRef(null);
  const div2Ref = useRef(null);
  const div3Ref = useRef(null);
  const div4Ref = useRef(null);
  const div5Ref = useRef(null);
  const div6Ref = useRef(null);
  const div7Ref = useRef(null);

  return (
    <div
      className="relative flex flex-col h-full w-full items-center justify-center overflow-hidden rounded-lg bg-background "
      ref={containerRef}
    >
      <div className="mt-16 mb-5 w-full">

<div className="mt-2 sm:mt-6 lg:mt-10 mb-3 w-full flex items-center justify-center relative">
      <div className="w-5/6 sm:w-4/6 md:w-3/6 flex items-center relative">
      <div className="hidden sm:block sm:absolute left-0 z-20 h-full w-[40%] bg-gradient-to-r from-white to-transparent">
      </div>
      <div className="hidden sm:block sm:absolute right-0 z-20 h-full w-[40%] bg-gradient-to-l from-white to-transparent">
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%] right-0  bg-primary w-4 h-4 rounded-full"></div></div>
      <div className="flex items-center px-4 py-1 border-primary rounded-3xl border-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#007ba7" d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"/></svg>
      <p className="text-xl text-footer whitespace-nowrap">
My Primary Services
      </p>
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%]  bg-primary w-4 h-4 rounded-full"></div></div>

      </div>
     </div>
     <div className="text-center w-full">
      <div className="">

      <p className="text-2xl md:text-4xl text-black font-bold">Enhance your </p>
      <span className="flex justify-center gap-2  ">

      <p className=" text-xl sm:text-4xl text-black font-bold">
         well-being with
        </p>
        <p className=" text-xl sm:text-4xl uppercase text-footer">

         Expert 
        </p>
      </span>
         <p className=" text-xl sm:text-4xl text-black font-bold">Guidance</p>
      </div>

     </div>
      </div> 
      <div className="flex size-full flex-col max-w-2xl h-full items-stretch justify-between gap-10">
        <div className="flex flex-row items-center justify-between">
          <div ref={div1Ref} className="bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 p-[2px] rounded-full relative z-10">

          <Circle >
            <Icons.googleDrive />
          </Circle>
          </div>
          <div ref={div5Ref} className="bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 p-[2px] rounded-full relative z-10">

          <Circle >
            <Icons.googleDocs />
          </Circle>
          </div>
        </div>
        <div className="flex flex-row items-center justify-between">

          <div ref={div2Ref} className="bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 p-[2px] rounded-full relative z-10">
          <Circle className="">
            <Icons.notion />
          </Circle>
          </div>
          <div ref={div4Ref} className="bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 p-[2px] rounded-full relative z-10">

          <Circle  className="size-20 p-0">
            <Image className="relative z-10 h-full w-full rounded-full object-cover " src='/assets/images/beam.png' alt="ram" height={100} width={100} />
          </Circle>
          </div>
          <div ref={div6Ref} className="bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 p-[2px] rounded-full relative z-10">

          <Circle >
            <Icons.zapier />
          </Circle>
          </div>
        </div>
        <div className="flex flex-row items-center justify-between">
          <div ref={div3Ref} className="bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 p-[2px] rounded-full relative z-10">

          <Circle >
            <Icons.whatsapp />
          </Circle>
          </div>
          <div ref={div7Ref}  className="bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 p-[2px] rounded-full relative z-10">
          <Circle >
            <Icons.messenger />
          </Circle>
          </div>
        </div>
      </div>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div1Ref}
        toRef={div4Ref}
        curvature={-75}
        endYOffset={-10}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div2Ref}
        toRef={div4Ref}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div3Ref}
        toRef={div4Ref}
        curvature={75}
        endYOffset={10}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div5Ref}
        toRef={div4Ref}
        curvature={-75}
        endYOffset={-10}
        reverse
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div6Ref}
        toRef={div4Ref}
        reverse
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div7Ref}
        toRef={div4Ref}
        curvature={75}
        endYOffset={10}
        reverse 
      />
    </div>
  );
}

const Icons = {
  notion: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><g fill="#007ba7"><path d="M20.505 7.286a1 1 0 0 1-1.414 0A2.94 2.94 0 0 0 17 6.421c-.82 0-1.553.329-2.091.865a.999.999 0 1 1-1.414-1.414A4.95 4.95 0 0 1 17 4.421a4.95 4.95 0 0 1 3.505 1.451a1 1 0 0 1 0 1.414M8.894 6.331a10 10 0 0 0-2.369 1.923l-.001.001a10 10 0 0 0-1.683 2.558a9.9 9.9 0 0 0-.835 3.028a1 1 0 1 0 1.988.22a8 8 0 0 1 .667-2.418a8 8 0 0 1 3.242-3.585a1 1 0 1 0-1.009-1.727M24 17.5a1 1 0 0 1 2 0a3.494 3.494 0 0 1-3.358 3.486c.223.459.358.969.358 1.514a1 1 0 0 1-2 0a1.5 1.5 0 0 0-1.5-1.5h-6.182a1 1 0 0 1 0-2H15.5a1.503 1.503 0 0 0 1.5-1.5a1 1 0 0 1 2 0c0 .539-.132 1.044-.35 1.5h3.85a1.503 1.503 0 0 0 1.5-1.5"/><path d="M32 16.711c0-.628-.045-1.236-.114-1.826C30.979 7.067 24.348 1.002 16.289 1h-1.232C6.74 1.001.001 7.74 0 16.057A5.943 5.943 0 0 0 5.943 22h1.241a6.494 6.494 0 0 0 6.316 5h7.104l3.116 3.116a.75.75 0 0 0 1.28-.53v-2.669a7.99 7.99 0 0 0 6.664-5.631c.143-.478.225-.982.277-1.495l.003-.008c.028-.092.056-.183.056-.283q-.001-.092-.008-.182l-.007-.115q.001-.048.007-.093Q32 19.055 32 19zm-2.252 4.004A6 6 0 0 1 24 25H13.5a4.5 4.5 0 0 1-4.479-4.09l-.006-.064A4.974 4.974 0 0 1 14 16a1 1 0 0 0 0-2a7 7 0 0 0-3.36.859a4 4 0 0 0-.812-1.188a.999.999 0 1 0-1.414 1.414c.284.285.477.65.55 1.059A7 7 0 0 0 7.08 20H5.943a3.93 3.93 0 0 1-2.789-1.155A3.93 3.93 0 0 1 2 16.057c0-3.609 1.46-6.867 3.824-9.233A13 13 0 0 1 15.057 3h1.232c6.69-.002 12.246 4.8 13.451 11.139a7.5 7.5 0 0 0-4.03-2.033c.503-.922.79-1.981.79-3.106a1 1 0 0 0-2 0a4.48 4.48 0 0 1-1.318 3.182A4.48 4.48 0 0 1 20 13.5a1 1 0 0 0 0 2a6.47 6.47 0 0 0 4.215-1.558l.016.005A1 1 0 0 0 24.5 14c1.522 0 2.891.614 3.889 1.611a5.48 5.48 0 0 1 1.596 3.592a6 6 0 0 1-.237 1.512"/></g></svg>
  ),
  // openai: () => (
  //   <svg xmlns="http://www.w3.org/2000/svg" width="448" height="512" viewBox="0 0 448 512"><path fill="#007ba7" d="M224 256a128 128 0 1 0 0-256a128 128 0 1 0 0 256m-96 55.2C54 332.9 0 401.3 0 482.3C0 498.7 13.3 512 29.7 512h388.6c16.4 0 29.7-13.3 29.7-29.7c0-81-54-149.4-128-171.1V362c27.6 7.1 48 32.2 48 62v40c0 8.8-7.2 16-16 16h-16c-8.8 0-16-7.2-16-16s7.2-16 16-16v-24c0-17.7-14.3-32-32-32s-32 14.3-32 32v24c8.8 0 16 7.2 16 16s-7.2 16-16 16h-16c-8.8 0-16-7.2-16-16v-40c0-29.8 20.4-54.9 48-62v-57.1q-9-.9-18.3-.9h-91.4q-9.3 0-18.3.9v65.4c23.1 6.9 40 28.3 40 53.7c0 30.9-25.1 56-56 56s-56-25.1-56-56c0-25.4 16.9-46.8 40-53.7zM144 448a24 24 0 1 0 0-48a24 24 0 1 0 0 48"/></svg>
  // ),
  googleDrive: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="#007ba7"><path d="m160 160l-50.75 50.75a45.26 45.26 0 0 1-64 0a45.26 45.26 0 0 1 0-64L96 96Z" opacity="0.2"/><path d="M216.43 39.6a53.27 53.27 0 0 0-75.33 0L39.6 141.09a53.26 53.26 0 0 0 75.32 75.31l101.51-101.49a53.32 53.32 0 0 0 0-75.31M103.61 205.09a37.26 37.26 0 0 1-52.7-52.69L96 107.31L148.7 160Zm101.5-101.49L160 148.69L107.32 96l45.1-45.09a37.26 37.26 0 0 1 52.69 52.69m-15.43-21.26a8 8 0 0 1 0 11.32l-24 24a8 8 0 1 1-11.31-11.32l24-24a8 8 0 0 1 11.31 0"/></g></svg>
  ),
  whatsapp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="30" viewBox="0 0 24 24"><path fill="#007ba7" d="M13 3c3.88 0 7 3.14 7 7c0 2.8-1.63 5.19-4 6.31V21H9v-3H8c-1.11 0-2-.89-2-2v-3H4.5c-.42 0-.66-.5-.42-.81L6 9.66A7.003 7.003 0 0 1 13 3m0-2C8.42 1 4.61 4.43 4.06 8.91L2.5 11c-.58.72-.68 1.72-.26 2.59c.36.72 1 1.21 1.76 1.36V16c0 1.86 1.28 3.43 3 3.87V23h11v-5.53c2.5-1.64 4-4.41 4-7.47c0-4.96-4.04-9-9-9m-.53 12L9 9.5l1.4-1.41l2.07 2.08L16.6 6L18 7.41z"/></svg>
  ),
  googleDocs: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="45" height="35" viewBox="0 0 24 24"><g fill="#007ba7" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" color="currentColor"><path d="M12 4.5a2.5 2.5 0 0 0-5 0a3 3 0 0 0-2.567 4.554a3.001 3.001 0 0 0 0 5.893A3 3 0 0 0 7 19.5a2.5 2.5 0 0 0 5-.001"/><path d="M12 19.5a2.5 2.5 0 0 0 5 0a3 3 0 0 0 2.567-4.553a3.001 3.001 0 0 0 0-5.893A3 3 0 0 0 17 4.5a2.5 2.5 0 0 0-5-.001"/><path d="M10.487 7.001V8.98M7 10.501h2.052m5.971 0h2.052m-2.052 2.974h2.052M7 13.475h2.052m1.435 1.545V17m3.025-1.98V17m-.009-10v1.98m-3.45 5.989h3.971a1 1 0 0 0 1-1V9.98a1 1 0 0 0-1-1h-3.971a1 1 0 0 0-1 1v3.989a1 1 0 0 0 1 1"/></g></svg>
  ),
  zapier: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="30" viewBox="0 0 24 24"><g fill="#007ba7" stroke="#007ba7" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M7 14a3 3 0 1 0 1 5.83"/><path d="M4.264 15.605a4 4 0 0 1-.874-6.636m.03-.081A2.5 2.5 0 0 1 7 5.5m.238.065A2.5 2.5 0 1 1 12 4.5V20m-4 0a2 2 0 1 0 4 0m0-13a3 3 0 0 0 3 3m5.61-1.031A3.99 3.99 0 0 1 22 12c0 .703-.181 1.364-.5 1.938m-.92-5.05A2.5 2.5 0 0 0 17 5.5m-5-1a2.5 2.5 0 1 1 4.762 1.065M14 22a2 2 0 0 1-2-2m6.667-4L17 19h4l-1.667 3"/></g></svg>
  ),
  messenger: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#007ba7" d="M11 2a8 8 0 0 1 7.934 6.965l2.25 3.539c.148.233.118.58-.225.728L19 14.07V17a2 2 0 0 1-2 2h-1.999L15 22H6v-3.694c0-1.18-.436-2.297-1.245-3.305A8 8 0 0 1 11 2m0 2a6 6 0 0 0-4.684 9.75C7.41 15.114 8 16.667 8 18.306V20h5l.002-3H17v-4.248l1.55-.664l-1.543-2.425l-.057-.442A6 6 0 0 0 11 4m0 3a1 1 0 0 1 1 1v1h1a1 1 0 1 1 0 2h-1v1a1 1 0 1 1-2 0v-1.001L9 11a1 1 0 1 1 0-2l1-.001V8a1 1 0 0 1 1-1"/></svg>
  ),
};




