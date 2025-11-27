'use client'
import { useState } from "react"
import { FaArrowRightLong } from "react-icons/fa6";


export function CaseContents({items}) {

    const [hover, setHover] = useState(false)

    console.log("asd",items)
    return (
        <>
        <div 
        onMouseEnter={()=> setHover(true)}
        onMouseLeave={()=> setHover(false)} 
        className='rounded-xl relative hover:scale-[1.01]'
         style={{
    backgroundImage: `url('assets/images/case${items.id}.webp')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '420px',
            
  }} >
          <div className="absolute top-10 inset-0 bg-gradient-to-b from-transparent to-black opacity-75 rounded-xl"></div>
          {
            hover &&
            <div className={`absolute bottom-5 right-5 z-50 flex transition-all duration-300 ease-in ${hover ? "opacity-100 delay-150" : "opacity-0"}`}>
          <button className="w-[205px] group-hover:w-[205px] flex-1 group-hover:translate-x-4 transition-all duration-300 p-3 ease-linear rounded-full font-medium bg-primary text-black">
              View Case Study
            </button>
            
            <div className=" h-12  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 p-3 w-12 flex items-center justify-center text-black rounded-full bg-primary">
              <FaArrowRightLong className='text-black' size={16} />
            </div>

          </div>
}

        <div className='absolute bottom-6 left-5 w-[70%]'>
            <div>
                <div>
                    <ul className='flex gap-1 mb-2'>
                    {items?.link && Object.values(items?.link).map((li, index) => (
              <li className='bg-white text-black rounded-3xl px-2 py-2 text-[10px] font-semibold' key={index}>{li}</li>
            ))}
                    </ul>
                </div>
                <p className='text-[35px] font-bold text-white mb-1'>{items?.title}</p>
                <p className='text-md text-white'>{items?.description}</p>
            </div>

        </div>


        </div>
        </>
    )

}



export default function Casestudies() {

    const data = [
        {   
            id: 1,
            title: "Passenger",
            description: "Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
            link: {
                link1: "Paid Media",
                link2: "Creative",
            }
        },
        {   
            id:2,
            title: "Bio Oil",
            description: "Reached 9.4M users and 1.4M views in a video first Brand Posting Campaign",
            link: {
                link1: "Influencer marketing",
            }
        },
        {   
            id:3,
            title: "Godiva",
            description: "Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
            link: {
                link1: "Organic",
                link2: "Creative",
            }
        },
    ]
    return (
        <>
        <div className=' px-20 pb-24 mb-[600px]'>
            <p className=' font-bold leading-[1.1] text-[45px] mb-10 mt-14'>Our results keep the herd <br/>happy</p>
                <div className="mb-14">
                    <ul className="flex gap-5">
                        <li className="text-sm p-3  border border-gray-400  rounded-3xl hover:bg-primary">All</li>
                        <li className="text-sm p-3 border border-gray-400  rounded-3xl hover:bg-primary">Paid Media</li>
                        <li className="text-sm p-3 border border-gray-400  rounded-3xl hover:bg-primary">Organic Social</li>
                        <li className="text-sm p-3 border border-gray-400  rounded-3xl hover:bg-primary">Influencer Marketing</li>
                        <li className="text-sm p-3  border border-gray-400 rounded-3xl hover:bg-primary">Social</li>
                    </ul>

                </div>
            <div className='grid grid-cols-6 grid-rows-4 gap-5 mb-12'>
                <div className='grid-rows-1 col-span-2'>
                    <CaseContents items={data[0]} />
                </div>
                <div className='grid-rows-1 col-span-4 '>
                <CaseContents items={data[1]} />
                </div>
                <div className='grid-rows-2 col-span-3'>
                <CaseContents items={data[2]} />
                </div>
                <div className='grid-rows-2 col-span-3'>
                    <CaseContents items={data[0]} />
                </div>
                <div className='grid-rows-3 col-span-4 '>
                <CaseContents items={data[1]} />
                </div>
                <div className='grid-rows-3 col-span-2'>
                <CaseContents items={data[2]} />
                </div>
                <div className='grid-rows-4 col-span-3'>
                <CaseContents items={data[2]} />
                </div>
                <div className='grid-rows-4 col-span-3'>
                    <CaseContents items={data[0]} />
                </div>

            </div>
            <div className='mx-auto w-fit '>
            <div className="flex  w-fit group  transition-all items-center  justify-end">
            <div className="translate-x-4 group-hover:w-10 flex-shrink-0 group-hover:h-10 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />
            </div>
            <button className="w-[205px] group-hover:w-[205px] flex-1 group-hover:translate-x-4 transition-all duration-300 py-2 ease-linear rounded-full bg-black text-white">
              View All Case Studies
            </button>
            
            <div className=" h-10  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 w-10 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className='text-white' size={16} />
            </div>

            </div>
            </div>

        </div>
        </>
    )
}