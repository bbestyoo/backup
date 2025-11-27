import React from 'react'
import Image from 'next/image'
import { start } from 'repl'

function Testimonials() {

    const peoples = [
        {
            name: "Olivia",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 4
        },
        {
            name: "chris",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 5
        },
        {
            name: "daniel",
            image: "/testimonials/person.jpg",
            review: "Absolutely loved the yak milk donut! It was so soft and creamy, perfect after a cold morning in the Himalayas.",
            stars: 4
        },
    ]
  return (
    <div className='wrapper '>
        <div className="testimonials-section bg-[url('/homepage/storyBg.png')] bg-contain bg-center w-full px-10 py-12 ">
        <h1 className='font-title text-title text-4xl text-center mb-24'>Yak Donut Flavors <br /> That Everyone Enjoyed</h1>
         <div className=' flex flex-wrap gap-x-20 gap-y-16 justify-center px-5'>
                    {
                        peoples.map((el, i)=>{
                            return (
                                <div className='h-[250px] w-[24%] px-5 py-3 relative rounded-2xl bg-gradient-to-b from-[#AA08574D] to-[#440323E5]' key={i}>
                                    <Image className='absolute -top-14 left-[50%] -translate-x-[50%] w-[100px] h-[100px] rounded-full border-2 border-white object-cover object-top' height={200} width={200} alt='asdasd' src={`${el.image}`} />
                                    <div className='mt-10'>
                                    <p className='capitalize text-center my-3 text-white text-xl'>{el.name}</p>
                                    <div className='flex justify-center items-center gap-3 mb-3'>
                                        {
                                            [...Array(el.stars)].map((el, i)=>(
                                                <Image key={i} className='h-5 w-5' height={50} width={50} alt='asdasd' src={"/testimonials/Star.png"} />
                                            )) 
                                        }
                                    </div>
                                    <p className='text-sm text-gray-400'>{el.review}</p>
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

export default Testimonials