'use client'
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";

export default function CaseContents({items}) {

    const [hover, setHover] = useState(false)
    const router = useRouter()
    console.log("asd",items)
    return (
        <>
        <div 
         onClick={()=> router.push('/psychiatry/asd')}
        onMouseEnter={()=> setHover(true)}
        onMouseLeave={()=> setHover(false)} 
        className='hover:cursor-pointer rounded-xl relative hover:scale-[1.01] h-[300px] sm:h-[360px] md:h-[420px]'
         style={{
    backgroundImage: `url('assets/images/case${items.id}.webp')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
            
  }} >
          <div className="absolute top-10 inset-0 bg-gradient-to-b from-transparent to-black opacity-75 rounded-xl"></div>
          {
            hover &&
            <div className={`absolute bottom-5 right-5 z-50 flex transition-all duration-300 ease-in ${hover ? "opacity-100 delay-150" : "opacity-0"}`}>
          {/* <button className="w-[100px] group-hover:w-[100px] flex-1 group-hover:translate-x-4 transition-all duration-300 p-3 ease-linear rounded-full font-medium bg-primary text-white">
              View
            </button> */}
            
            <div onClick={()=> router.push('/psychiatry/asd')} className=" h-12  flex-shrink-0 scale-100  cursor-pointer transition-all ease-in-out duration-300 p-3 w-12 flex items-center justify-center text-white rounded-full bg-primary hover:bg-cyan-900">
              <FaArrowRightLong className='text-white' size={16} />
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
                <p className='text-xl sm:text-2xl md:text-3xl lg:text-[35px] font-bold text-white mb-1'>{items?.title}</p>
                <p className='text-md text-white'>{items?.description}</p>
            </div>
        </div>
        </div>
        </>
    )

}