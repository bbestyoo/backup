"use client"
import React, { useState } from 'react'
import Image from 'next/image'

function Flavors() {

    const flavors = [
        {
            name:"Snowy Coconut Dream",
            image: "/flavors/flavor6.png",
            description: "A warm donut, rolled in a blend of aromatic cinnamon and sugar, offering a comforting spiced flavor."
        },
        {
            name:"Honey Glazed Donut", 
            image:"/flavors/flavor2.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        },
        {
            name:"Cinnamon Sugar Donut", 
            image:"/flavors/flavor3.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        },
        {
            name:"Cream-filled Donut", 
            image:"/flavors/flavor4.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        },
        {
            name:"Glazed Milk Donut", 
            image:"/flavors/flavor5.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        },
        {
            name:"Everest Chocolate Crunch", 
            image:"/flavors/flavor1.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        }
    ]

    const [show, setShow] = useState(false)

  return (
    <div className='wrapper'>
        <div className="story-section bg-[url('/homepage/storyBg.png')] bg-contain bg-center w-full px-10 py-12">
        <h1 className='font-title text-title text-4xl text-center mb-10'>flavors we serve</h1>
        <div className=' flex flex-wrap gap-x-20 gap-y-16 justify-center'>
            {
                flavors.map((el, i)=>{
                    return (
                        <div className='h-[350px] w-[300px] p-5 border border-gray-200 rounded-3xl group cursor-pointer' key={i}>
                            <Image className='w-[230px] h-[230px] mb-1' height={200} width={200} alt='asdasd' src={`${el.image}`} />
                             <p className='block group-hover:hidden font-subtitle text-subtitle text-2xl mt-10'>{el.name}</p> 
                              <div className='group-hover:block hidden'>
                                <div className='flex justify-between items-center'>
                            <p className='font-subtitle text-subtitle text-md'>{el.name}</p>
                            <p className='hover:opacity-65'><Image className='hover:text-gray-200' height={20} width={20} src={"/homepage/up.png"} alt='asd' /></p>
                                </div>
                            <p className='text-black text-sm'>{el.description}</p>
                            </div>
                            
                        </div>
                    )
                })
            }

        </div>
        </div>
    </div>
  )
}

export default Flavors