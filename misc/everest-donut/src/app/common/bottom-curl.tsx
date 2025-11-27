import React from 'react'
import Image from "next/image";

function BottomCurl() {
  return (
          <div className='absolute -bottom-10 left-0 '>
                                         <Image
                                           className="w-[100%] h-[80px]"
                                           height={100}
                                           width={1000}
                                           src={"/bottomcurl.png"}
                                           alt=""
                                         />
                       </div>

  )
}

export default BottomCurl