'use client'
import { Description } from '@radix-ui/react-dialog'
import React from 'react'
import Image from 'next/image'
import CaseContents from '../casestudies'
import { useRouter } from 'next/navigation'

function page() {

    const router = useRouter()
    const item = {
            id:3,
            title: "Godiva and the Mental Health",
            subheading: "Increased revenue by 10x with Paid Social and Search - Award winning Campaign Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
            Description: "Increased revenue by 10x with Paid Social and Search - Award winning Campaign. Increased revenue by 10x with Paid Social and Search - Award winning CampaignIncreased revenue by 10x with Paid Social and Search - Award winning CampaignIncreased revenue by 10x with Paid Social and Search - Award winning CampaignIncreased revenue by 10x with Paid Social and Search - Award winning CampaignIncreased revenue by 10x with Paid Social and Search - Award winning CampaignIncreased revenue by 10x with Paid Social and Search - Award winning CampaignIncreased revenue by 10x with Paid Social and Search - Award winning CampaignIncreased revenue by 10x with Paid Social and Search - Award winning CampaignIncreased revenue by 10x with Paid Social and Search - Award winning Campaign",
            link: {
                link1: "Organic",
                link2: "Creative",
            }
    }

    const relatedBlogs = [
        {
            id: 1,
            title: "Passenger",
            description:
              "Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
            link: {
              link1: "Paid Media",
              link2: "Creative",
            },
          },
          {
            id: 2,
            title: "Bio Oil",
            description:
              "Reached 9.4M users and 1.4M views in a video first Brand Posting Campaign",
            link: {
              link1: "Influencer marketing",
            },
          },
          {
            id: 3,
            title: "Godiva",
            description:
              "Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
            link: {
              link1: "Organic",
              link2: "Creative",
            },
          },
    ]

  return (
    <div className='layout px-8 mb-10'>
        <div className='content mb-10'>
            <div className='text-end '>

            <button onClick={()=>router.push('/psychiatry')} className=' hover:bg-cyan-900 cursor-pointer p-2 sm:px-5 sm:py-2 bg-primary text-white rounded-lg'>Back</button>
            </div>
            <div className='flex h-fit items-center gap-16 justify-between  mb-5 sm:mb-10 w-full'>
                <h1 className='text-3xl sm:text-4xl md:text-title text-black leading-[30px] sm:leading-[60px] w-[50vw]'>{item?.title}</h1>
            </div> 
            <div className='mb-5  flex flex-col justify-start items-start lg:flex md:flex-row lg:items-center lg:justify-between gap-10 w-full'>
                <Image className='h-[300px] w-full' height={500} width={1000} src="/assets/images/case3.webp" alt="asd" />
                <h2 className=' text-lg text-start w-full md:w-[50vw] text-gray-500 leading-1'>{item?.subheading}</h2>
            </div>

            <div>
                <p className='text-3xl'>Blog Details</p>
                <p className='text-black mt-5'>{item?.Description}</p>
            </div>
        </div>
        <div >
            <p className="md:text-3xl text-xl sm:text-2xl mb-10 p-5">Related Blogs</p>
            <div className='flex gap-5 justify-center flex-wrap'>
            {
                relatedBlogs.map((el, i)=>{
                    return (
                        <div className='w-[300px]'>
                    <CaseContents className="w-[300px]" items={el} />
                    </div>
                    )
                })
            }
            </div>
        </div>

    </div>
  )
}

export default page