import React from 'react'
import Story from './story'
import Core from './core'
import List from './list'
import Image from 'next/image'
import Topcurl from '../common/top-curl'
import BottomCurl from '../common/bottom-curl'

function Aboutus() {
  return (
    <>
    <div className='wrapper '>
        <div className='aboutus relative h-[110vh] bg-[#FFE7F3] pt-32 py-7'>
          <Topcurl  />
            <div className=' w-full h-full flex flex-col items-center justify-center  '>
                <h1 className='text-title font-title text-8xl mb-5'>who we are</h1>
                <p className='text-[#757575] font-subtitle text-md w-2/3 text-center'>At Yak Donut, we blend tradition with taste, crafting delicious donuts inspired by the Himalayas. Using fresh, local ingredients, we create unique flavors that capture the essence of the mountains in every bite.</p>
            </div>
            <div className='absolute -bottom-5 right-[10%] '>
              <Image height={500} width={500} src={"/aboutus/lovecookie.png"} alt="asdasd" />
            </div>
            <BottomCurl />
        </div>

    </div>
    <div className='px-32'>

    <Story />
    <Core />
    </div>
    <List />
    </>
  )
}

export default Aboutus