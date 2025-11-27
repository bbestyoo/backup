import Image from 'next/image'
import React from 'react'

function OurServices() {

    const services = [
        {   
            title: "Social",
            description: "We grow cult-like social communities with platform-specific social strategies",
            list: {
                l1: "Social Strategy",
                l2: "Channel and community marketing",
                l3: "Social-first content creation",
                l4: "Social listening and insights"
            },
        },
        {
            title: "Paid",
            description: "We deliver cult-like social communities with platform-specific social strategies",
            list: {
                l1: "Social Strategy",
                l2: "Channel and community marketing",
                l3: "Social-first content creation",
                l4: "Social listening and insights"
            },
            
        },
        {
            title: "Creative",
            description: "We produce cult-like social communities with platform-specific social strategies",
            list: {
                l1: "Social Strategy",
                l2: "Channel and community marketing",
                l3: "Social-first content creation",
                l4: "Social listening and insights"
            },
            
        },
        {
            title: "Influencer",
            description: "We deliver cult-like social communities with platform-specific social strategies",
            list: {
                l1: "Social Strategy",
                l2: "Channel and community marketing",
                l3: "Social-first content creation",
                l4: "Social listening and insights"
            },
        },
    ]


  return (
    <>
    <div className='px-14 bg-gray-100 mb-[600px] pb-10'>
        <div className='grid grid-cols-2 gap-14 grid-rows-[400px] mb-10'>
            <div className='col-span-1 bg-primary rounded-3xl pl-12 pr-9'>
                <div className='translate-y-52'>
                    <p className='text-[40px] font-bold mb-3'>How we help</p>
                    <p>We specialise in Social, Paid, Creative, Influencer and Strategy and work with fast-growth brands and household names across the globe.</p>
                </div>
            </div>
            <div className='col-span-1 rounded-3xl pl-10'>
                <Image className='h-[400px] w-full rounded-3xl' width={500} height={500} src={'/assets/images/services.webp '} alt='' />
            </div>
        </div>
        <div className='flex flex-wrap flex-grow gap-6'>
            {
                services.map((el, i)=> {
                    return <>
                    <div className=' w-[330px] relative  bg-white rounded-2xl p-6 group mr-10  overflow-hidden ' key={i}>
            <div className='absolute w-full h-3 bg-black -top-1 left-0'></div>
            <div className='flex items-center gap-4 mb-4 group-hover:translate-x-2 transition-all ease-linear duration-200'>

            <div className='p-3 border bg-black  rounded-xl'>
                <Image  className='size-11' height={70} width={100} src={`/assets/images/${el.title}.svg`} alt="asd" />
            </div>
            <p className='text-xl font-semibold'>{el.title}</p>
            </div>
            <div className='mb-8'>
                <p className='mb-6'>{el.description}</p>
                <ul className='tick'>
                    {Object.values(el.list).map((li, index) => {
                        return <li key={index}>{li}</li>;
                    })}
                </ul>
            </div>
            
            <div>
                <button className='w-full text-center border border-black py-2 group-hover:bg-black bg-white text-black group-hover:text-white rounded-3xl'>{`Learn More About ${el.title} `}</button>
            </div>



        </div>
                    </>
                })

            }

        </div>


    </div>

    </>
  )
}

export default OurServices