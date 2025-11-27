import React from 'react'
import Image from "next/image";

function Topcurl() {
  return (
         <div className='absolute top-20 left-0 z-20 '>
                          <Image
                            className="w-[100%] h-[80px]"
                            height={100}
                            width={1000}
                            src={"/topcurl.png"}
                            alt=""
                          />
        </div>

  )
}

export default Topcurl