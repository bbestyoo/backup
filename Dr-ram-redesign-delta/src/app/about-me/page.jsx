'use client'
import React from 'react'
import Image from 'next/image'
import { FaStethoscope } from "react-icons/fa";
import Marquee from "react-fast-marquee";
import CountUp from 'react-countup';
import { useInView } from "react-intersection-observer";

function page() {
    

  return (
    <div  className='h-full mb-[400px] '>
        <div className='p-10 px-20 grid grid-cols-2 gap-10 items-center relative'>
            <div className='relative'>
                <div className=' bg-gradient-to-b  from-white to-transparent h-10 absolute w-[94%] -top-1 z-20 left-0'></div>
                <div className=' bg-gradient-to-l  from-white to-transparent h-[102%] absolute w-10 -top-2 z-20 right-9'></div>
                <div className=' bg-gradient-to-t from-white to-transparent h-10 absolute w-[94%] -bottom-1 z-20 left-0'></div>
                <div className=' bg-gradient-to-r  from-white to-transparent h-[102%] absolute w-10 -top-2 z-20 left-0'></div>
                <Image className='z-10' height={500} width={500} src={"/assets/images/aboutme.png"} alt='about me' />
                <div className='absolute top-[40%] -left-10 z-40'>
                <FaStethoscope size={100}/>
                </div>
            </div>
                <div className='absolute top-[15%] right-[15%] z-30'>
                    <h1 className='text-9xl font-semibold capitalize '>about me</h1>
                </div>
            <div className='mt-10'>
                <p>who am i?</p>
                <p>I am a dedicated and compassionate psychiatrist with three years of experience in the field of mental health. With a deep understanding of human behavior and emotions, I am committed to helping individuals navigate life&apos;s challenges and achieve greater emotional well-being</p>

            </div>

        </div>
        <div className='px-10 flex gap-5 items-center bg-gray-300'>
            <p className=' text-xl capitalize whitespace-nowrap'>enrolled in</p>
            <Marquee >
    <Image className='mx-10' height={100} width={100} src="/assets/images/enrollimg.png" alt='' />
    <Image className='mx-10' height={100} width={100} src="/assets/images/enrollimg1.png" alt='' />
    <Image className='mx-10' height={100} width={100} src="/assets/images/enrollimg2.png" alt='' />
    <Image className='mx-10' height={100} width={100} src="/assets/images/enrollimg3.png" alt='' />
    <Image className='mx-10' height={100} width={100} src="/assets/images/enrollimg4.png" alt='' />
  </Marquee>
        </div>
        <Aboutmesection />
        <NumbersCount />

        


    </div>
  )
}

export default page


export function Aboutmesection() {

    const aboutmeItems = [
        {
          title: "Confidentiality",
          desc: "Clients can trust that their privacy will be respected and protected",
        },
        {
          title: "Experience",
          desc: "5+ year of experience in understanding human behavior, emotions, and mental health.",
        },
        {
          title: "Supportive Environment",
          desc: "Clients are supported to express their feeling, thoughts and experiences with out hesitation.",
        },
        {
          title: "Personalized",
          desc: "Every clients are treated in unique way according to  their goals, need and preferences.",
        },
      ];

    return (
      <div  className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28 py-10">
        <p className="text-primary-400 font-semibold uppercase text-center sm:text-start">ABOUT ME</p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center sm:text-start"> Why choose me?</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-10">
          {aboutmeItems.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-center items-center border border-secondary-100 rounded-2xl hover:shadow-lg  p-4"
            >
              <div className="flex justify-center items-center">
                <Image height={100} width={100} src={'/assets/images/logo.png'} alt={item?.title} />
              </div>
              <h1 className="flex justify-center items-center py-3">{item?.title}</h1>
              <p className="flex justify-center items-center text-para-100"> {item?.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  

export function NumbersCount(){


    const { ref, inView } = useInView({
        triggerOnce: false, // Trigger the counter only once
        threshold: 0.3, // 50% of the element needs to be in view
      });
    return (
        <>
        <div ref={ref} className='h-screen my-5 px-8 bg-gray-300'>
            <div className='grid grid-cols-2 items-center gap-3 h-full '>
                <div>
                    <p className='text-primary uppercase '>together</p>
                    <p className='text-xl font-bold mb-7'>we can find clarity</p>
                    <span>
                        <p className='text-md leading-tight'>I&apos;m here to offer you a safe and supportive space where you can explore your thoughts, feelings, and experiences without judgment</p>
                    </span>

                </div>
                <div className='h-[100%] relative'>
                    <Image className='h-full w-full' height={800} width={800} src={'/assets/images/holdinghands.jpg'} alt='' />
                    <div className='h-full w-full bg-black absolute top-0 left-0 opacity-50 z-10'>
                    </div>
                    <div className='absolute z-20 top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%] grid grid-cols-2 grid-rows-2 gap-x-16 gap-y-10'>
                        <div className='w-fit'>
                            <div className=' relative h-36 w-36 text-center border-2 border-white rounded-full p-[49px] mb-3 text-3xl text-white'>
                                <div className='absolute top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%]'>    {inView && (
          <CountUp
            start={0}
            end={1000} 
            duration={3} 
            className="text-3xl text-white"
          />
        )}</div>
                            </div>
                            <p className='text-white text-center capitalize'>years of experience</p>
                        </div>
                        <div className='w-fit'>
                            <div className=' relative h-36 w-36 text-center border-2 border-white rounded-full p-[49px] mb-3 text-3xl text-white'>
                                <div className='absolute top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%]'>    {inView && (
          <CountUp
            start={0}
            end={700} 
            duration={3} 
            className="text-3xl text-white"
          />
        )}</div>
                            </div>
                            <p className='text-white text-center capitalize'>clients in family</p>
                        </div>
                        <div className='w-fit'>
                            <div className=' relative h-36 w-36 text-center border-2 border-white rounded-full p-[49px] mb-3 text-3xl text-white'>
                                <div className='absolute top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%]'>    {inView && (
          <CountUp
            start={0}
            end={900} 
            duration={3} 
            className="text-3xl text-white"
          />
        )}</div>
                            </div>
                            <p className='text-white text-center capitalize'>seminar conducted</p>
                        </div>
                        <div className='w-fit'>
                            <div className=' relative h-36 w-36 text-center border-2 border-white rounded-full p-[49px] mb-3 text-3xl text-white'>
                                <div className='absolute top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%]'>    {inView && (
          <CountUp
            start={0}
            end={1000} 
            duration={3} 
            className="text-3xl text-white"
          />
        )}</div>
                            </div>
                            <p className='text-white text-center capitalize'>treated patients</p>
                        </div>
                        
                       

                    </div>
                </div>

            </div>

        </div>
        </>
    )

}
 
  

// export  function Connectedsection() {
//     return (
//       <div
//         style={{
//           backgroundImage: ` url(${bgimage.src})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           zIndex: -1,
//         }}
//         className="md:h-96 flex justify-center items-center"
//       >
//         <div className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28 flex flex-col justify-center items-center py-10">
//           <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white flex justify-center items-center">
//             Lets get Connected
//           </h1>
//           <p className="font-bold  flex justify-center items-center text-white">
//             Three easy way to get in touch with me
//           </p>
//           <div className="flex flex-col md:flex-row md:justify-around my-8">
//             <div className="rounded-lg p-4 flex items-center justify-center ring-2 ring-white gap-2 md:text-white">
//               <a href={`mailto:${email}`}>
//                 <Image className='w-full h-fit' height={600} width={700} src={emailicon} alt="emailicon" />
//               </a>
//               <h1 className="font-semibold text-white">Email Me</h1>
//             </div>
//             <div className="md:flex items-center justify-center h-40 hidden">
//               <Image src={connectorimage} alt="Connection" />
//             </div>
//             <div className="flex justify-center items-center md:hidden">
//               <Image src={verticalConnector} alt="Connection" />
//             </div>
//             <div className="rounded-lg p-4 flex items-center justify-center ring-2 ring-white gap-2 md:text-white">
//               <a href="https://wa.me/984-5849321" target="_blank">
//                 <Image src={whatsappicon} alt="whatsappicon" />
//               </a>
//               <h1 className="font-semibold text-white">Whatsapp Me</h1>
//             </div>
//             <div className="md:flex items-center justify-center h-40 hidden">
//               <Image src={connectorimage} alt="Connection" />
//             </div>
//             <div className="flex justify-center items-center md:hidden">
//               <Image src={verticalConnector} alt="Connection" />
//             </div>
//             <div className="rounded-lg p-4 flex items-center justify-center ring-2 ring-white gap-2 md:text-white">
//               <div onClick={redirectToCoordinates}>
//                 <Image src={locationicon} alt="locationicon" />
//               </div>
//               <h1 className="font-semibold text-white">At Office</h1>
//             </div>
//           </div>
//           <button className="bg-primary-400 text-white py-2 px-6 rounded-3xl flex items-center text-sm font-thin hover:bg-primary-500">
//             <a href="https://wa.me/984-5849321" target="_blank">
//               Connect with me in whatsapp
//             </a>
//           </button>
//         </div>
//       </div>
//     );
//   }
  


