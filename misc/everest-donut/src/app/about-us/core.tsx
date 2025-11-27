import React from 'react'
import Image from "next/image"

function Core() {

    const items = [
        {
            name:"Authenticity",
            image: "/aboutus/Vector.png",
            description: "Staying true to Himalayan flavors by using locally sourced ingredients like yak milk and butter"
        },
        {
            name:"Hospital",
            image: "/aboutus/Vector1.png",
            description: "Creating a warm and welcoming space for trekkers, climbers, and locals to enjoy a moment of comfort"
        },
        {
            name:"Quality & Freshness",
            image: "/aboutus/Vector2.png",
            description: "Ensuring every donut is made with the finest ingredients and served fresh and delicious"
        },
        {
            name:"Sustainability",
            image: "/aboutus/Vector3.png",
            description: "Committed to eco-friendly practices, reducing waste, and preserving the natural beauty of the Himalayas"
        },
    ]
  return (
    <div>
        <div className='h-full my-20'>
            <p className='text-title font-title text-center text-5xl mb-10'>core values</p>
            <div className='flex gap-5 justify-between'>
                {
                    items.map((el, i)=> {
                        return (
                            <>
                            <div className='h-[250px] w-[150px] ' key={i}>
                                <Image className='mx-auto h-10 w-10' height={50} width={50} src={`${el.image}`} alt="asdasd" />
                                <p className='my-3 text-center font-subtitle text-[#A70453]'>{el.name}</p>
                                <p className='text-center text-gray-500'>{el.description}</p>
                            </div>
                            </>
                        )
                    })
                }
            </div>
        </div>
        <div className='flex justify-between items-center gap-10 h-screen mb-10'>
            <div className=''>    
                <p className='text-title text-center font-title mb-5 text-4xl'>Freshly baked donuts,<br />
                Every morning</p>
                <p className='text-sm text-gray-700  text-center mb-7'>we believe in starting each day with the warmth of freshly baked donuts. Just like the aroma of bread filling the air in the early morning, our donuts are crafted with love and care, ensuring that every batch is soft, warm, and bursting with flavor. </p>
                <div className='flex justify-center'>

                <button className='px-3 py-2 bg-orange-400 text-white capitalize rounded-3xl '>View Menu</button>
                </div>
            </div>
            <div className='w-full h-full'>
            <video className="w-[540px] h-[600px] rounded-[100px]" autoPlay loop muted height={400} width="600">
          <source src="/aboutus/morningdonut.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
            </div>

        </div>
    </div>
  )
}

export default Core