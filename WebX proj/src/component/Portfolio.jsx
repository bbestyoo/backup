import React, { useState } from 'react'
import nolan1 from "../assets/nolan1.webp"
import nolan2 from "../assets/nolan2.webp"
import nolan3 from "../assets/nolan3.webp"
import { useMouseMove, useValue, animate } from "react-ui-animate";


function Portfolio() {

    const CURSOR_SIZE = 40;
    const cursorHeight = 400;
    const cursorWidth = 500;
    const x = useValue(0);
const y = useValue(0);

    useMouseMove(({ mouseX, mouseY }) => {
        x.value = mouseX - CURSOR_SIZE / 2;
        y.value = mouseY - CURSOR_SIZE / 2;
      });

    const portfolio = [
        {
            index: "01",
            title: "Nolan's Rhapsody",
            image: nolan1
        },
        {
            index: "02",
            title: "In nolan we trust",
            image: nolan2
        },
        {
            index: "03",
            title: "bleach bankai mashup",
            image: nolan3
        },
        {
            index: "04",
            title: "memento trailer",
            image: nolan1
        },
        {
            index: "05",
            title: "the scifi chowder",
            image:nolan2
        },
        {
            index: "06",
            title: "tenet trailer",
            image: nolan3
        },
    ]



  return (
    <div className='p-10'>
       
        {
portfolio.map((el,i)=>{
    return (
        <>
        <div className='border-white group relative border-t mb-1 border-b px-10 py-6 flex justify-between items-end hover:bg-white hover:text-black group' key={i}>
            <div className='flex gap-5 group-hover:text-black'>

            <p className='text-index'>{el.index}</p>
            <p className='text-white group-hover:text-black font-bold text-[50px]'>{el.title}</p>
            </div>
            <span className='text-white text-xl group-hover:text-black '>
                2025.01
            </span>
            <animate.div
      style={{
        width: cursorWidth,
        height: cursorHeight,
        borderRadius: "50%",
        position: 'fixed',
        left: 0,
        top:0,
        translateX: x.value,
        translateY: y.value,
        zIndex: 50
      }}
    >
            <div className='group-hover:block group-hover:-rotate-6 transition-all duration-300 delay-300 ease-in rounded-4xl hidden absolute top-1'>
<img className='h-[200px] w-[300px] rounded-xl  object-cover' height={400} width={400} src={el.image} alt="nolan" />
            </div>
    </animate.div>
        </div>
        </>
    )
})
        }

   

    </div>
  )
}

export default Portfolio